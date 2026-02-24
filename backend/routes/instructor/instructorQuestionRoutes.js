const express = require('express');
const router = express.Router();
const {
    getMyQuestions,
    addQuestion
} = require('../../controllers/instructor/instructorQuestionController');
const { protect } = require('../../middleware/authMiddleware');
const roleAuth = require('../../middleware/roleMiddleware').authorize;

router.route('/')
    .get(protect, roleAuth('instructor'), getMyQuestions)
    .post(protect, roleAuth('instructor'), addQuestion);

module.exports = router;
