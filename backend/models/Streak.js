const mongoose = require('mongoose');

const streakSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    currentStreak: {
        type: Number,
        default: 0,
    },
    longestStreak: {
        type: Number,
        default: 0,
    },
    lastActivityDate: {
        type: Date,
        default: Date.now,
    },
}, {
    timestamps: true,
});

const Streak = mongoose.model('Streak', streakSchema);

module.exports = Streak;
