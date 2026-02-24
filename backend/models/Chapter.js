const mongoose = require('mongoose');

const chapterSchema = mongoose.Schema(
    {
        course: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Course',
        },
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
        },
        order: {
            type: Number,
            required: true,
        },
        lessons: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Lesson',
            },
        ],
    },
    {
        timestamps: true,
    }
);

const Chapter = mongoose.model('Chapter', chapterSchema);

module.exports = Chapter;
