const Flashcard = require('../../models/Flashcard');
const calculateSM2 = require('../../utils/spacedRepetition');

// @desc    Get all flashcards for user
// @route   GET /api/student/flashcards
// @access  Private/Student
const getFlashcards = async (req, res, next) => {
    try {
        const flashcards = await Flashcard.find({ user: req.user._id });
        res.json(flashcards);
    } catch (error) {
        next(error);
    }
}

// @desc    Create a new flashcard
// @route   POST /api/student/flashcards
// @access  Private/Student
const createFlashcard = async (req, res, next) => {
    try {
        const { topic, front, back } = req.body;

        const flashcard = new Flashcard({
            user: req.user._id,
            topic,
            front,
            back
        });

        const createdFlashcard = await flashcard.save();
        res.status(201).json(createdFlashcard);

    } catch (error) {
        next(error);
    }
}

// @desc    Review a flashcard
// @route   PUT /api/student/flashcards/:id/review
// @access  Private/Student
const reviewFlashcard = async (req, res, next) => {
    try {
        const { quality } = req.body; // 0 to 5

        const flashcard = await Flashcard.findById(req.params.id);

        if (flashcard && flashcard.user.toString() === req.user._id.toString()) {

            const sm2Result = calculateSM2(
                quality,
                flashcard.interval,
                flashcard.repetition,
                flashcard.efactor
            );

            flashcard.interval = sm2Result.interval;
            flashcard.repetition = sm2Result.repetition;
            flashcard.efactor = sm2Result.efactor;
            flashcard.dueDate = sm2Result.dueDate;

            const updatedFlashcard = await flashcard.save();
            res.json(updatedFlashcard);

        } else {
            res.status(404);
            throw new Error("Flashcard not found or not authorized");
        }

    } catch (error) {
        next(error);
    }
}

// @desc    Get due flashcards
// @route   GET /api/student/flashcards/due
// @access  Private/Student
const getDueFlashcards = async (req, res, next) => {
    try {
        const now = new Date();
        const dueFlashcards = await Flashcard.find({
            user: req.user._id,
            dueDate: { $lte: now }
        });

        res.json(dueFlashcards);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getFlashcards,
    createFlashcard,
    reviewFlashcard,
    getDueFlashcards
};
