const mongoose = require('mongoose');

const testSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
        },
        type: {
            type: String,
            enum: ['Chapter', 'Subject', 'Mock', 'AIMR'], // All India Mock Rank
            required: true,
        },
        category: {
            type: String,
        },
        questions: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Question',
            },
        ],
        duration: {
            type: Number, // In minutes
            required: true,
        },
        startTime: {
            type: Date, // Important for AIMR
        },
        endTime: {
            type: Date,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
        totalMarks: {
            type: Number,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

const Test = mongoose.model('Test', testSchema);

module.exports = Test;
