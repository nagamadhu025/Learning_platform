import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { SocketProvider } from './context/SocketContext';

// Public Pages
import Landing from './pages/Landing';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';

// Layouts component
import AdminLayout from './components/admin/AdminLayout';
import InstructorLayout from './components/instructor/InstructorLayout';
import StudentLayout from './components/student/StudentLayout';
import ParentLayout from './components/parent/ParentLayout';

// Route Wrappers component
import PrivateRoute from './routes/PrivateRoute';
import AdminRoute from './routes/AdminRoute';
import InstructorRoute from './routes/InstructorRoute';
import StudentRoute from './routes/StudentRoute';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminCourses from './pages/admin/Courses';
import AdminQuestions from './pages/admin/Questions';
import AdminTests from './pages/admin/Tests';
import AdminStats from './pages/admin/Stats';

// Instructor Pages
import InstructorDashboard from './pages/instructor/Dashboard';
import InstructorCourses from './pages/instructor/Courses';
import InstructorQuestions from './pages/instructor/Questions';
import InstructorDoubts from './pages/instructor/Doubts';

// Student Pages
import StudentDashboard from './pages/student/Dashboard';
import StudentCourses from './pages/student/Courses';
import StudentCourseDetail from './pages/student/CourseDetail';
import StudentTests from './pages/student/Tests';
import TestInterface from './pages/student/TestInterface';
import TestResult from './pages/student/TestResult';
import StudentDoubts from './pages/student/Doubts';
import StudentFlashcards from './pages/student/Flashcards';
import StudentStudyPlan from './pages/student/StudyPlan';
import StudentLeaderboard from './pages/student/Leaderboard';
import StudentProfile from './pages/student/Profile';
import StudentGroupChat from './pages/student/GroupChat';

// Parent Pages
import ParentDashboard from './pages/parent/Dashboard';

function App() {
  return (
    <Router>
      <SocketProvider>
        <Toaster position="top-right" />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          {/* Admin Protected Routes */}
          <Route path="/admin" element={<AdminRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="courses" element={<AdminCourses />} />
              <Route path="questions" element={<AdminQuestions />} />
              <Route path="tests" element={<AdminTests />} />
              <Route path="stats" element={<AdminStats />} />
            </Route>
          </Route>

          {/* Instructor Protected Routes */}
          <Route path="/instructor" element={<InstructorRoute />}>
            <Route element={<InstructorLayout />}>
              <Route path="dashboard" element={<InstructorDashboard />} />
              <Route path="courses" element={<InstructorCourses />} />
              <Route path="questions" element={<InstructorQuestions />} />
              <Route path="doubts" element={<InstructorDoubts />} />
              {/* Add other instructor routes here */}
            </Route>
          </Route>

          {/* Student Protected Routes */}
          <Route path="/student" element={<StudentRoute />}>
            <Route element={<StudentLayout />}>
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="courses" element={<StudentCourses />} />
              <Route path="courses/:id" element={<StudentCourseDetail />} />
              <Route path="tests" element={<StudentTests />} />
              <Route path="tests/result/:id" element={<TestResult />} />
              <Route path="doubts" element={<StudentDoubts />} />
              <Route path="flashcards" element={<StudentFlashcards />} />
              <Route path="study-plan" element={<StudentStudyPlan />} />
              <Route path="leaderboard" element={<StudentLeaderboard />} />
              <Route path="profile" element={<StudentProfile />} />
              <Route path="profile/:userId" element={<StudentProfile />} />
              <Route path="group-chat" element={<StudentGroupChat />} />
              {/* Add other student routes here */}
            </Route>
          </Route>

          {/* Full Screen Test Interface (no layout wrapper) */}
          <Route path="/student/tests/attempt/:id" element={
            <StudentRoute>
              <TestInterface />
            </StudentRoute>
          } />

          {/* Parent Protected Routes */}
          <Route path="/parent" element={<PrivateRoute allowedRoles={['parent']} />}>
            <Route element={<ParentLayout />}>
              <Route path="dashboard" element={<ParentDashboard />} />
              {/* Add other parent routes here */}
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </SocketProvider>
    </Router>
  );
}

export default App;
