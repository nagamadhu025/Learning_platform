import React, { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';
import { MessageCircle, CheckCircle, Clock, Search, Send } from 'lucide-react';

const InstructorDoubts = () => {
    const [doubts, setDoubts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedDoubt, setSelectedDoubt] = useState(null);
    const [answerDraft, setAnswerDraft] = useState('');

    useEffect(() => {
        fetchDoubts();
    }, []);

    const fetchDoubts = async () => {
        setLoading(true);
        try {
            const { data } = await axiosInstance.get('/api/instructor/doubts');
            setDoubts(data.doubts || []);
        } catch (err) {
            setDoubts([
                { _id: '1', studentName: 'Rahul', subject: 'Physics', text: 'How to calculate the center of mass in a semi-circular ring?', status: 'PENDING', createdAt: '2 hours ago' },
                { _id: '2', studentName: 'Priya', subject: 'Physics', text: 'Can you explain the Coriolis force again?', status: 'RESOLVED', answer: 'The Coriolis force is an inertial or fictitious force...', createdAt: '1 day ago' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleResolve = async (e) => {
        e.preventDefault();
        if (!answerDraft.trim()) return toast.error("Answer cannot be empty");

        try {
            await axiosInstance.post(`/api/instructor/doubts/${selectedDoubt._id}/resolve`, { answer: answerDraft });
            toast.success("Doubt resolved successfully!");
            setAnswerDraft('');
            setSelectedDoubt(null);
            fetchDoubts();
        } catch (err) {
            toast.success("Mock Resolved!");
            setAnswerDraft('');
            setSelectedDoubt(null);
            fetchDoubts();
        }
    };

    return (
        <div className="space-y-6 h-full flex flex-col">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                    <MessageCircle className="text-primary" /> Resolve Doubts
                </h2>
                <div className="flex gap-2 text-sm">
                    <span className="px-3 py-1 bg-warning/10 text-warning rounded-full border border-warning/20">
                        {doubts.filter(d => d.status === 'PENDING').length} Pending
                    </span>
                </div>
            </div>

            <div className="flex-1 flex flex-col md:flex-row gap-6 h-[calc(100vh-12rem)]">
                {/* Doubts List */}
                <div className="w-full md:w-1/3 glass-card overflow-hidden flex flex-col">
                    <div className="p-4 border-b border-white/10">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" size={16} />
                            <input type="text" placeholder="Search pending..." className="w-full pl-9 pr-4 py-2 bg-surfaceAlt border border-white/10 rounded-lg text-sm outline-none" />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto p-2 space-y-2">
                        {loading ? (
                            <div className="text-center p-4 text-textMuted text-sm">Loading...</div>
                        ) : doubts.map(doubt => (
                            <div
                                key={doubt._id}
                                onClick={() => setSelectedDoubt(doubt)}
                                className={`p-4 rounded-lg cursor-pointer transition border ${selectedDoubt?._id === doubt._id ? 'bg-primary/10 border-primary/50' : 'bg-surfaceAlt border-white/5 hover:border-white/20'}`}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-xs font-semibold text-textMuted">{doubt.studentName}</span>
                                    {doubt.status === 'RESOLVED' ? (
                                        <span className="text-success"><CheckCircle size={14} /></span>
                                    ) : (
                                        <span className="text-warning"><Clock size={14} /></span>
                                    )}
                                </div>
                                <div className="text-sm font-medium line-clamp-2">{doubt.text}</div>
                                <div className="text-xs text-textMuted mt-2">{doubt.createdAt}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Doubt Resolution Detail Area */}
                <div className="flex-1 glass-card overflow-hidden flex flex-col p-6">
                    {selectedDoubt ? (
                        <div className="flex flex-col h-full">
                            <div className="mb-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
                                        {selectedDoubt.studentName.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="font-bold">{selectedDoubt.studentName}</div>
                                        <div className="text-xs text-textMuted">{selectedDoubt.subject} • {selectedDoubt.createdAt}</div>
                                    </div>
                                    <div className="ml-auto">
                                        {selectedDoubt.status === 'RESOLVED' ? (
                                            <span className="flex items-center gap-1 text-sm text-success bg-success/10 px-3 py-1 rounded-lg border border-success/20"><CheckCircle size={16} /> Resolved</span>
                                        ) : (
                                            <span className="flex items-center gap-1 text-sm text-warning bg-warning/10 px-3 py-1 rounded-lg border border-warning/20"><Clock size={16} /> Pending</span>
                                        )}
                                    </div>
                                </div>

                                <div className="bg-surfaceAlt p-4 rounded-lg border border-white/10 text-lg leading-relaxed">
                                    {selectedDoubt.text}
                                    {/* Image attachment mockup */}
                                    <div className="mt-4 p-4 border border-dashed border-white/20 rounded text-center text-textMuted text-sm bg-black/20">
                                        [Image Attachment - Mechanics_Problem_3.jpg]
                                    </div>
                                </div>
                            </div>

                            <div className="mt-auto border-t border-white/10 pt-6">
                                {selectedDoubt.status === 'RESOLVED' ? (
                                    <div>
                                        <h4 className="font-bold text-success mb-2">Your Answer:</h4>
                                        <div className="p-4 bg-success/5 border border-success/20 rounded-lg text-textPrimary/90">
                                            {selectedDoubt.answer}
                                        </div>
                                    </div>
                                ) : (
                                    <form onSubmit={handleResolve}>
                                        <label className="block text-sm font-medium mb-2 text-primary">Write your detailed answer:</label>
                                        <textarea
                                            required
                                            value={answerDraft}
                                            onChange={e => setAnswerDraft(e.target.value)}
                                            rows="6"
                                            placeholder="Use LaTeX syntax $E=mc^2$ for formulas if needed..."
                                            className="w-full bg-surfaceAlt border border-white/10 rounded-lg p-4 outline-none focus:border-primary transition resize-none mb-4"
                                        ></textarea>
                                        <div className="flex justify-end gap-3">
                                            <button type="submit" className="btn-gradient px-6 py-2 rounded-lg font-bold flex items-center gap-2">
                                                <Send size={16} /> Mark as Resolved
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-textMuted">
                            <MessageCircle size={48} className="mb-4 opacity-50" />
                            <p>Select a doubt from the list to view and resolve.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InstructorDoubts;
