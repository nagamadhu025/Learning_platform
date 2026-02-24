const express = require('express');
const router = express.Router();
const {
    getMyCourses,
    createCourse,
    uploadThumbnail
} = require('../../controllers/instructor/instructorCourseController');
const { protect } = require('../../middleware/authMiddleware');
const roleAuth = require('../../middleware/roleMiddleware').authorize;
const multer = require('multer');
const { storage } = require('../../config/cloudinary');
const upload = multer({ storage });

router.route('/')
    .get(protect, roleAuth('instructor'), getMyCourses)
    .post(protect, roleAuth('instructor', 'admin'), createCourse);

router.route('/:id/thumbnail')
    .post(protect, roleAuth('instructor', 'admin'), upload.single('image'), uploadThumbnail);


module.exports = router;
