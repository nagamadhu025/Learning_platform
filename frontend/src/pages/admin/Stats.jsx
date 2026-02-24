import React, { useEffect, useState } from 'react';
import axiosInstance from '../../api/axiosInstance';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend, BarChart, Bar
} from 'recharts';
import { Users, BookOpen, FileQuestion, GraduationCap, FileText, AlertCircle } from 'lucide-react';

const AdminStats = () => {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        // Mock data for comprehensive stats
        setStats({
            totals: { students: 12500, instructors: 45, courses: 120, questions: 45000, tests: 230, doubts: 150 },
            registrationTrend: [{ name: 'Mon', count: 120 }, { name: 'Tue', count: 200 }, { name: 'Wed', count: 150 }, { name: 'Thu', count: 300 }, { name: 'Fri', count: 250 }, { name: 'Sat', count: 400 }, { name: 'Sun', count: 380 }],
            testAttemptsTrend: [{ name: 'Mon', count: 500 }, { name: 'Tue', count: 600 }, { name: 'Wed', count: 550 }, { name: 'Thu', count: 800 }, { name: 'Fri', count: 750 }, { name: 'Sat', count: 1200 }, { name: 'Sun', count: 1500 }],
            targetBreakdown: [{ name: 'NEET', value: 8000 }, { name: 'JEE', value: 4500 }],
            questionsBySubject: [{ subject: 'Physics', count: 15000 }, { subject: 'Chemistry', count: 12000 }, { subject: 'Biology', count: 10000 }, { subject: 'Maths', count: 8000 }],
            questionsByDiff: [{ diff: 'Easy', count: 15000 }, { diff: 'Medium', count: 20000 }, { diff: 'Hard', count: 10000 }]
        });
    }, []);

    if (!stats) return null;
    const PIE_COLORS = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b'];

    return (
        <div className="space-y-8">
            <h2 className="text-2xl font-bold">Comprehensive Analytics</h2>

            {/* Overview Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                    { label: 'Students', val: stats.totals.students, icon: <Users size={20} />, c: 'text-primary' },
                    { label: 'Instructors', val: stats.totals.instructors, icon: <GraduationCap size={20} />, c: 'text-secondary' },
                    { label: 'Courses', val: stats.totals.courses, icon: <BookOpen size={20} />, c: 'text-success' },
                    { label: 'Questions', val: stats.totals.questions, icon: <FileQuestion size={20} />, c: 'text-warning' },
                    { label: 'Tests', val: stats.totals.tests, icon: <FileText size={20} />, c: 'text-primary' },
                    { label: 'Doubts', val: stats.totals.doubts, icon: <AlertCircle size={20} />, c: 'text-danger' }
                ].map(item => (
                    <div key={item.label} className="glass-card p-4 text-center">
                        <div className={`mx-auto w-10 h-10 rounded-full bg-surfaceAlt flex items-center justify-center mb-2 ${item.c}`}>
                            {item.icon}
                        </div>
                        <div className="text-xl font-bold">{item.val}</div>
                        <div className="text-xs text-textMuted">{item.label}</div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Trend Charts */}
                <div className="glass-card p-6">
                    <h3 className="text-lg font-bold mb-6">User Registrations</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={stats.registrationTrend}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                                <XAxis dataKey="name" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', borderColor: '#ffffff10' }} />
                                <Line type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card p-6">
                    <h3 className="text-lg font-bold mb-6">Test Attempts</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={stats.testAttemptsTrend}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                                <XAxis dataKey="name" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', borderColor: '#ffffff10' }} />
                                <Line type="monotone" dataKey="count" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Bar & Pie Charts */}
                <div className="glass-card p-6">
                    <h3 className="text-lg font-bold mb-6">Questions by Subject</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats.questionsBySubject}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                                <XAxis dataKey="subject" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip cursor={{ fill: '#ffffff05' }} contentStyle={{ backgroundColor: '#1a1a2e', borderColor: '#ffffff10' }} />
                                <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card p-6 flex flex-col">
                    <h3 className="text-lg font-bold mb-6">Targets & Difficulty</h3>
                    <div className="flex-1 flex flex-col sm:flex-row gap-4">
                        <div className="flex-1 h-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={stats.targetBreakdown} cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={5} dataKey="value">
                                        {stats.targetBreakdown.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', borderColor: '#ffffff10' }} />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="flex-1 h-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={stats.questionsByDiff} layout="vertical">
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" horizontal={false} />
                                    <XAxis type="number" stroke="#94a3b8" hide />
                                    <YAxis dataKey="diff" type="category" stroke="#94a3b8" axisLine={false} tickLine={false} width={60} />
                                    <Tooltip cursor={{ fill: '#ffffff05' }} contentStyle={{ backgroundColor: '#1a1a2e', borderColor: '#ffffff10' }} />
                                    <Bar dataKey="count" fill="#f59e0b" radius={[0, 4, 4, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminStats;
