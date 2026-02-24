const express = require('express');
const router = express.Router();
const {
    getFlashcards,
    createFlashcard,
    reviewFlashcard,
    getDueFlashcards
} = require('../../controllers/student/studentFlashcardController');
const { protect } = require('../../middleware/authMiddleware');
const roleAuth = require('../../middleware/roleMiddleware').authorize;

router.route('/')
    .get(protect, roleAuth('student'), getFlashcards)
    .post(protect, roleAuth('student'), createFlashcard);

router.route('/due')
    .get(protect, roleAuth('student'), getDueFlashcards);

router.route('/:id/review')
    .put(protect, roleAuth('student'), reviewFlashcard);

module.exports = router;
