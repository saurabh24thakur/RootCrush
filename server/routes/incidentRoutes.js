const express = require('express');
const router = express.Router();
const incidentController = require('../controllers/incidentController');
const { uploadSingle } = require('../utils/uploadHandler');

// POST /api/incidents - Create incident with file upload
router.post('/', uploadSingle, incidentController.createIncident);

// GET /api/incidents/stats - Get incident statistics
router.get('/stats', incidentController.getIncidentStats);

// GET /api/incidents - Get all incidents with pagination
router.get('/', incidentController.getAllIncidents);

// GET /api/incidents/:id - Get single incident
router.get('/:id', incidentController.getIncidentById);

// PUT /api/incidents/:id/resolve - Mark incident as resolved
router.put('/:id/resolve', incidentController.markAsResolved);

// DELETE /api/incidents/:id - Delete incident (soft delete)
router.delete('/:id', incidentController.deleteIncident);

module.exports = router;