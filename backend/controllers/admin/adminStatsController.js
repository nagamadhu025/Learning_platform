const User = require('../../models/User');
const Course = require('../../models/Course');
const Test = require('../../models/Test');

// @desc    Get Platform-wide stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getPlatformStats = async (req, res, next) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalCourses = await Course.countDocuments();
        const totalTests = await Test.countDocuments();

        // Count specific roles
        const totalStudents = await User.countDocuments({ role: 'student' });
        const totalInstructors = await User.countDocuments({ role: 'instructor' });

        res.json({
            totalUsers,
            totalStudents,
            totalInstructors,
            totalCourses,
            totalTests,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getPlatformStats
};
