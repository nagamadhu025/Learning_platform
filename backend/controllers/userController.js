const User = require('../models/User');

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;
            if (req.body.parentEmail) user.parentEmail = req.body.parentEmail;

            if (req.body.password) {
                user.password = req.body.password;
            }

            const updatedUser = await user.save();

            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role,
            });
        } else {
            res.status(404);
            throw new Error('User not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get Parent Dashboard Data
// @route   GET /api/users/parent-dashboard
// @access  Private/Parent
const getParentDashboard = async (req, res, next) => {
    try {
        const children = await User.find({ parentEmail: req.user.email }).select('name xp badges');
        res.json({ children });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    updateUserProfile,
    getParentDashboard
};
