const mongoose = require('mongoose');
require('dotenv').config();

const { getStudentProfile } = require('./backend/controllers/student/studentProfileController');
const User = require('./backend/models/User');

const run = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/learning_platform');

        // Find a student
        const student = await User.findOne({ role: 'student' });
        if (!student) {
            console.log("No student found");
            process.exit(0);
        }

        const req = {
            params: { userId: 'me' },
            user: { _id: student._id }
        };

        const res = {
            json: (data) => {
                console.log("SUCCESS");
                process.exit(0);
            },
            status: (code) => {
                console.log("STATUS CODE:", code);
                return {
                    json: (data) => {
                        console.log("ERROR DATA:", data);
                        process.exit(1);
                    }
                }
            }
        };

        await getStudentProfile(req, res);

    } catch (err) {
        console.error("SCRIPT CRASHED:", err);
        process.exit(1);
    }
};

run();
