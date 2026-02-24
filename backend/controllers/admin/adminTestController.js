const Test = require('../../models/Test');

// @desc    Create a Test
// @route   POST /api/admin/tests
// @access  Private/Admin
const createTest = async (req, res, next) => {
    try {
        const { title, description, type, category, questions, duration, startTime, endTime, totalMarks } = req.body;

        const test = new Test({
            title,
            description,
            type,
            category,
            questions,
            duration,
            startTime,
            endTime,
            totalMarks,
            createdBy: req.user._id
        });

        const createdTest = await test.save();
        res.status(201).json(createdTest);
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a Test
// @route   DELETE /api/admin/tests/:id
// @access  Private/Admin
const deleteTest = async (req, res, next) => {
    try {
        const test = await Test.findById(req.params.id);
        if (test) {
            await Test.deleteOne({ _id: test._id });
            res.json({ message: 'Test removed' });
        } else {
            res.status(404);
            throw new Error('Test not found');
        }
    } catch (error) {
        next(error);
    }
}

module.exports = {
    createTest,
    deleteTest
};
