import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Flame, Star, BookOpen, Edit3, Target, CheckCircle, Sparkles, TrendingUp } from 'lucide-react';
import AiChatWidget from '../../components/student/AiChatWidget';

const StudentDashboard = () => {
    const { user } = useSelector(state => state.auth);
    const [stats, setStats] = useState(null);

    useEffect(() => {
        // Mock user stats
        setStats({
            streak: 5,
            xp: 1250,
            coursesEnrolled: 4,
            testsTaken: 12,
            weakTopics: ['Rotational Motion', 'Organic Mechanisms', 'Integration'],
            recentTests: [
                { id: 1, name: 'Physics Part Test 1', score: "140/180", date: '2 days ago' },
                { id: 2, name: 'Chemistry Full Mock', score: "155/180", date: '5 days ago' }
            ],
            studyPlan: [
                { id: 1, title: 'Watch Physics Lec 4', type: 'LEARN', done: true },
                { id: 2, title: 'Solve 50 Chem PYQs', type: 'PRACTICE', done: false },
                { id: 3, title: 'Revise Bio Notes', type: 'REVISE', done: false }
            ]
        });
    }, []);

    const toggleTask = (id) => {
        setStats(prev => ({
            ...prev,
            studyPlan: prev.studyPlan.map(t => t.id === id ? { ...t, done: !t.done } : t)
        }));
    };

    if (!stats) return null;

    return (
        <div className="space-y-6 pb-20">
            {/* AI Doubt Solver Widget */}
            <AiChatWidget />

            {/* Hero Welcome Banner */}
            <div className="glass-card bg-gradient-to-r from-indigo-900/40 via-purple-900/40 to-indigo-900/40 p-8 rounded-3xl border border-indigo-500/20 relative overflow-hidden group hover:border-indigo-400/40 transition-colors duration-500">
                <div className="absolute -left-20 -top-20 w-64 h-64 bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-indigo-400/30 transition-colors duration-700"></div>
                <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-purple-500/20 blur-3xl rounded-full group-hover:bg-purple-400/30 transition-colors duration-700"></div>

                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium mb-4 backdrop-blur-md">
                            <Sparkles size={16} className="text-yellow-400" />
                            <span className="text-white/90">Daily Goal Active</span>
                        </div>
                        <h1 className="text-4xl font-extrabold mb-2 tracking-tight">Welcome back, {user?.name || 'Student'}! 👋</h1>
                        <p className="text-lg text-white/70 font-medium">
                            Target: <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 font-bold px-1">{user?.target || 'NEET'}</span>
                            <span className="mx-2 opacity-50">•</span> Let's crush your goals today.
                        </p>
                    </div>
                    <div className="hidden lg:block">
                        <div className="w-32 h-32 rounded-full border-[6px] border-indigo-500/30 flex items-center justify-center relative inner-shadow-lg bg-surfaceAlt/50 backdrop-blur-xl">
                            <div className="text-center">
                                <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-300 to-purple-400">85%</span>
                                <div className="text-[10px] text-white/50 uppercase tracking-widest font-bold mt-1">On Track</div>
                            </div>
                            {/* Decorative ring */}
                            <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                                <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-indigo-500" strokeDasharray="364" strokeDashoffset="54" strokeLinecap="round" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Current Streak', val: `${stats.streak} Days`, icon: <Flame size={26} className="text-orange-400" />, gradient: "from-orange-500/10 to-red-500/10", border: "hover:border-orange-500/30" },
                    { label: 'XP Points', val: stats.xp, icon: <Star size={26} className="text-yellow-400" />, gradient: "from-yellow-500/10 to-amber-500/10", border: "hover:border-yellow-500/30" },
                    { label: 'Enrolled Courses', val: stats.coursesEnrolled, icon: <BookOpen size={26} className="text-emerald-400" />, gradient: "from-emerald-500/10 to-teal-500/10", border: "hover:border-emerald-500/30" },
                    { label: 'Tests Taken', val: stats.testsTaken, icon: <Edit3 size={26} className="text-blue-400" />, gradient: "from-blue-500/10 to-indigo-500/10", border: "hover:border-blue-500/30" }
                ].map((s, i) => (
                    <div key={i} className={`glass-card p-6 flex flex-col items-center justify-center text-center bg-gradient-to-br ${s.gradient} ${s.border} transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg rounded-2xl`}>
                        <div className="mb-3 p-3 bg-surfaceAlt rounded-2xl shadow-inner inline-block relative overflow-hidden">
                            <div className="absolute inset-0 bg-white/5 opacity-0 hover:opacity-100 transition-opacity"></div>
                            {s.icon}
                        </div>
                        <div className="text-3xl font-black tracking-tight">{s.val}</div>
                        <div className="text-sm font-medium text-white/60 mt-1 uppercase tracking-wider">{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Study Plan List */}
                <div className="glass-card p-6 lg:col-span-1 rounded-2xl border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold flex items-center gap-2"><Target className="text-indigo-400" /> Today's Plan</h3>
                        <span className="text-xs font-bold px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded-md">3 Tasks</span>
                    </div>

                    <div className="space-y-3">
                        {stats.studyPlan.map(task => (
                            <div key={task.id}
                                onClick={() => toggleTask(task.id)}
                                className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 flex items-start gap-4 shadow-sm hover:shadow-md 
                                ${task.done
                                        ? 'bg-emerald-500/5 border-emerald-500/20 opacity-70 hover:opacity-100'
                                        : 'bg-surfaceAlt/80 border-white/5 hover:border-indigo-500/30 hover:bg-surfaceAlt'}`}>

                                <button className={`mt-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors
                                    ${task.done ? 'border-emerald-500 bg-emerald-500/20' : 'border-white/20 group-hover:border-primary'}`}>
                                    {task.done && <CheckCircle size={14} className="text-emerald-400" />}
                                </button>

                                <div>
                                    <div className={`font-semibold text-[15px] ${task.done ? 'line-through text-white/40' : 'text-white/90'}`}>{task.title}</div>
                                    <div className={`text-[10px] mt-2 px-2.5 py-1 rounded-md font-bold inline-block tracking-wider uppercase
                                        ${task.type === 'LEARN' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                                            task.type === 'PRACTICE' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                                'bg-orange-500/10 text-orange-400 border border-orange-500/20'}`}>
                                        {task.type}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-6 flex flex-col">

                    {/* Motivational Quote banner */}
                    <div className="glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-6 rounded-2xl bg-gradient-to-r from-surfaceAlt to-surface border-white/5 relative overflow-hidden group">
                        <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-indigo-500/10 to-transparent pointer-events-none"></div>
                        <div className="flex-1">
                            <h3 className="text-sm font-bold mb-2 uppercase tracking-widest text-indigo-400 flex items-center gap-2">
                                <TrendingUp size={16} /> Daily Inspiration
                            </h3>
                            <p className="text-white/80 font-medium text-lg leading-relaxed">
                                "Success is not final, failure is not fatal: it is the courage to continue that counts."
                            </p>
                        </div>
                        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl shadow-lg transform group-hover:rotate-12 transition-transform duration-500">
                            💡
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">

                        {/* Weak Topics */}
                        <div className="glass-card p-6 rounded-2xl border-white/5 hover:border-red-500/20 transition-colors flex flex-col">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-red-500/10 rounded-lg"><TrendingUp className="text-red-400 transform rotate-180" size={20} /></div>
                                <h3 className="text-lg font-bold text-white/90">Weak Topics</h3>
                            </div>

                            <ul className="space-y-3 flex-1">
                                {stats.weakTopics.map((topic, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm font-medium bg-surfaceAlt/50 p-3 rounded-xl border border-white/5">
                                        <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
                                        <span className="text-white/80">{topic}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className="mt-6 w-full py-3 rounded-xl bg-red-500/10 text-red-400 font-bold text-sm hover:bg-red-500/20 transition-colors border border-red-500/20">
                                Practice these now
                            </button>
                        </div>

                        {/* Recent Tests */}
                        <div className="glass-card p-6 rounded-2xl border-white/5 hover:border-indigo-500/20 transition-colors flex flex-col">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-indigo-500/10 rounded-lg"><Edit3 className="text-indigo-400" size={20} /></div>
                                <h3 className="text-lg font-bold text-white/90">Recent Tests</h3>
                            </div>

                            <div className="space-y-3 flex-1">
                                {stats.recentTests.map(test => (
                                    <div key={test.id} className="flex justify-between items-center p-4 bg-surfaceAlt/80 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                                        <div>
                                            <div className="font-bold text-[15px] mb-1 text-white/90">{test.name}</div>
                                            <div className="text-xs text-white/40 font-medium uppercase tracking-wider">{test.date}</div>
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <div className="font-black text-emerald-400 text-lg">{test.score}</div>
                                            <div className="text-[10px] text-emerald-400/60 font-bold uppercase tracking-widest">Score</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button className="mt-6 w-full py-3 rounded-xl bg-surfaceAlt text-white/60 font-bold text-sm hover:bg-white/5 hover:text-white/90 transition-colors border border-white/5">
                                View Full Analysis
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
