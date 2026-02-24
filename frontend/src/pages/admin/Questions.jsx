import React, { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';
import { Search, Plus, Upload, Edit, Trash2, Eye, CheckCircle, XCircle } from 'lucide-react';

const AdminQuestions = () => {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({
        subject: '', difficulty: '', isApproved: ''
    });

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newQ, setNewQ] = useState({
        subject: 'Physics', chapter: '', topic: '', exam: 'NEET', type: 'MCQ', difficulty: 'Medium',
        isPYQ: false, pyqYear: '', questionText: '', options: [{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }],
        correctAnswer: 'A', explanation: ''
    });

    useEffect(() => {
        fetchQuestions();
    }, [filters, searchTerm]);

    const fetchQuestions = async () => {
        setLoading(true);
        try {
            let query = `?search=${searchTerm}`;
            if (filters.subject) query += `&subject=${filters.subject}`;
            if (filters.difficulty) query += `&difficulty=${filters.difficulty}`;
            if (filters.isApproved !== '') query += `&isApproved=${filters.isApproved}`;

            const { data } = await axiosInstance.get(`/api/admin/questions${query}`);
            setQuestions(data.questions || []);
        } catch (err) {
            setQuestions([
                { _id: '1', questionText: 'What is the SI unit of Force?', subject: 'Physics', chapter: 'Mechanics', exam: 'NEET', difficulty: 'Easy', isPYQ: true, pyqYear: '2019', isApproved: true, createdBy: 'Admin' },
                { _id: '2', questionText: 'Describe SN2 reaction mechanism.', subject: 'Chemistry', chapter: 'Organic', exam: 'JEE_MAINS', difficulty: 'Hard', isPYQ: false, pyqYear: '', isApproved: false, createdBy: 'Inst A' }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const toggleApproval = async (id, currentStatus) => {
        try {
            await axiosInstance.patch(`/api/admin/questions/${id}/approve`, { isApproved: !currentStatus });
            toast.success(currentStatus ? 'Question Rejected' : 'Question Approved');
            fetchQuestions();
        } catch (err) {
            toast.error('Failed to change status');
        }
    };

    const handleBulkUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);
        try {
            await axiosInstance.post('/api/admin/questions/bulk', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.success('Bulk upload successful');
            fetchQuestions();
        } catch (err) {
            toast.error('Bulk upload failed');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Question Bank</h2>
                <div className="flex gap-4">
                    <label className="btn-gradient px-4 py-2 flex items-center gap-2 cursor-pointer opacity-80 hover:opacity-100">
                        <Upload size={18} /> Bulk Upload JSON
                        <input type="file" accept=".json" className="hidden" onChange={handleBulkUpload} />
                    </label>
                    <button onClick={() => setShowCreateModal(true)} className="btn-gradient px-4 py-2 flex items-center gap-2">
                        <Plus size={18} /> Add Question
                    </button>
                </div>
            </div>

            <div className="glass-card p-4 flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" size={18} />
                    <input
                        type="text" placeholder="Search questions..."
                        value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 w-full bg-surfaceAlt border border-white/10 rounded-lg focus:border-primary outline-none"
                    />
                </div>
                <select value={filters.subject} onChange={e => setFilters({ ...filters, subject: e.target.value })} className="bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2 w-40">
                    <option value="">All Subjects</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Biology">Biology</option>
                    <option value="Maths">Maths</option>
                </select>
                <select value={filters.difficulty} onChange={e => setFilters({ ...filters, difficulty: e.target.value })} className="bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2 w-40">
                    <option value="">All Diff.</option>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                </select>
                <select value={filters.isApproved} onChange={e => setFilters({ ...filters, isApproved: e.target.value })} className="bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2 w-40">
                    <option value="">All Status</option>
                    <option value="true">Approved</option>
                    <option value="false">Pending</option>
                </select>
            </div>

            <div className="glass-card overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-surfaceAlt text-textMuted text-sm uppercase">
                        <tr>
                            <th className="px-6 py-4 font-medium w-1/3">Question</th>
                            <th className="px-6 py-4 font-medium">Topic Details</th>
                            <th className="px-6 py-4 font-medium">Difficulty & Type</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                        {loading ? (
                            <tr><td colSpan="5" className="px-6 py-8 text-center text-textMuted">Loading...</td></tr>
                        ) : questions.map(q => (
                            <tr key={q._id} className="hover:bg-white/5 transition">
                                <td className="px-6 py-4">
                                    <div className="line-clamp-2 text-sm">{q.questionText}</div>
                                </td>
                                <td className="px-6 py-4 text-sm">
                                    <div className="font-semibold">{q.subject}</div>
                                    <div className="text-textMuted">{q.chapter}</div>
                                    <span className="text-xs text-primary">{q.exam}</span>
                                </td>
                                <td className="px-6 py-4 text-sm">
                                    <div>{q.difficulty}</div>
                                    {q.isPYQ && <span className="text-xs bg-warning/20 text-warning px-2 py-0.5 rounded-full mt-1 inline-block">PYQ {q.pyqYear}</span>}
                                </td>
                                <td className="px-6 py-4">
                                    {q.isApproved ?
                                        <span className="flex items-center gap-1 text-xs text-success"><CheckCircle size={14} /> Approved</span> :
                                        <span className="flex items-center gap-1 text-xs text-warning"><XCircle size={14} /> Pending</span>}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex justify-end gap-2">
                                        <button className="p-2 hover:bg-white/10 rounded text-blue-400" title="View"><Eye size={16} /></button>
                                        <button className="p-2 hover:bg-white/10 rounded text-secondary" title="Edit"><Edit size={16} /></button>
                                        <button onClick={() => toggleApproval(q._id, q.isApproved)} className={`p-2 hover:bg-white/10 rounded ${q.isApproved ? 'text-warning' : 'text-success'}`} title="Toggle Approval">
                                            {q.isApproved ? <XCircle size={16} /> : <CheckCircle size={16} />}
                                        </button>
                                        <button className="p-2 hover:bg-white/10 rounded text-danger" title="Delete"><Trash2 size={16} /></button>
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

export default AdminQuestions;
