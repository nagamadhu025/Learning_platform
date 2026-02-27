const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

const authRoutes = require('./routes/authRoutes');
const aiRoutes = require('./routes/aiRoutes');

// Admin Routes
const adminUserRoutes = require('./routes/admin/adminUserRoutes');
const adminCourseRoutes = require('./routes/admin/adminCourseRoutes');
const adminQuestionRoutes = require('./routes/admin/adminQuestionRoutes');
const adminTestRoutes = require('./routes/admin/adminTestRoutes');
const adminStatsRoutes = require('./routes/admin/adminStatsRoutes');

// Instructor Routes
const instructorCourseRoutes = require('./routes/instructor/instructorCourseRoutes');
const instructorQuestionRoutes = require('./routes/instructor/instructorQuestionRoutes');
const instructorDoubtRoutes = require('./routes/instructor/instructorDoubtRoutes');

// Student Routes
const studentCourseRoutes = require('./routes/student/studentCourseRoutes');
const studentTestRoutes = require('./routes/student/studentTestRoutes');
const studentDoubtRoutes = require('./routes/student/studentDoubtRoutes');
const studentFlashcardRoutes = require('./routes/student/studentFlashcardRoutes');
const studentStudyPlanRoutes = require('./routes/student/studentStudyPlanRoutes');
const studentChatRoutes = require('./routes/student/studentChatRoutes');
const studentProfileRoutes = require('./routes/student/studentProfileRoutes');

const { errorHandler } = require('./middleware/errorMiddleware');


// Mount Core Routes
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);

// Mount Admin Routes
app.use('/api/admin/users', adminUserRoutes);
app.use('/api/admin/courses', adminCourseRoutes);
app.use('/api/admin/questions', adminQuestionRoutes);
app.use('/api/admin/tests', adminTestRoutes);
app.use('/api/admin/stats', adminStatsRoutes);

// Mount Instructor Routes
app.use('/api/instructor/courses', instructorCourseRoutes);
app.use('/api/instructor/questions', instructorQuestionRoutes);
app.use('/api/instructor/doubts', instructorDoubtRoutes);

// Mount Student Routes
app.use('/api/student/courses', studentCourseRoutes);
app.use('/api/student/tests', studentTestRoutes);
app.use('/api/student/doubts', studentDoubtRoutes);
app.use('/api/student/flashcards', studentFlashcardRoutes);
app.use('/api/student/study-plans', studentStudyPlanRoutes);
app.use('/api/student/chat', studentChatRoutes);
app.use('/api/student/profile', studentProfileRoutes);

// Error Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = require('http').createServer(app);
const { initSocket } = require('./socket/chatSocket');
initSocket(server, app);

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
