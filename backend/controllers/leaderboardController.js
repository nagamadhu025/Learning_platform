const Streak = require('../models/Streak');
const User = require('../models/User');
const Leaderboard = require('../models/Leaderboard');

// @desc    Update daily streak and XP
// @route   POST /api/leaderboard/streak
// @access  Private/Student
const updateStreak = async (req, res, next) => {
    try {
        let streak = await Streak.findOne({ user: req.user._id });

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (!streak) {
            streak = new Streak({
                user: req.user._id,
                currentStreak: 1,
                longestStreak: 1,
                lastActivityDate: new Date()
            });

            const user = await User.findById(req.user._id);
            user.xp += 10;
            await user.save();

        } else {
            const lastActivity = new Date(streak.lastActivityDate);
            lastActivity.setHours(0, 0, 0, 0);

            const diffTime = Math.abs(today - lastActivity);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays === 1) {
                streak.currentStreak += 1;
                if (streak.currentStreak > streak.longestStreak) {
                    streak.longestStreak = streak.currentStreak;
                }

                const user = await User.findById(req.user._id);
                user.xp += 15;
                await user.save();

            } else if (diffDays > 1) {
                streak.currentStreak = 1;

                const user = await User.findById(req.user._id);
                user.xp += 10;
                await user.save();
            }

            streak.lastActivityDate = new Date();
        }

        const updatedStreak = await streak.save();
        res.json(updatedStreak);

    } catch (error) {
        next(error);
    }
}

// @desc    Get Global XP Leaderboard
// @route   GET /api/leaderboard/global
// @access  Private
const getGlobalLeaderboard = async (req, res, next) => {
    try {
        const topUsers = await User.find({ role: 'student' })
            .sort({ xp: -1 })
            .limit(10)
            .select('name xp badges');

        res.json(topUsers);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    updateStreak,
    getGlobalLeaderboard
}
