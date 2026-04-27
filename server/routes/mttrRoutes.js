const express = require('express');
const router = express.Router();
const mttrController = require('../controllers/mttrController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);
router.get('/', mttrController.getMTTRStats);

module.exports = router;