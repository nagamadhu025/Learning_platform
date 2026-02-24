const express = require('express');
const router = express.Router();
const {
    submitDoubt,
    getDoubts
} = require('../../controllers/student/studentDoubtController');
const { protect } = require('../../middleware/authMiddleware');
const roleAuth = require('../../middleware/roleMiddleware').authorize;

router.route('/')
    .get(protect, roleAuth('student'), getDoubts)
    .post(protect, roleAuth('student'), submitDoubt);

module.exports = router;
