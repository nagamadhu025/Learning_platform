const Course = require('../../models/Course');

// @desc    Fetch all published courses
// @route   GET /api/student/courses
// @access  Public
const getCourses = async (req, res, next) => {
    try {
        const courses = await Course.find({ isPublished: true }).populate('instructor', 'name');
        res.json(courses);
    } catch (error) {
        next(error);
    }
};

// @desc    Get course by ID
// @route   GET /api/student/courses/:id
// @access  Public
const getCourseById = async (req, res, next) => {
    try {
        const course = await Course.findById(req.params.id)
            .populate('instructor', 'name')
            .populate({
                path: 'chapters',
                populate: {
                    path: 'lessons',
                    select: 'title duration order'
                }
            });

        if (course) {
            res.json(course);
        } else {
            res.status(404);
            throw new Error('Course not found');
        }
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getCourses,
    getCourseById
};
