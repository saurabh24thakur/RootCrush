const mongoose = require('mongoose');
const ApiKey = require('../models/ApiKey');
const Incident = require('../models/Incident');
const aiService = require('../services/aiService');

// Generate new API key
exports.generateKey = async (req, res) => {
  try {
    const bodyUserId = req.body.userId;
    const bodyTenantId = req.body.tenantId;
    const { name } = req.body;
    const { userId, tenantId } = req.user || {};

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'API key name is required'
      });
    }

    const effectiveUserId = userId || bodyUserId || new mongoose.Types.ObjectId();
    const effectiveTenantId = tenantId || bodyTenantId || 'public';

    const apiKey = new ApiKey({ userId: effectiveUserId, tenantId: effectiveTenantId, name });
    await apiKey.save();

    res.status(201).json({
      success: true,
      data: {
        id: apiKey._id,
        key: apiKey.key,
        name: apiKey.name,
        tenantId: apiKey.tenantId,
        createdAt: apiKey.createdAt
      },
      message: 'API key generated successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to generate API key'
    });
  }
};

// Get all API keys for user
exports.getKeys = async (req, res) => {
  try {
    const { tenantId } = req.user;

    const keys = await ApiKey.find({ tenantId, isActive: true })
      .select('-key') // Never expose full key in list
      .sort({ createdAt: -1 });

    res.json({ success: true, data: keys });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch API keys'
    });
  }
};

// Delete API key
exports.deleteKey = async (req, res) => {
  try {
    const { tenantId } = req.user;
    const { id } = req.params;

    await ApiKey.findOneAndUpdate(
      { _id: id, tenantId },
      { isActive: false }
    );

    res.json({
      success: true,
      message: 'API key deleted'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete API key'
    });
  }
};

// Ingest error via API key (PUBLIC endpoint)
exports.ingestError = async (req, res) => {
  try {
    const { apiKey } = req.params;
    const {
      errorText,
      errorType = 'log',
      service = 'unknown',
      environment = 'production',
      title,
      metadata = {}
    } = req.body;

    if (!errorText) {
      return res.status(400).json({
        success: false,
        message: 'errorText is required'
      });
    }

    // Validate API key
    const keyDoc = await ApiKey.findOne({
      key: apiKey,
      isActive: true
    });

    if (!keyDoc) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or inactive API key'
      });
    }

    // Update key usage
    keyDoc.lastUsedAt = new Date();
    keyDoc.totalRequests += 1;
    await keyDoc.save();

    // Create incident
    const incident = new Incident({
      userId: keyDoc.userId,
      tenantId: keyDoc.tenantId,
      title: title || `Auto-detected: ${errorType} error in ${service}`,
      errorText,
      errorType,
      status: 'analyzing',
      metadata: {
        service,
        environment,
        autoDetected: true,
        source: 'api-ingest',
        ...metadata
      }
    });

    await incident.save();

    // Trigger AI analysis in background
    aiService.analyzeIncident({
      errorText,
      errorType,
      tenantId: keyDoc.tenantId,
      incidentId: incident._id.toString()
    }).then(async (result) => {
      incident.analysis = {
        rootCauses: result.root_causes || [],
        suggestedFixes: result.suggested_fixes || [],
        confidenceScore: result.overall_confidence === 'high' ? 90 :
                        result.overall_confidence === 'medium' ? 60 : 30,
        similarIncidentIds: result.similar_incident_ids || [],
        analyzedAt: new Date(),
        category: result.category || 'other',
        severity: result.severity || 'medium',
        serviceLayer: result.service_layer || 'unknown',
        userImpact: result.user_impact || 'unknown',
        estimatedFixTime: result.estimated_fix_time || 'unknown'
      };
      incident.status = 'analyzed';
      await incident.save();
    }).catch(async (error) => {
      incident.status = 'draft';
      await incident.save();
    });

    res.status(201).json({
      success: true,
      data: {
        incidentId: incident._id,
        status: 'analyzing',
        dashboardUrl: `http://localhost:3000/analyze/${incident._id}`
      },
      message: 'Error received and analysis started'
    });

  } catch (error) {
    console.error('Ingest error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to ingest error'
    });
  }
};