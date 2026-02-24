const mongoose = require('mongoose');

const testAttemptSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        test: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Test',
        },
        score: {
            type: Number,
            required: true,
        },
        answers: [
            {
                question: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Question',
                },
                selectedOption: String, // The text or ID of the selected option
                isCorrect: Boolean,
                timeTaken: Number, // In seconds
            },
        ],
        percentile: {
            type: Number, // Calculated for AIMR
        },
        rank: {
            type: Number, // Calculated for AIMR
        },
        weakTopics: [
            {
                topic: String,
                accuracy: Number,
            },
        ], // From Smart Weakness Radar
    },
    {
        timestamps: true,
    }
);

const TestAttempt = mongoose.model('TestAttempt', testAttemptSchema);

module.exports = TestAttempt;
