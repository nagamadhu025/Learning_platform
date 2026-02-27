const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ['admin', 'instructor', 'student', 'parent'],
            default: 'student',
        },
        isVerified: {
            type: Boolean,
            default: false,
        },
        avatar: {
            type: String, // URL to avatar image
            default: '',
        },
        phone: {
            type: String,
        },
        targetExam: {
            type: String,
            enum: ['NEET', 'JEE', 'None'],
            default: 'None',
        },
        class: {
            type: String,
        },
        language: {
            type: String,
            default: 'English',
        },
        // For Parent Dashboard
        parentEmail: {
            type: String,
        },
        children: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
            },
        ],
        enrolledCourses: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Course',
            },
        ],
        badges: [String],
        xp: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

// Method to match entered password with hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// Middleware to hash password before saving
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next();
    }
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        next(err);
    }
});

const User = mongoose.model('User', userSchema);

module.exports = User;
