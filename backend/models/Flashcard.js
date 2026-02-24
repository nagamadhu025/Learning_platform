const mongoose = require('mongoose');

const flashcardSchema = mongoose.Schema(
    {
        topic: {
            type: String,
            required: true,
        },
        front: {
            type: String, // Question or concept
            required: true,
        },
        back: {
            type: String, // Answer or definition
            required: true,
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        // Spaced Repetition Fields
        interval: {
            type: Number,
            default: 0,
        },
        repetition: {
            type: Number,
            default: 0,
        },
        efactor: {
            type: Number,
            default: 2.5,
        },
        dueDate: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

const Flashcard = mongoose.model('Flashcard', flashcardSchema);

module.exports = Flashcard;
