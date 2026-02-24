const Doubt = require('../../models/Doubt');
const { OpenAI } = require('openai');
const openai = new OpenAI({
    apiKey: process.env.GROK_API_KEY || process.env.OPENAI_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
});

// @desc    Submit a doubt
// @route   POST /api/student/doubts
// @access  Private/Student
const submitDoubt = async (req, res, next) => {
    try {
        const { text, imageUrl, courseId } = req.body;

        const doubt = new Doubt({
            student: req.user._id,
            course: courseId,
            text,
            imageUrl
        });

        const createdDoubt = await doubt.save();
        resolveDoubtViaAI(createdDoubt._id);

        res.status(201).json({
            message: 'Doubt submitted successfully. AI is processing...',
            doubt: createdDoubt
        });
    } catch (error) {
        next(error);
    }
}

const resolveDoubtViaAI = async (doubtId) => {
    try {
        const doubt = await Doubt.findById(doubtId);
        if (!doubt) return;

        let promptText = doubt.text || "Please explain the concept in the provided image.";

        const response = await openai.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [{ role: "user", content: `You are an expert tutor. Please solve this doubt step-by-step in a clear manner: ${promptText}` }],
        });

        const solution = response.choices[0].message.content;

        doubt.aiSolution = solution;
        doubt.status = 'Answered by AI';
        await doubt.save();
    } catch (error) {
        console.error("AI Resolution Failed:", error);
    }
}

// @desc    Get my doubts
// @route   GET /api/student/doubts
// @access  Private/Student
const getDoubts = async (req, res, next) => {
    try {
        const doubts = await Doubt.find({ student: req.user._id }).sort({ createdAt: -1 });
        res.json(doubts);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    submitDoubt,
    getDoubts
}
