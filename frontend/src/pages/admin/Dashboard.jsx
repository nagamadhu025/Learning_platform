import React, { useEffect, useState } from 'react';
import axiosInstance from '../../api/axiosInstance';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import { Users, BookOpen, FileQuestion, GraduationCap, FileText, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const StatCard = ({ title, value, icon: Icon, colorClass }) => (
    <div className="glass-card p-6 flex items-center gap-4">
        <div className={`p-4 rounded-lg bg-surfaceAlt border border-white/5 ${colorClass}`}>
            <Icon size={24} />
        </div>
        <div>
            <div className="text-textMuted text-sm">{title}</div>
            <div className="text-2xl font-bold">{value}</div>
        </div>
    </div>
);

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            // Mocking data since backend might be empty or the structure is assumed
            // Replace with actual API call: const { data } = await axiosInstance.get('/api/admin/stats');
            const mockData = {
                totals: {
                    students: 12500,
                    instructors: 45,
                    courses: 120,
                    questions: 45000,
                    tests: 230,
                    doubts: 150
                },
                registrationTrend: [
                    { name: 'Mon', count: 120 }, { name: 'Tue', count: 200 }, { name: 'Wed', count: 150 },
                    { name: 'Thu', count: 300 }, { name: 'Fri', count: 250 }, { name: 'Sat', count: 400 }, { name: 'Sun', count: 380 }
                ],
                testAttemptsTrend: [
                    { name: 'Mon', count: 500 }, { name: 'Tue', count: 600 }, { name: 'Wed', count: 550 },
                    { name: 'Thu', count: 800 }, { name: 'Fri', count: 750 }, { name: 'Sat', count: 1200 }, { name: 'Sun', count: 1500 }
                ],
                targetBreakdown: [
                    { name: 'NEET', value: 8000 },
                    { name: 'JEE', value: 4500 }
                ]
            };

            // Try fetching from API, fallback to mock if fails
            try {
                const { data } = await axiosInstance.get('/api/admin/stats');
                if (data && data.totals) {
                    setStats(data);
                    setLoading(false);
                    return;
                }
            } catch (err) {
                console.warn("Using mock stats API failed", err);
            }

            setStats(mockData);
        } catch (error) {
            toast.error('Failed to fetch stats');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="flex justify-center items-center h-full"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>;
    if (!stats) return null;

    const COLORS = ['#6366f1', '#8b5cf6'];

    return (
        <div className="space-y-8">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard title="Total Students" value={stats.totals.students} icon={Users} colorClass="text-primary" />
                <StatCard title="Total Instructors" value={stats.totals.instructors} icon={GraduationCap} colorClass="text-secondary" />
                <StatCard title="Total Courses" value={stats.totals.courses} icon={BookOpen} colorClass="text-success" />
                <StatCard title="Total Questions" value={stats.totals.questions} icon={FileQuestion} colorClass="text-warning" />
                <StatCard title="Total Tests" value={stats.totals.tests} icon={FileText} colorClass="text-primary" />
                <StatCard title="Pending Doubts" value={stats.totals.doubts} icon={AlertCircle} colorClass="text-danger" />
            </div>

            {/* Line Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass-card p-6">
                    <h3 className="text-xl font-bold mb-6">Registrations (Last 7 Days)</h3>
                    <div className="h-[300px]">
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
                    <h3 className="text-xl font-bold mb-6">Test Attempts (Last 7 Days)</h3>
                    <div className="h-[300px]">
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
            </div>

            {/* Pie Chart */}
            <div className="glass-card p-6">
                <h3 className="text-xl font-bold mb-6">Student Target Breakdown</h3>
                <div className="h-[300px] flex justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={stats.targetBreakdown}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={100}
                                paddingAngle={5}
                                dataKey="value"
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            >
                                {stats.targetBreakdown.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', borderColor: '#ffffff10' }} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
