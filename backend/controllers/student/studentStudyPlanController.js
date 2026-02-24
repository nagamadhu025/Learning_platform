const StudyPlan = require('../../models/StudyPlan');

// @desc    Generate a new study plan
// @route   POST /api/student/study-plans
// @access  Private/Student
const generateStudyPlan = async (req, res, next) => {
    try {
        const { examDate, dailyHours } = req.body;

        const plan = [];
        const start = new Date();
        const end = new Date(examDate);

        const daysDiff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

        for (let i = 0; i < daysDiff; i++) {
            const planDate = new Date(start);
            planDate.setDate(planDate.getDate() + i);

            plan.push({
                date: planDate,
                task: `Study subjects for ${dailyHours} hours. (Generated Task ${i + 1})`
            });
        }

        const studyPlan = new StudyPlan({
            user: req.user._id,
            examDate,
            dailyHours,
            plan
        });

        const createdPlan = await studyPlan.save();
        res.status(201).json(createdPlan);

    } catch (error) {
        next(error);
    }
}

// @desc    Get active study plan
// @route   GET /api/student/study-plans
// @access  Private/Student
const getStudyPlan = async (req, res, next) => {
    try {
        const studyPlan = await StudyPlan.findOne({ user: req.user._id }).sort({ createdAt: -1 });
        if (studyPlan) {
            res.json(studyPlan);
        } else {
            res.status(404);
            throw new Error("No study plan found");
        }
    } catch (error) {
        next(error);
    }
}

// @desc    Mark task as completed
// @route   PUT /api/student/study-plans/:planId/tasks/:taskId
// @access  Private/Student
const completeTask = async (req, res, next) => {
    try {
        const plan = await StudyPlan.findById(req.params.planId);
        if (plan && plan.user.toString() === req.user._id.toString()) {

            const task = plan.plan.id(req.params.taskId);
            if (task) {
                task.isCompleted = true;
                await plan.save();
                res.json(plan);
            } else {
                res.status(404);
                throw new Error("Task not found");
            }
        } else {
            res.status(404);
            throw new Error("Plan not found");
        }
    } catch (error) {
        next(error);
    }
}

module.exports = {
    generateStudyPlan,
    getStudyPlan,
    completeTask
};
