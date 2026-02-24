const express = require('express');
const router = express.Router();
const {
    updateUserProfile,
    getParentDashboard
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const roleAuth = require('../middleware/roleMiddleware').authorize;

router.route('/profile')
    .put(protect, updateUserProfile);

router.route('/parent-dashboard')
    .get(protect, roleAuth('parent'), getParentDashboard);

module.exports = router;
