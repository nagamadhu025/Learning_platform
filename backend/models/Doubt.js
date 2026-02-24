const mongoose = require('mongoose');

const doubtSchema = mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        course: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Course',
        },
        text: {
            type: String, // Question text
        },
        imageUrl: {
            type: String, // Photo of the question
        },
        aiSolution: {
            type: String, // Solution generated via OpenAI
        },
        instructorReply: {
            type: String, // Optional human reply
        },
        status: {
            type: String,
            enum: ['Pending AI', 'Answered by AI', 'Pending Instructor', 'Answered by Instructor'],
            default: 'Pending AI',
        },
    },
    {
        timestamps: true,
    }
);

const Doubt = mongoose.model('Doubt', doubtSchema);

module.exports = Doubt;
