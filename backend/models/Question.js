const mongoose = require('mongoose');

const questionSchema = mongoose.Schema(
    {
        text: {
            type: String,
            required: true,
        },
        options: [
            {
                text: String,
                isCorrect: Boolean,
            },
        ],
        explanation: {
            type: String,
        },
        subject: {
            type: String,
            required: true,
        },
        topic: {
            type: String,
            required: true,
        },
        difficulty: {
            type: String,
            enum: ['Easy', 'Medium', 'Hard'],
            default: 'Medium',
        },
        examType: {
            type: String,
        },
        year: {
            type: Number, // For PYQ
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
        isApproved: {
            type: Boolean,
            default: false, // For instructor questions pending admin approval
        },
    },
    {
        timestamps: true,
    }
);

const Question = mongoose.model('Question', questionSchema);

module.exports = Question;
