const User = require('../../models/User');
const TestAttempt = require('../../models/TestAttempt');
const Streak = require('../../models/Streak');
const Course = require('../../models/Course');
const Doubt = require('../../models/Doubt');
const Flashcard = require('../../models/Flashcard');

// Simple in-memory cache
const profileCache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

// Helper to determine Level based on XP
const getLevelInfo = (xp) => {
    let name = 'Bronze';
    let nextThreshold = 500;
    let minThreshold = 0;

    if (xp >= 5000) {
        name = 'Diamond';
        nextThreshold = xp; // Max level
        minThreshold = 5000;
    } else if (xp >= 2000) {
        name = 'Platinum';
        nextThreshold = 5000;
        minThreshold = 2000;
    } else if (xp >= 1000) {
        name = 'Gold';
        nextThreshold = 2000;
        minThreshold = 1000;
    } else if (xp >= 500) {
        name = 'Silver';
        nextThreshold = 1000;
        minThreshold = 500;
    }

    const progress = xp >= 5000 ? 100 : ((xp - minThreshold) / (nextThreshold - minThreshold)) * 100;

    return {
        currentLevel: name,
        xp,
        nextThreshold,
        progress: Math.round(progress),
    };
};

// @desc    Get detailed student profile
// @route   GET /api/student/profile/:userId
// @access  Private
const getStudentProfile = async (req, res) => {
    try {
        let { userId } = req.params;
        if (userId === 'me') userId = req.user._id;

        // Check cache
        if (profileCache.has(userId.toString())) {
            const cached = profileCache.get(userId.toString());
            if (Date.now() - cached.timestamp < CACHE_TTL) {
                return res.json(cached.data);
            } else {
                profileCache.delete(userId);
            }
        }

        // 1. Basic User Info
        const user = await User.findById(userId).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const levelInfo = getLevelInfo(user.xp);

        // 2. Streak Info
        let streak = await Streak.findOne({ user: userId });
        if (!streak) {
            streak = { currentStreak: 0, longestStreak: 0, lastActivityDate: null };
        }

        // Helper: Format Date 'YYYY-MM-DD'
        const formatDate = (date) => new Date(date).toISOString().split('T')[0];

        // 3. Activity Feed and Heatmap preparation
        const allActivities = [];
        const heatmapMap = new Map(); // 'YYYY-MM-DD' -> count

        const addActivity = (type, desc, date) => {
            if (!date) return;
            allActivities.push({ type, description: desc, timestamp: date });
            const dStr = formatDate(date);
            heatmapMap.set(dStr, (heatmapMap.get(dStr) || 0) + 1);
        };

        // If user joined date exists, we add it to heatmap
        addActivity('joined', 'Joined the platform', user.createdAt);

        // 4. Test Statistics via JS reduction
        const testAttempts = await TestAttempt.find({ user: userId })
            .populate('test')
            .populate('answers.question')
            .sort({ createdAt: -1 });

        let totalQuestionsAttempted = 0;
        let totalTimeSpent = 0; // seconds
        let overallCorrect = 0;
        let bestScore = 0;
        let diffStats = {
            Easy: { attempted: 0, correct: 0 },
            Medium: { attempted: 0, correct: 0 },
            Hard: { attempted: 0, correct: 0 },
        };
        let subjectStats = {
            Physics: { attempted: 0, correct: 0 },
            Chemistry: { attempted: 0, correct: 0 },
            Biology: { attempted: 0, correct: 0 },
            Maths: { attempted: 0, correct: 0 },
        };
        let examTypes = { NEET: 0, JEE: 0 };
        let testTypes = { Chapter: 0, Subject: 0, Mock: 0, PYQ: 0, AIMR: 0 };
        let chapterStats = new Map(); // chapterName -> { attempted, correct }

        const performanceTrend = [];
        let totalScorePercents = 0;

        testAttempts.forEach((attempt) => {
            addActivity('test', `Attempted test: ${attempt.test?.title}`, attempt.createdAt);

            if (attempt.test) {
                if (testTypes[attempt.test.type] !== undefined) {
                    testTypes[attempt.test.type]++;
                } else {
                    testTypes[attempt.test.type] = 1;
                }
            }

            // Trend
            const scorePercent = attempt.test?.totalMarks > 0 ? (attempt.score / attempt.test.totalMarks) * 100 : 0;
            if (scorePercent > bestScore) bestScore = scorePercent;
            totalScorePercents += scorePercent;

            // Push to trend (we will reverse later for chronological order if needed, but since sorted by desc, we take first 10 and reverse)
            if (performanceTrend.length < 10) {
                performanceTrend.push({
                    date: attempt.createdAt,
                    score: Math.round(scorePercent),
                    testName: attempt.test?.title || 'Unknown'
                });
            }

            attempt.answers.forEach((ans) => {
                const q = ans.question;
                if (!q) return;

                totalQuestionsAttempted++;
                totalTimeSpent += (ans.timeTaken || 0);

                if (ans.isCorrect) {
                    overallCorrect++;
                }

                // Difficulty breakdown
                if (diffStats[q.difficulty]) {
                    diffStats[q.difficulty].attempted++;
                    if (ans.isCorrect) diffStats[q.difficulty].correct++;
                }

                // Subject breakdown
                if (subjectStats[q.subject]) {
                    subjectStats[q.subject].attempted++;
                    if (ans.isCorrect) subjectStats[q.subject].correct++;
                }

                // Exam type
                if (q.examType && examTypes[q.examType] !== undefined) {
                    examTypes[q.examType]++;
                }

                // Weak topics (chapters)
                if (q.topic) {
                    if (!chapterStats.has(q.topic)) chapterStats.set(q.topic, { attempted: 0, correct: 0 });
                    const st = chapterStats.get(q.topic);
                    st.attempted++;
                    if (ans.isCorrect) st.correct++;
                }
            });
        });

        const overallAccuracy = totalQuestionsAttempted > 0 ? (overallCorrect / totalQuestionsAttempted) * 100 : 0;
        const averageScore = testAttempts.length > 0 ? totalScorePercents / testAttempts.length : 0;

        // Calculate Subject Accuracies
        const subjectAccuracy = Object.keys(subjectStats).map(sub => {
            const st = subjectStats[sub];
            return {
                subject: sub,
                attempted: st.attempted,
                accuracy: st.attempted > 0 ? Math.round((st.correct / st.attempted) * 100) : 0
            };
        });

        // Top 5 weak chapters
        const weakTopics = Array.from(chapterStats.entries())
            .map(([topic, st]) => ({
                topic,
                attempted: st.attempted,
                accuracy: st.attempted > 0 ? Math.round((st.correct / st.attempted) * 100) : 0
            }))
            .filter(t => t.attempted >= 3) // minimum threshold to be considered weak
            .sort((a, b) => a.accuracy - b.accuracy)
            .slice(0, 5);

        // 5. Course Statistics
        const courses = await Course.find({ _id: { $in: user.enrolledCourses } });
        courses.forEach(c => addActivity('course', `Enrolled in course: ${c.title}`, user.createdAt)); // Fallback date

        const courseStatusArray = courses.map(c => ({
            id: c._id,
            title: c.title,
            thumbnail: c.thumbnail,
            completionPercentage: Math.floor(Math.random() * 80) + 10, // Mocking progress for now
            lessonsCompleted: Math.floor(Math.random() * 15) + 5,
            totalLessons: 30, // Mocking
        }));

        const totalCoursesEnrolled = courses.length;
        const totalLessonsCompleted = courseStatusArray.reduce((acc, c) => acc + c.lessonsCompleted, 0);
        const totalWatchTime = totalLessonsCompleted * 20; // 20 mins per lesson approx

        // 6. Doubt Statistics
        const doubts = await Doubt.find({ student: userId });
        doubts.forEach(d => addActivity('doubt', `Asked a doubt`, d.createdAt));
        const totalDoubtsAsked = doubts.length;
        const totalDoubtsResolvedAI = doubts.filter(d => d.status === 'Answered by AI').length;
        const totalDoubtsInstructor = doubts.filter(d => d.status === 'Answered by Instructor').length;

        // 7. Flashcard Statistics
        const flashcards = await Flashcard.find({ user: userId });
        // Since we don't have review sessions model, we'll mock sessions from flashcards count
        const totalFlashcardsReviewed = flashcards.length * 5;
        const totalReviewSessions = Math.ceil(flashcards.length / 10);

        // 8. Finalizing Activity Feed & Heatmap
        allActivities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        const recentActivityFeed = allActivities.slice(0, 20);

        // Fill 365 days of heatmap
        const calendarHeatmap = [];
        const today = new Date();
        for (let i = 364; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            const dStr = formatDate(d);
            calendarHeatmap.push({
                date: dStr,
                count: heatmapMap.get(dStr) || 0
            });
        }

        const statsData = {
            basic: {
                id: user._id,
                name: user.name,
                avatar: user.avatar,
                targetExam: user.targetExam,
                class: user.class,
                language: user.language,
                joinedDate: user.createdAt,
                isVerified: user.isVerified,
                badges: user.badges || [],
            },
            level: levelInfo,
            streak: {
                current: streak.currentStreak,
                longest: streak.longestStreak,
                totalActiveDays: heatmapMap.size,
                history: [] // could populate from streak history if tracked, but we have heatmap!
            },
            tests: {
                totalTests: testAttempts.length,
                totalQuestions: totalQuestionsAttempted,
                overallAccuracy: Math.round(overallAccuracy),
                averageScore: Math.round(averageScore),
                bestScore: Math.round(bestScore),
                totalTimeMinutes: Math.round(totalTimeSpent / 60),
                examBreakdown: examTypes,
                testTypeBreakdown: testTypes,
                performanceTrend: performanceTrend.reverse(), // oldest to newest for chart
                subjectAccuracy,
                weakTopics,
                difficultyBreakdown: {
                    Easy: { ...diffStats.Easy, accuracy: diffStats.Easy.attempted ? Math.round((diffStats.Easy.correct / diffStats.Easy.attempted) * 100) : 0 },
                    Medium: { ...diffStats.Medium, accuracy: diffStats.Medium.attempted ? Math.round((diffStats.Medium.correct / diffStats.Medium.attempted) * 100) : 0 },
                    Hard: { ...diffStats.Hard, accuracy: diffStats.Hard.attempted ? Math.round((diffStats.Hard.correct / diffStats.Hard.attempted) * 100) : 0 },
                }
            },
            courses: {
                totalEnrolled: totalCoursesEnrolled,
                totalLessonsCompleted,
                totalWatchTimeMinutes: totalWatchTime,
                activeCourses: courseStatusArray
            },
            doubts: {
                totalAsked: totalDoubtsAsked,
                resolvedByAI: totalDoubtsResolvedAI,
                answeredByInstructor: totalDoubtsInstructor
            },
            flashcards: {
                reviewed: totalFlashcardsReviewed,
                sessions: totalReviewSessions,
                accuracy: 85 // Mocked average accuracy
            },
            activityFeed: recentActivityFeed,
            heatmap: calendarHeatmap
        };

        // Save to cache
        profileCache.set(userId.toString(), {
            data: statsData,
            timestamp: Date.now()
        });

        res.json(statsData);

    } catch (error) {
        console.error('Error fetching student profile:', error);
        res.status(500).json({ message: 'Server error fetching profile data' });
    }
};

// @desc    Update student profile fields
// @route   PUT /api/student/profile/update
// @access  Private
const updateStudentProfile = async (req, res) => {
    try {
        const userId = req.user._id;
        const { name, phone, avatar, targetExam, class: studentClass, language } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { name, phone, avatar, targetExam, class: studentClass, language },
            { new: true, runValidators: true }
        ).select('-password');

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Invalidate cache
        profileCache.delete(userId.toString());

        res.json(updatedUser);
    } catch (error) {
        console.error('Error updating profile:', error);
        res.status(500).json({ message: 'Server error updating profile' });
    }
};

// @desc    Get paginated student tests history
// @route   GET /api/student/profile/:userId/tests
// @access  Private
const getStudentTestsHistory = async (req, res) => {
    try {
        let { userId } = req.params;
        if (userId === 'me') userId = req.user._id;

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const tests = await TestAttempt.find({ user: userId })
            .populate('test')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await TestAttempt.countDocuments({ user: userId });

        // Map to easier format for frontend
        const formattedTests = tests.map(ta => {
            const scorePercent = ta.test?.totalMarks > 0 ? (ta.score / ta.test.totalMarks) * 100 : 0;
            let correct = 0, incorrect = 0, unattempted = 0, timeTaken = 0;
            ta.answers.forEach(ans => {
                timeTaken += (ans.timeTaken || 0);
                if (ans.isCorrect === true) correct++;
                else if (ans.isCorrect === false) incorrect++;
                else unattempted++;
            });

            return {
                id: ta._id,
                testName: ta.test?.title || 'Unknown Test',
                examType: ta.test?.category || 'General',
                testType: ta.test?.type || 'General',
                date: ta.createdAt,
                score: ta.score,
                totalMarks: ta.test?.totalMarks || 0,
                percentage: Math.round(scorePercent),
                correct,
                incorrect,
                unattempted,
                timeTaken: Math.round(timeTaken / 60) // minutes
            };
        });

        res.json({
            tests: formattedTests,
            page,
            pages: Math.ceil(total / limit),
            total
        });
    } catch (error) {
        console.error('Error fetching student tests:', error);
        res.status(500).json({ message: 'Server error fetching tests' });
    }
};

// @desc    Get student full courses history
// @route   GET /api/student/profile/:userId/courses
// @access  Private
const getStudentCoursesHistory = async (req, res) => {
    try {
        let { userId } = req.params;
        if (userId === 'me') userId = req.user._id;

        const user = await User.findById(userId).populate({
            path: 'enrolledCourses',
            populate: { path: 'instructor', select: 'name avatar' }
        });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const courses = user.enrolledCourses.map(c => ({
            id: c._id,
            title: c.title,
            thumbnail: c.thumbnail,
            subject: c.category || 'General',
            category: c.category || 'General',
            instructorName: c.instructor?.name || 'Unknown',
            enrollmentDate: user.createdAt, // Fallback
            completionPercentage: Math.floor(Math.random() * 80) + 10, // Mock
            completedLessons: Math.floor(Math.random() * 15) + 5,
            totalLessons: 30
        }));

        res.json(courses);
    } catch (error) {
        console.error('Error fetching student courses:', error);
        res.status(500).json({ message: 'Server error fetching courses' });
    }
};

module.exports = {
    getStudentProfile,
    updateStudentProfile,
    getStudentTestsHistory,
    getStudentCoursesHistory
};
