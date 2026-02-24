const express = require('express');
const router = express.Router();
const {
    getTests,
    getTestById,
    submitTestAttempt,
    getMyWeaknesses
} = require('../../controllers/student/studentTestController');
const { protect } = require('../../middleware/authMiddleware');
const roleAuth = require('../../middleware/roleMiddleware').authorize;

router.route('/')
    .get(protect, roleAuth('student'), getTests);

router.route('/my-weaknesses')
    .get(protect, roleAuth('student'), getMyWeaknesses);

router.route('/:id')
    .get(protect, roleAuth('student'), getTestById);

router.route('/:id/submit')
    .post(protect, roleAuth('student'), submitTestAttempt);

module.exports = router;
