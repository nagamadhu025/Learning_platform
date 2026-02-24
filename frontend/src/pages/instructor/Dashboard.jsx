import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Users, BookOpen, FileText, AlertCircle, Clock } from 'lucide-react';

const InstructorDashboard = () => {
    const { user } = useSelector(state => state.auth);
    const [stats, setStats] = useState(null);

    useEffect(() => {
        // Mock data for Instructor
        setStats({
            totalStudents: 1540,
            totalCourses: 3,
            activeTests: 5,
            pendingDoubts: 12,
            recentActivity: [
                { id: 1, text: 'Aman Sharma enrolled in NEET Physics Crash Course', time: '10 mins ago' },
                { id: 2, text: 'New doubt asked by Rahul in Kinematics', time: '1 hour ago' },
                { id: 3, text: 'Priya completed Motion in 2D Video Lecture', time: '3 hours ago' },
                { id: 4, text: 'Test "Weekly Physics Mock" went live', time: '5 hours ago' }
            ]
        });
    }, []);

    if (!stats) return null;

    return (
        <div className="space-y-6">
            <div className="mb-8">
                <h2 className="text-2xl font-bold">Instructor Dashboard</h2>
                <p className="text-textMuted">Welcome back, {user?.name || 'Instructor'}! Here is your overview.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Students', val: stats.totalStudents, icon: <Users size={24} className="text-primary" /> },
                    { label: 'My Courses', val: stats.totalCourses, icon: <BookOpen size={24} className="text-success" /> },
                    { label: 'Active Tests', val: stats.activeTests, icon: <FileText size={24} className="text-secondary" /> },
                    { label: 'Pending Doubts', val: stats.pendingDoubts, icon: <AlertCircle size={24} className="text-warning" /> }
                ].map((s, i) => (
                    <div key={i} className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-transparent hover:border-l-primary transition">
                        <div className="p-3 bg-surfaceAlt rounded-lg">{s.icon}</div>
                        <div>
                            <div className="text-2xl font-bold">{s.val}</div>
                            <div className="text-sm text-textMuted">{s.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="glass-card p-6 border border-white/5">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Clock className="text-primary" /> Recent Activity
                </h3>
                <div className="space-y-4">
                    {stats.recentActivity.map(act => (
                        <div key={act.id} className="flex gap-4 items-start p-3 hover:bg-white/5 rounded-lg transition">
                            <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                            <div>
                                <p className="font-medium text-textPrimary/90">{act.text}</p>
                                <span className="text-xs text-textMuted">{act.time}</span>
                            </div>
                        </div>
                    ))}
                </div>
                <button className="w-full mt-4 text-sm text-primary hover:underline py-2">View Full Log</button>
            </div>
        </div>
    );
};

export default InstructorDashboard;
