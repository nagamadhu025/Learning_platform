const express = require('express');
const router = express.Router();
const { getAiResponse } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

router.post('/chat', protect, getAiResponse);

module.exports = router;
