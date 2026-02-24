const mongoose = require('mongoose');

const lessonSchema = mongoose.Schema(
    {
        chapter: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Chapter',
        },
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
        },
        videoUrl: {
            type: String, // Cloudinary Video URL
        },
        duration: {
            type: Number, // In minutes
        },
        notesUrl: {
            type: String, // PDF URL
        },
        order: {
            type: Number,
            required: true,
        },
        bookmarks: [
            {
                user: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'User',
                },
                timestamp: Number, // Seconds
                note: String,
            },
        ],
    },
    {
        timestamps: true,
    }
);

const Lesson = mongoose.model('Lesson', lessonSchema);

module.exports = Lesson;
