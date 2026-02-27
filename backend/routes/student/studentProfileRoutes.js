const express = require('express');
const router = express.Router();
const {
    getStudentProfile,
    updateStudentProfile,
    getStudentTestsHistory,
    getStudentCoursesHistory
} = require('../../controllers/student/studentProfileController');
const { protect } = require('../../middleware/authMiddleware');

// @route   PUT /api/student/profile/update
// @desc    Update student own profile fields
// @access  Private (Own)
router.put('/update', protect, updateStudentProfile);

// @route   GET /api/student/profile/:userId/tests
// @desc    Get student test history (paginated)
// @access  Private
router.get('/:userId/tests', protect, getStudentTestsHistory);

// @route   GET /api/student/profile/:userId/courses
// @desc    Get student enrolled courses
// @access  Private
router.get('/:userId/courses', protect, getStudentCoursesHistory);

// @route   GET /api/student/profile/:userId
// @desc    Get aggregated student profile details
// @access  Private
router.get('/:userId', protect, getStudentProfile);

module.exports = router;
