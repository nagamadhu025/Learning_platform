const Course = require('../../models/Course');

// @desc    Get all courses (including unpublished for admin)
// @route   GET /api/admin/courses
// @access  Private/Admin
const getAdminCourses = async (req, res, next) => {
    try {
        const courses = await Course.find({}).populate('instructor', 'name email');
        res.json(courses);
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a course
// @route   DELETE /api/admin/courses/:id
// @access  Private/Admin
const deleteCourse = async (req, res, next) => {
    try {
        const course = await Course.findById(req.params.id);
        if (course) {
            await Course.deleteOne({ _id: course._id });
            res.json({ message: 'Course removed' });
        } else {
            res.status(404);
            throw new Error('Course not found');
        }
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getAdminCourses,
    deleteCourse
};
