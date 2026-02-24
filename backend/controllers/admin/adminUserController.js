const User = require('../../models/User');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res, next) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (error) {
        next(error);
    }
};

// @desc    Update user role & verify
// @route   PUT /api/admin/users/:id/manage
// @access  Private/Admin
const manageUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (user) {
            user.role = req.body.role || user.role;
            user.isVerified = req.body.isVerified !== undefined ? req.body.isVerified : user.isVerified;

            const updatedUser = await user.save();
            res.json(updatedUser);
        } else {
            res.status(404);
            throw new Error('User Not Found');
        }
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getUsers,
    manageUser
};
