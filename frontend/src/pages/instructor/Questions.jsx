import React, { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';
import { Search, Plus, Edit, Trash2, Eye, CheckCircle, XCircle } from 'lucide-react';

const InstructorQuestions = () => {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // Same state logic as AdminQuestions
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newQ, setNewQ] = useState({
        subject: 'Physics', chapter: '', topic: '', exam: 'NEET', type: 'MCQ', difficulty: 'Medium',
        isPYQ: false, pyqYear: '', questionText: '', options: [{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }],
        correctAnswer: 'A', explanation: ''
    });

    useEffect(() => {
        fetchQuestions();
    }, [searchTerm]);

    const fetchQuestions = async () => {
        setLoading(true);
        try {
            const { data } = await axiosInstance.get(`/api/instructor/questions?search=${searchTerm}`);
            setQuestions(data.questions || []);
        } catch (err) {
            setQuestions([
                { _id: '1', questionText: 'A particle is moving in a circular path. Its velocity is...', subject: 'Physics', chapter: 'Kinematics', exam: 'NEET', difficulty: 'Medium', isPYQ: false, isApproved: true },
                { _id: '2', questionText: 'Which law of thermodynamics defines temperature?', subject: 'Physics', chapter: 'Thermodynamics', exam: 'JEE_MAINS', difficulty: 'Easy', isPYQ: true, pyqYear: '2021', isApproved: false }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this question?")) return;
        try {
            await axiosInstance.delete(`/api/instructor/questions/${id}`);
            toast.success("Question deleted");
            fetchQuestions();
        } catch (err) {
            toast.error("Failed to delete");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">My Question Bank</h2>
                <button onClick={() => setShowCreateModal(true)} className="btn-gradient px-4 py-2 flex items-center gap-2">
                    <Plus size={18} /> Add Question
                </button>
            </div>

            <div className="glass-card p-4 flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" size={18} />
                    <input
                        type="text" placeholder="Search my questions..."
                        value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 w-full bg-surfaceAlt border border-white/10 rounded-lg focus:border-primary outline-none"
                    />
                </div>
            </div>

            <div className="glass-card overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-surfaceAlt text-textMuted text-sm uppercase">
                        <tr>
                            <th className="px-6 py-4 font-medium w-1/2">Question</th>
                            <th className="px-6 py-4 font-medium">Topic Details</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                        {loading ? (
                            <tr><td colSpan="4" className="px-6 py-8 text-center text-textMuted">Loading...</td></tr>
                        ) : questions.map(q => (
                            <tr key={q._id} className="hover:bg-white/5 transition">
                                <td className="px-6 py-4">
                                    <div className="line-clamp-2 text-sm">{q.questionText}</div>
                                    {q.isPYQ && <span className="text-xs bg-warning/20 text-warning px-2 py-0.5 rounded-full mt-2 inline-block">PYQ {q.pyqYear}</span>}
                                </td>
                                <td className="px-6 py-4 text-sm">
                                    <div className="font-semibold">{q.subject}</div>
                                    <div className="text-textMuted">{q.chapter}</div>
                                    <span className="text-xs text-primary">{q.exam}</span>
                                </td>
                                <td className="px-6 py-4">
                                    {q.isApproved ?
                                        <span className="flex items-center gap-1 text-xs text-success"><CheckCircle size={14} /> Approved</span> :
                                        <span className="flex items-center gap-1 text-xs text-warning"><XCircle size={14} /> Pending Review</span>}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex justify-end gap-2">
                                        <button className="p-2 hover:bg-white/10 rounded text-blue-400" title="View"><Eye size={16} /></button>
                                        <button className="p-2 hover:bg-white/10 rounded text-secondary" title="Edit"><Edit size={16} /></button>
                                        <button onClick={() => handleDelete(q._id)} className="p-2 hover:bg-white/10 rounded text-danger" title="Delete"><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InstructorQuestions;
