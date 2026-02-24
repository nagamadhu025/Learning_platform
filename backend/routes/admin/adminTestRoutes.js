const express = require('express');
const router = express.Router();
const {
    createTest,
    deleteTest
} = require('../../controllers/admin/adminTestController');
const { protect } = require('../../middleware/authMiddleware');
const roleAuth = require('../../middleware/roleMiddleware').authorize;

router.route('/')
    .post(protect, roleAuth('admin'), createTest);

router.route('/:id')
    .delete(protect, roleAuth('admin'), deleteTest);

module.exports = router;
