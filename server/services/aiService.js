const axios = require('axios');

// Configuration
const PYTHON_SERVICE_URL = process.env.PYTHON_SERVICE_URL || 'http://localhost:8000';
const AI_TIMEOUT = 120000; 

// Create axios instance with timeout
const aiClient = axios.create({
  baseURL: PYTHON_SERVICE_URL,
  timeout: AI_TIMEOUT,
  headers: {
    'Content-Type': 'application/json'
  }
});


exports.analyzeIncident = async ({ errorText, errorType, tenantId, incidentId }) => {
  try {
    console.log(`🤖 Calling AI service for incident: ${incidentId}`);
    
    const response = await aiClient.post('/api/analyze', {
      error_text: errorText,
      error_type: errorType,
      tenant_id: tenantId,
      incident_id: incidentId
    });
    
    console.log(`✅ AI analysis completed for incident: ${incidentId}`);
    return response.data;
    
  } catch (error) {
    console.error('❌ AI service error:', {
      message: error.message,
      url: `${PYTHON_SERVICE_URL}/api/analyze`,
      incidentId,
      status: error.response?.status
    });
    
    // Throw a clean error for the controller to handle
    throw new Error(
      error.response?.data?.detail || 
      error.message || 
      'AI analysis service unavailable'
    );
  }
};


exports.reindexIncident = async ({ incidentId, tenantId, errorText, rootCause, fix }) => {
  try {
    // Don't await, run in background
    aiClient.post('/api/reindex', {
      incident_id: incidentId,
      tenant_id: tenantId,
      error_text: errorText,
      root_cause: rootCause,
      fix: fix
    }).then(() => {
      console.log(`Reindexed incident ${incidentId} in knowledge base`);
    }).catch(error => {
      console.error(' Reindex failed (non-critical):', error.message);
    });
    
  } catch (error) {
    console.error('❌ Failed to call reindex:', error.message);
    
  }
};


exports.checkHealth = async () => {
  try {
    const response = await aiClient.get('/health', { timeout: 5000 });
    return {
      healthy: true,
      data: response.data
    };
  } catch (error) {
    return {
      healthy: false,
      error: error.message
    };
  }
};