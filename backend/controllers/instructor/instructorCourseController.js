const Course = require('../../models/Course');
const Chapter = require('../../models/Chapter');
const Lesson = require('../../models/Lesson');

// @desc    Get courses created by instructor
// @route   GET /api/instructor/courses
// @access  Private/Instructor
const getMyCourses = async (req, res, next) => {
    try {
        const courses = await Course.find({ instructor: req.user._id });
        res.json(courses);
    } catch (error) {
        next(error);
    }
};

// @desc    Create a course
// @route   POST /api/instructor/courses
// @access  Private/Instructor OR Admin
const createCourse = async (req, res, next) => {
    try {
        const { title, description, category, price } = req.body;

        const course = new Course({
            // Ensure the course belongs to the creating instructor, 
            // or if admin, you might want to specify it. For now, use req.user._id
            instructor: req.user._id,
            title,
            description,
            category,
            price,
        });

        const createdCourse = await course.save();
        res.status(201).json(createdCourse);
    } catch (error) {
        next(error);
    }
};

// @desc    Upload Course Thumbnail
// @route   POST /api/instructor/courses/:id/thumbnail
// @access  Private/Instructor OR Admin
const uploadThumbnail = async (req, res, next) => {
    try {
        const course = await Course.findById(req.params.id);

        // Allow if owner OR if user is admin
        if (course && (course.instructor.toString() === req.user._id.toString() || req.user.role === 'admin')) {
            if (req.file) {
                course.thumbnail = req.file.path; // from cloudinary
                await course.save();
                res.json({ message: 'Thumbnail uploaded', url: req.file.path });
            } else {
                res.status(400);
                throw new Error("No file uploaded");
            }
        } else {
            res.status(401);
            throw new Error("Not authorized to upload to this course");
        }

    } catch (error) {
        next(error);
    }
}

module.exports = {
    getMyCourses,
    createCourse,
    uploadThumbnail
};
