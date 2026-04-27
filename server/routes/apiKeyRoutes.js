const express = require('express');
const router = express.Router();
const apiKeyController = require('../controllers/apiKeyController');
const authMiddleware = require('../middleware/authMiddleware');

// Public key generation route
router.post('/', apiKeyController.generateKey);

// Protected routes
router.get('/', authMiddleware, apiKeyController.getKeys);  
router.delete('/:id', authMiddleware, apiKeyController.deleteKey);

// PUBLIC route - no auth, uses API key instead
router.post('/ingest/:apiKey', apiKeyController.ingestError);

module.exports = router;