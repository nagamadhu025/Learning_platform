const mongoose = require('mongoose');

const leaderboardSchema = mongoose.Schema(
    {
        test: {
            type: mongoose.Schema.Types.ObjectId, // specific to a test (e.g. AIMR)
            ref: 'Test'
        },
        rankings: [
            {
                user: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'User',
                },
                score: Number,
                rank: Number,
                percentile: Number
            }
        ],
        // For general gamification leaderboards (Global / Friends)
        type: {
            type: String,
            enum: ['AIMR', 'GlobalXP', 'Friends'],
            default: 'GlobalXP'
        }
    },
    {
        timestamps: true,
    }
);

const Leaderboard = mongoose.model('Leaderboard', leaderboardSchema);

module.exports = Leaderboard;
