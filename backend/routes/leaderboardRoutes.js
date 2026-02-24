const express = require('express');
const router = express.Router();
const {
    updateStreak,
    getGlobalLeaderboard
} = require('../controllers/leaderboardController');
const { protect } = require('../middleware/authMiddleware');

router.route('/streak')
    .post(protect, updateStreak);

router.route('/global')
    .get(protect, getGlobalLeaderboard);

module.exports = router;
