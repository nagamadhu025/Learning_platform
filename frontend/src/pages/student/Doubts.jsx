import React, { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';
import { HelpCircle, Upload, MessageCircle, CheckCircle, Clock } from 'lucide-react';

const StudentDoubts = () => {
    const [doubts, setDoubts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newDoubt, setNewDoubt] = useState({ subject: 'Physics', course: '', text: '', image: null });
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        fetchDoubts();
        fetchCourses();
    }, []);

    const fetchDoubts = async () => {
        setLoading(true);
        try {
            const { data } = await axiosInstance.get('/api/student/doubts');
            setDoubts(data.doubts || []);
        } catch (err) {
            setDoubts([
                { _id: '1', subject: 'Physics', text: 'How to calculate the center of mass in a semi-circular ring?', status: 'RESOLVED', answer: 'Use integration: y_com = integral(y*dm)/M = 2R/pi.', instructorName: 'Dr. HC Verma', createdAt: '2 days ago' },
                { _id: '2', subject: 'Chemistry', text: 'Why is fluorine the most electronegative?', status: 'PENDING', createdAt: '5 hours ago' }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const fetchCourses = async () => {
        try {
            const { data } = await axiosInstance.get('/api/student/courses');
            setCourses(data.courses.filter(c => c.isEnrolled) || []);
        } catch (err) {
            setCourses([{ _id: '1', title: 'NEET Physics Crash' }]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newDoubt.text.trim()) return toast.error("Question text is required");

        // Logic for form data including image upload could go here
        try {
            await axiosInstance.post('/api/student/doubts', newDoubt);
            toast.success("Doubt submitted successfully");
            setNewDoubt({ subject: 'Physics', course: '', text: '', image: null });
            fetchDoubts();
        } catch (err) {
            toast.error("Mock Doubt submitted!");
            fetchDoubts(); // refresh
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="glass-card p-6 border border-primary/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-bl-full blur-2xl"></div>
                <div className="relative z-10">
                    <h2 className="text-2xl font-bold flex items-center gap-2 mb-2">
                        <HelpCircle className="text-primary" /> Ask a Doubt
                    </h2>
                    <p className="text-textMuted mb-6">Stuck somewhere? Ask our expert instructors.</p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Subject</label>
                                <select value={newDoubt.subject} onChange={e => setNewDoubt({ ...newDoubt, subject: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2">
                                    <option value="Physics">Physics</option>
                                    <option value="Chemistry">Chemistry</option>
                                    <option value="Biology">Biology</option>
                                    <option value="Maths">Maths</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Related Course (Optional)</label>
                                <select value={newDoubt.course} onChange={e => setNewDoubt({ ...newDoubt, course: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2">
                                    <option value="">None / General</option>
                                    {courses.map(c => <option key={c._id} value={c._id}>{c.title}</option>)}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Your Question</label>
                            <textarea
                                rows="4" required
                                value={newDoubt.text} onChange={e => setNewDoubt({ ...newDoubt, text: e.target.value })}
                                placeholder="Type your question here..."
                                className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-3 resize-none outline-none focus:border-primary transition"
                            />
                        </div>

                        <div className="flex justify-between items-center pt-2">
                            <label className="flex items-center gap-2 text-sm text-textMuted hover:text-white cursor-pointer transition">
                                <Upload size={18} /> Attach Image (Optional)
                                <input type="file" accept="image/*" className="hidden" onChange={e => setNewDoubt({ ...newDoubt, image: e.target.files[0] })} />
                                <span className="text-primary text-xs">{newDoubt.image?.name}</span>
                            </label>
                            <button type="submit" className="btn-gradient py-2 px-8 rounded-lg font-bold">Submit Doubt</button>
                        </div>
                    </form>
                </div>
            </div>

            <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <MessageCircle className="text-secondary" /> My Doubts History
                </h3>
                <div className="space-y-4">
                    {loading ? (
                        <div className="text-center py-8 text-textMuted">Loading doubts...</div>
                    ) : doubts.length === 0 ? (
                        <div className="glass-card p-8 text-center text-textMuted">You haven't asked any doubts yet.</div>
                    ) : doubts.map(doubt => (
                        <div key={doubt._id} className="glass-card p-6 transition hover:bg-white/5">
                            <div className="flex justify-between items-start mb-3">
                                <span className="px-3 py-1 bg-surfaceAlt rounded-full text-xs font-semibold">{doubt.subject}</span>
                                {doubt.status === 'RESOLVED' ? (
                                    <span className="flex items-center gap-1 text-xs text-success bg-success/10 px-2 py-1 rounded"><CheckCircle size={14} /> Resolved</span>
                                ) : (
                                    <span className="flex items-center gap-1 text-xs text-warning bg-warning/10 px-2 py-1 rounded"><Clock size={14} /> Pending</span>
                                )}
                            </div>
                            <h4 className="font-semibold text-lg mb-2">{doubt.text}</h4>
                            <div className="text-xs text-textMuted mb-4 flex gap-4">
                                <span>Asked {doubt.createdAt}</span>
                                {doubt.status === 'RESOLVED' && <span className="text-primary">Answered by {doubt.instructorName || 'Instructor'}</span>}
                            </div>

                            {doubt.status === 'RESOLVED' && doubt.answer && (
                                <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                                    <div className="font-semibold text-success mb-1 text-sm">Expert Answer:</div>
                                    <p className="text-sm leading-relaxed">{doubt.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StudentDoubts;
