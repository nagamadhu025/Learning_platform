const Question = require('../../models/Question');

// @desc    Get questions created by instructor
// @route   GET /api/instructor/questions
// @access  Private/Instructor
const getMyQuestions = async (req, res, next) => {
    try {
        const questions = await Question.find({ createdBy: req.user._id });
        res.json(questions);
    } catch (error) {
        next(error);
    }
};

// @desc    Add a single question
// @route   POST /api/instructor/questions
// @access  Private/Instructor
const addQuestion = async (req, res, next) => {
    try {
        const { text, options, explanation, subject, topic, difficulty, examType, year } = req.body;

        const question = new Question({
            text,
            options,
            explanation,
            subject,
            topic,
            difficulty,
            examType,
            year,
            createdBy: req.user._id,
            // Instructor added questions need admin approval usually
            isApproved: false
        });

        const createdQuestion = await question.save();
        res.status(201).json(createdQuestion);

    } catch (error) {
        next(error);
    }
}

module.exports = {
    getMyQuestions,
    addQuestion
};
