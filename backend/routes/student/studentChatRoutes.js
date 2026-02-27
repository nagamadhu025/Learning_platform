const express = require('express');
const router = express.Router();
const { protect } = require('../../middleware/authMiddleware');
const {
    getCourseMessages,
    getPinnedMessages,
    deleteMessage
} = require('../../controllers/student/studentChatController');

// All chat routes require authentication
router.use(protect);

router.route('/:courseId')
    .get(getCourseMessages);

router.route('/:courseId/pinned')
    .get(getPinnedMessages);

router.route('/:courseId/:messageId')
    .delete(deleteMessage);

module.exports = router;
