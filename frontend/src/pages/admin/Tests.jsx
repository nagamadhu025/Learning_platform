import React, { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2, Globe, Radio, CheckCircle, Clock } from 'lucide-react';

const AdminTests = () => {
    const [tests, setTests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newTest, setNewTest] = useState({
        title: '', exam: 'NEET', type: 'CHAPTER', subject: '', chapter: '', duration: 60, scheduledAt: '',
        questions: []
    });

    useEffect(() => {
        fetchTests();
    }, []);

    const fetchTests = async () => {
        setLoading(true);
        try {
            const { data } = await axiosInstance.get('/api/admin/tests');
            setTests(data.tests || []);
        } catch (err) {
            setTests([
                { _id: '1', title: 'Thermodynamics Weekly Test', exam: 'NEET', type: 'CHAPTER', questionsCount: 45, duration: 60, totalMarks: 180, isPublished: true, isLive: false, scheduledAt: '2026-03-01T10:00:00Z' },
                { _id: '2', title: 'AIMR Grand Mock Test 1', exam: 'JEE_MAINS', type: 'MOCK', questionsCount: 90, duration: 180, totalMarks: 300, isPublished: true, isLive: true, scheduledAt: '2026-02-25T09:00:00Z' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await axiosInstance.post('/api/admin/tests', newTest);
            toast.success('Test created successfully');
            setShowCreateModal(false);
            fetchTests();
        } catch (err) {
            toast.error('Failed to create test');
        }
    };

    const toggleStatus = async (id, action) => {
        // action: 'publish', 'unpublish', 'live', 'end'
        try {
            await axiosInstance.patch(`/api/admin/tests/${id}/${action}`);
            toast.success(`Action ${action} successful`);
            fetchTests();
        } catch (err) {
            toast.error(`Failed to ${action} test`);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Manage Tests</h2>
                <button onClick={() => setShowCreateModal(true)} className="btn-gradient px-4 py-2 flex items-center gap-2">
                    <Plus size={18} /> Create Test
                </button>
            </div>

            <div className="glass-card overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-surfaceAlt text-textMuted text-sm uppercase">
                        <tr>
                            <th className="px-6 py-4 font-medium">Test Info</th>
                            <th className="px-6 py-4 font-medium">Type/Exam</th>
                            <th className="px-6 py-4 font-medium">Details</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                        {loading ? (
                            <tr><td colSpan="5" className="px-6 py-8 text-center text-textMuted">Loading tests...</td></tr>
                        ) : tests.map(test => (
                            <tr key={test._id} className="hover:bg-white/5 transition">
                                <td className="px-6 py-4">
                                    <div className="font-bold text-lg mb-1">{test.title}</div>
                                    <div className="text-sm text-textMuted flex items-center gap-2">
                                        <Clock size={14} /> {new Date(test.scheduledAt).toLocaleString()}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="font-semibold text-primary">{test.exam}</div>
                                    <div className="text-sm text-textMuted">{test.type}</div>
                                </td>
                                <td className="px-6 py-4 text-sm">
                                    <div>{test.questionsCount} Questions</div>
                                    <div className="text-textMuted">{test.duration} mins • {test.totalMarks} Marks</div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col gap-1">
                                        {test.isPublished ?
                                            <span className="flex items-center gap-1 text-xs text-success"><CheckCircle size={12} /> Published</span> :
                                            <span className="flex items-center gap-1 text-xs text-textMuted"><CheckCircle size={12} /> Draft</span>}
                                        {test.isLive && <span className="flex items-center gap-1 text-xs text-danger animate-pulse"><Radio size={12} /> LIVE NOW</span>}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center justify-end gap-2">
                                        <button onClick={() => toggleStatus(test._id, test.isLive ? 'end' : 'live')} className={`p-2 hover:bg-white/10 rounded transition ${test.isLive ? 'text-textMuted' : 'text-danger'}`} title={test.isLive ? "End Live" : "Go Live Now"}>
                                            <Radio size={18} />
                                        </button>
                                        <button onClick={() => toggleStatus(test._id, test.isPublished ? 'unpublish' : 'publish')} className={`p-2 hover:bg-white/10 rounded transition ${test.isPublished ? 'text-warning' : 'text-success'}`} title="Toggle Publish">
                                            <Globe size={18} />
                                        </button>
                                        <button className="p-2 hover:bg-white/10 rounded-lg text-secondary transition" title="Edit">
                                            <Edit size={18} />
                                        </button>
                                        <button className="p-2 hover:bg-white/10 rounded-lg text-danger transition" title="Delete">
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showCreateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4 py-8">
                    <div className="glass-card w-full max-w-4xl p-6 h-full flex flex-col">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold">Create New Test</h3>
                            <button onClick={() => setShowCreateModal(false)} className="text-textMuted hover:text-white transition">✕</button>
                        </div>
                        <div className="flex-1 overflow-y-auto pr-2">
                            <form id="createTestForm" onSubmit={handleCreate} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Test Title</label>
                                        <input type="text" required value={newTest.title} onChange={e => setNewTest({ ...newTest, title: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Exam Target</label>
                                        <select value={newTest.exam} onChange={e => setNewTest({ ...newTest, exam: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2">
                                            <option value="NEET">NEET</option>
                                            <option value="JEE_MAINS">JEE Mains</option>
                                            <option value="JEE_ADVANCED">JEE Advanced</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Test Type</label>
                                        <select value={newTest.type} onChange={e => setNewTest({ ...newTest, type: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2">
                                            <option value="CHAPTER">Chapter Test</option>
                                            <option value="SUBJECT">Subject Test</option>
                                            <option value="MOCK">Full Mock Test</option>
                                            <option value="AIMR">AIMR Live</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Duration (mins)</label>
                                        <input type="number" required value={newTest.duration} onChange={e => setNewTest({ ...newTest, duration: Number(e.target.value) })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Scheduled Date</label>
                                        <input type="datetime-local" required value={newTest.scheduledAt} onChange={e => setNewTest({ ...newTest, scheduledAt: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2" />
                                    </div>
                                </div>

                                <div className="mt-8 border-t border-white/10 pt-6">
                                    <h4 className="text-lg font-semibold mb-4 text-primary">Select Questions</h4>
                                    <div className="p-8 border border-dashed border-white/20 rounded-lg text-center bg-surfaceAlt/50">
                                        <p className="text-textMuted mb-2">Question selector component goes here.</p>
                                        <p className="text-sm font-mono text-secondary">Total Selected: {newTest.questions.length} | Marks: {newTest.questions.length * 4}</p>
                                        <button type="button" className="mt-4 border border-primary text-primary hover:bg-primary hover:text-white px-4 py-2 rounded transition">
                                            Open Question Bank Selector
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-white/10">
                            <button onClick={() => setShowCreateModal(false)} className="px-4 py-2 hover:bg-white/5 rounded-lg transition">Cancel</button>
                            <button form="createTestForm" type="submit" className="btn-gradient px-6 py-2 rounded-lg">Save Test</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminTests;
