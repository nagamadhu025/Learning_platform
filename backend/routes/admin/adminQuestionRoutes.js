const express = require('express');
const router = express.Router();
const {
    approveQuestion,
    getAdminQuestions
} = require('../../controllers/admin/adminQuestionController');
const { protect } = require('../../middleware/authMiddleware');
const roleAuth = require('../../middleware/roleMiddleware').authorize;

router.route('/')
    .get(protect, roleAuth('admin'), getAdminQuestions);

router.route('/:id/approve')
    .put(protect, roleAuth('admin'), approveQuestion);

module.exports = router;
