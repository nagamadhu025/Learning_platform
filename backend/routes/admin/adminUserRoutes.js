const express = require('express');
const router = express.Router();
const {
    getUsers,
    manageUser
} = require('../../controllers/admin/adminUserController');
const { protect } = require('../../middleware/authMiddleware');
const roleAuth = require('../../middleware/roleMiddleware').authorize;

router.route('/')
    .get(protect, roleAuth('admin'), getUsers);

router.route('/:id/manage')
    .put(protect, roleAuth('admin'), manageUser);

module.exports = router;
