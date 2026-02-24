const express = require('express');
const router = express.Router();
const {
    getCourseDoubts,
    replyToDoubt
} = require('../../controllers/instructor/instructorDoubtController');
const { protect } = require('../../middleware/authMiddleware');
const roleAuth = require('../../middleware/roleMiddleware').authorize;

router.route('/')
    .get(protect, roleAuth('instructor'), getCourseDoubts);

router.route('/:id/reply')
    .put(protect, roleAuth('instructor', 'admin'), replyToDoubt);

module.exports = router;
