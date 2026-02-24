const express = require('express');
const router = express.Router();
const {
    getAdminCourses,
    deleteCourse
} = require('../../controllers/admin/adminCourseController');
const { protect } = require('../../middleware/authMiddleware');
const roleAuth = require('../../middleware/roleMiddleware').authorize;

router.route('/')
    .get(protect, roleAuth('admin'), getAdminCourses);

router.route('/:id')
    .delete(protect, roleAuth('admin'), deleteCourse);

module.exports = router;
