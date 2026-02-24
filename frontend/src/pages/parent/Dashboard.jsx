import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Activity, Flame, Star, Send, Calendar, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const ParentDashboard = () => {
    const { user } = useSelector(state => state.auth);
    const [studentData, setStudentData] = useState(null);
    const [showMessageModal, setShowMessageModal] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        // Mock child data for parent
        setStudentData({
            name: 'Aman Sharma',
            target: 'NEET',
            streak: 5,
            xp: 1250,
            recentTests: [
                { name: 'Physics Part Test 1', score: 140, total: 180, percentage: 77.7 },
                { name: 'Chemistry Full Mock', score: 120, total: 180, percentage: 66.6 }
            ],
            studyPlan: [
                { title: 'Complete Electrostatics Theory', type: 'LEARN', isDone: true },
                { title: 'Solve 30 PYQs - Optics', type: 'PRACTICE', isDone: true },
                { title: 'Revise Aldehydes & Ketones', type: 'REVISE', isDone: false }
            ],
            attendance: 92
        });
    }, []);

    const handleMessageSend = (e) => {
        e.preventDefault();
        if (!message.trim()) return;
        toast.success("Message sent to the instructor!");
        setMessage('');
        setShowMessageModal(false);
    };

    if (!studentData) return null;

    return (
        <div className="space-y-6">
            <div className="glass-card bg-gradient-to-r from-secondary/20 to-primary/10 p-8 rounded-2xl border-secondary/30">
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-6">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Student Overview</h1>
                        <p className="text-lg text-textPrimary/80">
                            Monitoring progress for <span className="font-bold text-white">{studentData.name}</span> ({studentData.target})
                        </p>
                    </div>
                    <button
                        onClick={() => setShowMessageModal(true)}
                        className="btn-gradient px-6 py-3 rounded-lg flex items-center justify-center gap-2 font-bold whitespace-nowrap"
                    >
                        <Send size={18} /> Message Instructor
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Current Streak', val: `${studentData.streak} Days`, icon: <Flame size={24} className="text-warning" /> },
                    { label: 'Total XP', val: studentData.xp, icon: <Star size={24} className="text-secondary" /> },
                    { label: 'Avg Profile Accuracy', val: '72%', icon: <Activity size={24} className="text-primary" /> },
                    { label: 'Attendance', val: `${studentData.attendance}%`, icon: <CheckCircle size={24} className="text-success" /> }
                ].map(s => (
                    <div key={s.label} className="glass-card p-6 flex flex-col items-center justify-center text-center">
                        <div className="mb-2">{s.icon}</div>
                        <div className="text-2xl font-bold">{s.val}</div>
                        <div className="text-sm text-textMuted">{s.label}</div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass-card p-6">
                    <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Recent Test Performance</h3>
                    <div className="space-y-4">
                        {studentData.recentTests.map((test, i) => (
                            <div key={i} className="bg-surfaceAlt p-4 rounded-lg border border-white/5 flex justify-between items-center">
                                <div>
                                    <div className="font-bold text-lg">{test.name}</div>
                                    <div className="text-sm text-textMuted">Score: {test.score} / {test.total}</div>
                                </div>
                                <div className="text-right">
                                    <div className={`text-xl font-bold ${test.percentage >= 75 ? 'text-success' : 'text-warning'}`}>
                                        {test.percentage}%
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-4 py-2 border border-white/10 rounded-lg hover:bg-white/5 transition text-sm text-textMuted">View Detailed Analytics</button>
                </div>

                <div className="glass-card p-6">
                    <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4 flex items-center gap-2">
                        <Calendar className="text-secondary" /> Today's Study Plan
                    </h3>
                    <div className="space-y-3">
                        {studentData.studyPlan.map((task, i) => (
                            <div key={i} className={`p-3 rounded-lg border flex items-start gap-3 ${task.isDone ? 'bg-success/10 border-success/30' : 'bg-surfaceAlt border-white/10'}`}>
                                <div className="mt-0.5">
                                    <CheckCircle size={18} className={task.isDone ? 'text-success' : 'text-textMuted/50'} />
                                </div>
                                <div>
                                    <div className={`font-medium ${task.isDone ? 'text-textMuted line-through' : ''}`}>{task.title}</div>
                                    <div className="text-xs text-textMuted mt-1">{task.type}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {showMessageModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
                    <div className="glass-card w-full max-w-lg p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold">Message Instructor</h3>
                            <button onClick={() => setShowMessageModal(false)} className="text-textMuted hover:text-white transition">✕</button>
                        </div>
                        <form onSubmit={handleMessageSend}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-1">Select Instructor</label>
                                <select className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2">
                                    <option>Dr. HC Verma (Physics)</option>
                                    <option>Alakh Pandey (Chemistry)</option>
                                </select>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-1">Message</label>
                                <textarea
                                    required
                                    rows="4"
                                    value={message}
                                    onChange={e => setMessage(e.target.value)}
                                    placeholder="Need updates on Aman's recent performance..."
                                    className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-3 resize-none outline-none focus:border-secondary transition"
                                ></textarea>
                            </div>
                            <div className="flex justify-end gap-3">
                                <button type="button" onClick={() => setShowMessageModal(false)} className="px-4 py-2 hover:bg-white/5 rounded-lg transition">Cancel</button>
                                <button type="submit" className="bg-secondary text-white font-bold px-6 py-2 rounded-lg hover:bg-secondary/90 transition">Send Message</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ParentDashboard;
