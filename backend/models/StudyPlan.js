const mongoose = require('mongoose');

const studyPlanSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        examDate: {
            type: Date,
            required: true,
        },
        dailyHours: {
            type: Number,
            required: true,
        },
        plan: [
            {
                date: Date,
                task: String,
                isCompleted: {
                    type: Boolean,
                    default: false,
                },
            },
        ],
    },
    {
        timestamps: true,
    }
);

const StudyPlan = mongoose.model('StudyPlan', studyPlanSchema);

module.exports = StudyPlan;
