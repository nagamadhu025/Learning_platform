const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Import models
const User = require('./models/User');
const Course = require('./models/Course');
const Chapter = require('./models/Chapter');
const Lesson = require('./models/Lesson');
const Question = require('./models/Question');
const Test = require('./models/Test');
const TestAttempt = require('./models/TestAttempt');
const Flashcard = require('./models/Flashcard');
const StudyPlan = require('./models/StudyPlan');
const Doubt = require('./models/Doubt');
const Streak = require('./models/Streak');
// Note: We don't import Leaderboard because it's a view, but Streak exists

// Import data
const usersData = require('./data/users');

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await User.deleteMany();
        await Course.deleteMany();
        await Chapter.deleteMany();
        await Lesson.deleteMany();
        await Question.deleteMany();
        await Test.deleteMany();
        await TestAttempt.deleteMany();
        await Flashcard.deleteMany();
        await StudyPlan.deleteMany();
        await Doubt.deleteMany();
        await Streak.deleteMany();

        console.log('Data Destroyed!');

        // Import Users
        const createdUsers = [];
        for (const u of usersData) {
            createdUsers.push(await User.create(u));
        }
        const adminUser = createdUsers[0]._id;
        const instructorUser = createdUsers[1]._id;
        const studentUser = createdUsers[2]._id;

        // Create a Sample Course
        const course = new Course({
            title: 'MERN Stack Mastery',
            description: 'Learn MERN completely from scratch to advanced deployment.',
            instructor: instructorUser,
            category: 'Web Development',
            price: 49.99,
            isPublished: true,
            studentsEnrolled: [studentUser]
        });
        const createdCourse = await course.save();

        // Create Chapters & Lessons
        const chapter1 = new Chapter({
            course: createdCourse._id,
            title: 'Welcome to MERN',
            order: 1
        });
        const createdChapter1 = await chapter1.save();

        const lesson1_1 = new Lesson({
            chapter: createdChapter1._id,
            title: 'Introduction to the Course',
            videoUrl: 'https://sample-videos.com/video1.mp4',
            duration: 5,
            order: 1
        });
        const lesson1_2 = new Lesson({
            chapter: createdChapter1._id,
            title: 'Environment Setup',
            videoUrl: 'https://sample-videos.com/video2.mp4',
            duration: 12,
            order: 2
        });
        await lesson1_1.save();
        await lesson1_2.save();

        // Update Course with Chapter ref
        createdCourse.chapters.push(createdChapter1._id);
        await createdCourse.save();

        // Update Chapter with Lesson refs
        createdChapter1.lessons.push(lesson1_1._id, lesson1_2._id);
        await createdChapter1.save();

        console.log('Sample Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
}

const destroyData = async () => {
    try {
        await User.deleteMany();
        await Course.deleteMany();
        await Chapter.deleteMany();
        await Lesson.deleteMany();
        await Question.deleteMany();
        await Test.deleteMany();
        await TestAttempt.deleteMany();
        await Flashcard.deleteMany();
        await StudyPlan.deleteMany();
        await Doubt.deleteMany();
        await Streak.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
}

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
