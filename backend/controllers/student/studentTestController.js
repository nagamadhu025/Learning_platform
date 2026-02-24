const Test = require('../../models/Test');
const TestAttempt = require('../../models/TestAttempt');
const analyzeWeaknesses = require('../../utils/weaknessAnalyzer');

// @desc    Get tests
// @route   GET /api/student/tests
// @access  Private/Student
const getTests = async (req, res, next) => {
    try {
        const typeMode = req.query.type;
        const query = typeMode ? { type: typeMode } : {};

        const tests = await Test.find(query).select('-questions');
        res.json(tests);
    } catch (error) {
        next(error);
    }
}

// @desc    Get test By Id (Loads Questions without correct answers)
// @route   GET /api/student/tests/:id
// @access  Private/Student
const getTestById = async (req, res, next) => {
    try {
        const test = await Test.findById(req.params.id)
            .populate({
                path: 'questions',
                select: '-options.isCorrect -explanation' // Hide answers
            });

        if (test) {
            res.json(test);
        } else {
            res.status(404);
            throw new Error("Test not found");
        }
    } catch (error) {
        next(error);
    }
}

// @desc    Submit Test Attempt
// @route   POST /api/student/tests/:id/submit
// @access  Private/Student
const submitTestAttempt = async (req, res, next) => {
    try {
        const testId = req.params.id;
        const { answers } = req.body;

        const test = await Test.findById(testId).populate('questions');
        if (!test) {
            res.status(404);
            throw new Error("Test not found");
        }

        let score = 0;
        const processedAnswers = [];
        const questionsForAnalysis = [];

        for (const ans of answers) {
            const questionData = test.questions.find(q => q._id.toString() === ans.questionId);
            if (questionData) {
                const correctOption = questionData.options.find(opt => opt.isCorrect);
                const isCorrect = correctOption && correctOption.text === ans.selectedOption;

                if (isCorrect) score += 1;

                processedAnswers.push({
                    question: questionData._id,
                    selectedOption: ans.selectedOption,
                    isCorrect,
                    timeTaken: ans.timeTaken
                });

                questionsForAnalysis.push({
                    question: questionData,
                    isCorrect
                });
            }
        }

        const weakTopics = analyzeWeaknesses(questionsForAnalysis);

        const testAttempt = new TestAttempt({
            user: req.user._id,
            test: testId,
            score,
            answers: processedAnswers,
            weakTopics
        });

        const savedAttempt = await testAttempt.save();
        res.status(201).json(savedAttempt);

    } catch (error) {
        next(error);
    }
}

// @desc    Get User's Weaknesses
// @route   GET /api/student/tests/my-weaknesses
// @access  Private/Student
const getMyWeaknesses = async (req, res, next) => {
    try {
        const attempts = await TestAttempt.find({ user: req.user._id });
        const overallWeaknesses = {};

        attempts.forEach(attempt => {
            attempt.weakTopics.forEach(wt => {
                if (!overallWeaknesses[wt.topic]) {
                    overallWeaknesses[wt.topic] = { totalTested: 0, sumAccuracy: 0, count: 0 };
                }
                overallWeaknesses[wt.topic].totalTested += 1;
                overallWeaknesses[wt.topic].sumAccuracy += wt.accuracy;
                overallWeaknesses[wt.topic].count += 1;
            });
        });

        const radarData = Object.keys(overallWeaknesses).map(topic => ({
            topic,
            averageAccuracy: overallWeaknesses[topic].sumAccuracy / overallWeaknesses[topic].count
        }));

        res.json(radarData);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getTests,
    getTestById,
    submitTestAttempt,
    getMyWeaknesses
};
