const Doubt = require('../../models/Doubt');
const Course = require('../../models/Course');

// @desc    Get doubts for courses taught by the instructor
// @route   GET /api/instructor/doubts
// @access  Private/Instructor
const getCourseDoubts = async (req, res, next) => {
    try {
        // Find all courses taught by this instructor
        const myCourses = await Course.find({ instructor: req.user._id }).select('_id');
        const courseIds = myCourses.map(c => c._id);

        const doubts = await Doubt.find({ course: { $in: courseIds } }).sort({ createdAt: -1 });
        res.json(doubts);
    } catch (error) {
        next(error);
    }
}

// @desc    Instructor replies to doubt
// @route   PUT /api/instructor/doubts/:id/reply
// @access  Private/Instructor OR Admin
const replyToDoubt = async (req, res, next) => {
    try {
        const { reply } = req.body;
        const doubt = await Doubt.findById(req.params.id);

        if (doubt) {
            doubt.instructorReply = reply;
            doubt.status = 'Answered by Instructor';
            await doubt.save();
            res.json(doubt);
        } else {
            res.status(404);
            throw new Error("Doubt not found");
        }
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getCourseDoubts,
    replyToDoubt
};
