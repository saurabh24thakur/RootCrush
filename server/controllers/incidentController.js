const Incident = require('../models/Incident');
const aiService = require('../services/aiService');
const fs = require('fs');
const mongoose = require('mongoose');
const path = require('path');
//read file content
const readFileContent = (filePath) => {
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch (error) {
    console.error('Error reading file:', error);
    return null;
  }
};

//pagination
const getPagination = (page, limit) => {
  const pageNum = Math.max(1, parseInt(page) || 1);
  const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 10));
  const skip = (pageNum - 1) * limitNum;
  
  return { page: pageNum, limit: limitNum, skip };
};

// Create Incident
exports.createIncident = async (req, res) => {
  try {
    const userId = req.user?.userId || req.body.userId || new mongoose.Types.ObjectId();
    const tenantId = req.user?.tenantId || req.body.tenantId || 'public';
    const { title, errorText, errorType } = req.body;
    
    // Validate input
    if (!errorText && !req.file) {
      return res.status(400).json({
        success: false,
        message: 'Either error text or file is required'
      });
    }
    
    // Read file content if uploaded
    let fullErrorText = errorText || '';
    let filePath = null;
    
    if (req.file) {
      filePath = req.file.path;
      const fileContent = readFileContent(filePath);
      if (fileContent) {
        fullErrorText += '\n\n--- Uploaded File Content ---\n' + fileContent;
      }
    }
    
    // Create incident
    const incident = new Incident({
      userId,
      tenantId,
      title: title || 'Untitled Error',
      errorText: fullErrorText,
      errorType: errorType || 'other',
      filePath,
      status: 'analyzing' // Start analyzing immediately
    });
    
    await incident.save();
    
    // Call AI service in background (don't await)
    aiService.analyzeIncident({
      errorText: fullErrorText,
      errorType: errorType || 'other',
      tenantId,
      incidentId: incident._id.toString()
    }).then(async (analysisResult) => {
      // Update incident with AI
      incident.analysis = {
        rootCauses: analysisResult.root_causes || [],
        suggestedFixes: analysisResult.suggested_fixes || [],
        confidenceScore: analysisResult.overall_confidence === 'high' ? 90 : 
                        analysisResult.overall_confidence === 'medium' ? 60 : 30,
        similarIncidentIds: analysisResult.similar_incident_ids || [],
        analyzedAt: new Date(),
        rawResponse: JSON.stringify(analysisResult)
      };
      incident.status = 'analyzed';
      await incident.save();
      
      console.log(` Incident ${incident._id} analyzed successfully`);
    }).catch(async (error) => {
      // AI service failed
      console.error('AI analysis failed:', error);
      incident.status = 'draft';
      incident.analysis = {
        error: error.message
      };
      await incident.save();
    });
    
    // Return immediately (don't wait for AI)
    res.status(201).json({
      success: true,
      data: {
        id: incident._id,
        title: incident.title,
        status: incident.status,
        createdAt: incident.createdAt
      },
      message: 'Incident created. AI analysis in progress...'
    });
    
  } catch (error) {
    console.error('Create incident error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create incident',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// 2. Get All Incidents
exports.getAllIncidents = async (req, res) => {
  try {
    const { page, limit, status, errorType, search, tenantId } = req.query;
    
    // Build filter
    const filter = { isDeleted: false };
    if (tenantId) {
      filter.tenantId = tenantId;
    }
    
    if (status && ['draft', 'analyzing', 'analyzed', 'resolved'].includes(status)) {
      filter.status = status;
    }
    
    if (errorType && ['log', 'stack_trace', 'alert', 'metrics', 'other'].includes(errorType)) {
      filter.errorType = errorType;
    }
    
    if (search && search.trim()) {
      filter.$text = { $search: search.trim() };
    }
    
    // Pagination
    const { page: pageNum, limit: limitNum, skip } = getPagination(page, limit);
    
    // Execute queries
    const [incidents, totalCount] = await Promise.all([
      Incident.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum)
        .select('-analysis.rawResponse') // Don't send raw LLM response
        .lean(),
      Incident.countDocuments(filter)
    ]);
    
    const totalPages = Math.ceil(totalCount / limitNum);
    
    res.json({
      success: true,
      data: {
        incidents,
        pagination: {
          currentPage: pageNum,
          totalPages,
          totalCount,
          hasNextPage: pageNum < totalPages,
          hasPrevPage: pageNum > 1
        }
      }
    });
    
  } catch (error) {
    console.error('Get incidents error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch incidents'
    });
  }
};

// 3. Get Single Incident
exports.getIncidentById = async (req, res) => {
  try {
    const { tenantId } = req.query;
    const { id } = req.params;
    
    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid incident ID'
      });
    }
    
    const incidentQuery = { _id: id, isDeleted: false };
    if (tenantId) {
      incidentQuery.tenantId = tenantId;
    }
    const incident = await Incident.findOne(incidentQuery).select('-analysis.rawResponse'); // Don't send raw LLM response
    
    if (!incident) {
      return res.status(404).json({
        success: false,
        message: 'Incident not found'
      });
    }
    
    res.json({
      success: true,
      data: incident
    });
    
  } catch (error) {
    console.error('Get incident error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch incident'
    });
  }
};

// 4. Mark as Resolved
exports.markAsResolved = async (req, res) => {
  try {
    const { tenantId } = req.query;
    const userId = req.user?.userId || req.body.userId || null;
    const { id } = req.params;
    const { resolvedFix } = req.body;
    
    if (!resolvedFix) {
      return res.status(400).json({
        success: false,
        message: 'resolvedFix is required'
      });
    }
    
    // Find incident
    const incidentQuery = { _id: id, isDeleted: false };
    if (tenantId) {
      incidentQuery.tenantId = tenantId;
    }
    const incident = await Incident.findOne(incidentQuery);
    
    if (!incident) {
      return res.status(404).json({
        success: false,
        message: 'Incident not found'
      });
    }
    
    // Validate status transition
    if (incident.status !== 'analyzed') {
      return res.status(400).json({
        success: false,
        message: `Cannot mark as resolved from status: ${incident.status}. Must be 'analyzed' first.`
      });
    }
    
    // Update incident
    incident.status = 'resolved';
    incident.resolvedFix = resolvedFix;
    incident.resolvedAt = new Date();
    if (userId) {
      incident.resolvedBy = userId;
    }
    
    await incident.save();
    
    // Trigger reindex in background (self-learning)
    aiService.reindexIncident({
      incidentId: incident._id.toString(),
      tenantId: incident.tenantId || 'public',
      errorText: incident.errorText,
      rootCause: incident.analysis.rootCauses[0]?.cause || 'Unknown',
      fix: typeof resolvedFix === 'string' ? resolvedFix : JSON.stringify(resolvedFix)
    }).catch(error => {
      console.error('Reindex failed (non-critical):', error);
    });
    
    res.json({
      success: true,
      data: incident,
      message: 'Incident marked as resolved'
    });
    
  } catch (error) {
    console.error('Mark resolved error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to mark incident as resolved'
    });
  }
};

// 5. Delete Incident (Soft Delete)
exports.deleteIncident = async (req, res) => {
  try {
    const { tenantId } = req.query;
    const { id } = req.params;
    
    const deleteQuery = { _id: id, isDeleted: false };
    if (tenantId) {
      deleteQuery.tenantId = tenantId;
    }
    const incident = await Incident.findOneAndUpdate(
      deleteQuery,
      { isDeleted: true },
      { new: true }
    );
    
    if (!incident) {
      return res.status(404).json({
        success: false,
        message: 'Incident not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Incident deleted successfully'
    });
    
  } catch (error) {
    console.error('Delete incident error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete incident'
    });
  }
};

// 6. Get Incident Stats
exports.getIncidentStats = async (req, res) => {
  try {
    const { tenantId } = req.query;
    
    const baseMatch = { isDeleted: false };
    if (tenantId) {
      baseMatch.tenantId = tenantId;
    }
    
    // Get stats by status
    const statusStats = await Incident.aggregate([
      { $match: baseMatch },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    
    // Get stats by error type
    const typeStats = await Incident.aggregate([
      { $match: baseMatch },
      { $group: { _id: '$errorType', count: { $sum: 1 } } }
    ]);
    
    // Get recent activity (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const recentMatch = { ...baseMatch, createdAt: { $gte: sevenDaysAgo } };
    const recentStats = await Incident.aggregate([
      { 
        $match: recentMatch
      },
      { $group: { _id: null, count: { $sum: 1 } } }
    ]);
    
    // Get total count
    const totalCount = await Incident.countDocuments(baseMatch);
    
    // Format response
    const byStatus = {};
    statusStats.forEach(stat => {
      byStatus[stat._id] = stat.count;
    });
    
    const byErrorType = {};
    typeStats.forEach(stat => {
      byErrorType[stat._id] = stat.count;
    });
    
    const recentCount = recentStats[0]?.count || 0;
    
    res.json({
      success: true,
      data: {
        byStatus,
        byErrorType,
        recentCount,
        totalCount
      }
    });
    
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch incident statistics'
    });
  }
};