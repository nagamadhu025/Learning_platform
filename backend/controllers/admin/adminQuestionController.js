const Question = require('../../models/Question');

// @desc    Approve a question
// @route   PUT /api/admin/questions/:id/approve
// @access  Private/Admin
const approveQuestion = async (req, res, next) => {
    try {
        const question = await Question.findById(req.params.id);

        if (question) {
            question.isApproved = true;
            await question.save();
            res.json({ message: 'Question approved' });
        } else {
            res.status(404);
            throw new Error("Question not found");
        }
    } catch (error) {
        next(error);
    }
}

// @desc    Get all questions (including unapproved)
// @route   GET /api/admin/questions
// @access  Private/Admin
const getAdminQuestions = async (req, res, next) => {
    try {
        const questions = await Question.find({}).populate('createdBy', 'name');
        res.json(questions);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    approveQuestion,
    getAdminQuestions
};
