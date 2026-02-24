const express = require('express');
const router = express.Router();
const {
    generateStudyPlan,
    getStudyPlan,
    completeTask
} = require('../../controllers/student/studentStudyPlanController');
const { protect } = require('../../middleware/authMiddleware');
const roleAuth = require('../../middleware/roleMiddleware').authorize;

router.route('/')
    .get(protect, roleAuth('student'), getStudyPlan)
    .post(protect, roleAuth('student'), generateStudyPlan);

router.route('/:planId/tasks/:taskId')
    .put(protect, roleAuth('student'), completeTask);

module.exports = router;
