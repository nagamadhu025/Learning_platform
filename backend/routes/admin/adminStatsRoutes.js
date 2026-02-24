const express = require('express');
const router = express.Router();
const {
    getPlatformStats
} = require('../../controllers/admin/adminStatsController');
const { protect } = require('../../middleware/authMiddleware');
const roleAuth = require('../../middleware/roleMiddleware').authorize;

router.route('/')
    .get(protect, roleAuth('admin'), getPlatformStats);

module.exports = router;
