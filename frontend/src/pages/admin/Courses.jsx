import React, { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2, Globe, Users, BookOpen } from 'lucide-react';

const AdminCourses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [instructors, setInstructors] = useState([]);

    const [newCourse, setNewCourse] = useState({
        title: '', description: '', category: 'NEET', subject: '', thumbnailUrl: '', instructor: ''
    });

    useEffect(() => {
        fetchCourses();
        fetchInstructors();
    }, []);

    const fetchCourses = async () => {
        setLoading(true);
        try {
            const { data } = await axiosInstance.get('/api/admin/courses');
            setCourses(data || []);
        } catch (err) {
            // Mock data if backend not fully wired
            setCourses([
                { _id: '1', title: 'Complete Physics for NEET', subject: 'Physics', category: 'NEET', instructorName: 'Dr. HC Verma', isPublished: true, enrolledCount: 1540, thumbnailUrl: 'https://via.placeholder.com/300x160' },
                { _id: '2', title: 'Organic Chemistry Masterclass', subject: 'Chemistry', category: 'JEE_MAINS', instructorName: 'Alakh Pandey', isPublished: false, enrolledCount: 0, thumbnailUrl: 'https://via.placeholder.com/300x160' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const fetchInstructors = async () => {
        try {
            const { data } = await axiosInstance.get('/api/admin/users?role=instructor&limit=100');
            setInstructors(data.users || []);
        } catch (err) {
            setInstructors([{ _id: '101', name: 'Dr. HC Verma' }, { _id: '102', name: 'Alakh Pandey' }]);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await axiosInstance.post('/api/admin/courses', newCourse);
            toast.success('Course created successfully');
            setShowCreateModal(false);
            fetchCourses();
        } catch (err) {
            toast.error('Failed to create course');
        }
    };

    const togglePublish = async (courseId, currentStatus) => {
        try {
            const endpoint = currentStatus ? `/api/admin/courses/${courseId}/unpublish` : `/api/admin/courses/${courseId}/publish`;
            await axiosInstance.patch(endpoint);
            toast.success(`Course ${currentStatus ? 'unpublished' : 'published'}`);
            fetchCourses();
        } catch (err) {
            toast.error('Action failed');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Manage Courses</h2>
                <button onClick={() => setShowCreateModal(true)} className="btn-gradient px-4 py-2 flex items-center gap-2">
                    <Plus size={18} /> Create Course
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {loading ? (
                    <div className="col-span-full text-center py-10 text-textMuted">Loading courses...</div>
                ) : courses.map(course => (
                    <div key={course._id} className="glass-card overflow-hidden group">
                        <div className="h-40 bg-surfaceAlt relative relative overflow-hidden">
                            {course.thumbnailUrl ? (
                                <img src={course.thumbnailUrl} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-surfaceAlt text-textMuted"><BookOpen size={40} /></div>
                            )}
                            <div className="absolute top-2 right-2 flex gap-2">
                                <span className={`px-2 py-1 text-xs font-semibold rounded-md backdrop-blur-md ${course.isPublished ? 'bg-success/80 text-white' : 'bg-warning/80 text-white'}`}>
                                    {course.isPublished ? 'Published' : 'Draft'}
                                </span>
                                <span className="px-2 py-1 text-xs font-semibold rounded-md backdrop-blur-md bg-black/50 text-white">
                                    {course.category}
                                </span>
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="text-secondary text-xs font-semibold mb-1 uppercase tracking-wider">{course.subject}</div>
                            <h3 className="font-bold text-lg mb-2 line-clamp-1" title={course.title}>{course.title}</h3>
                            <div className="flex items-center text-sm text-textMuted mb-4">
                                <Users size={14} className="mr-1" /> {course.enrolledCount} enrolled
                                <span className="mx-2">•</span>
                                <span>By {course.instructorName || 'Unknown'}</span>
                            </div>
                            <div className="flex gap-2 border-t border-white/10 pt-4 mt-2">
                                <button className="flex-1 bg-surfaceAlt hover:bg-white/10 py-2 rounded transition text-sm flex items-center justify-center gap-1">
                                    <Edit size={14} /> Edit
                                </button>
                                <button
                                    onClick={() => togglePublish(course._id, course.isPublished)}
                                    className={`flex-1 py-2 rounded transition text-sm flex items-center justify-center gap-1 ${course.isPublished ? 'bg-warning/20 text-warning hover:bg-warning/30' : 'bg-success/20 text-success hover:bg-success/30'}`}
                                >
                                    <Globe size={14} /> {course.isPublished ? 'Unpublish' : 'Publish'}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {showCreateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
                    <div className="glass-card w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold">Create New Course</h3>
                            <button onClick={() => setShowCreateModal(false)} className="text-textMuted hover:text-white transition">✕</button>
                        </div>
                        <form onSubmit={handleCreate} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Course Title</label>
                                <input type="text" required value={newCourse.title} onChange={e => setNewCourse({ ...newCourse, title: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea rows="3" required value={newCourse.description} onChange={e => setNewCourse({ ...newCourse, description: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2"></textarea>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Category</label>
                                    <select value={newCourse.category} onChange={e => setNewCourse({ ...newCourse, category: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2">
                                        <option value="NEET">NEET</option>
                                        <option value="JEE_MAINS">JEE Mains</option>
                                        <option value="JEE_ADVANCED">JEE Advanced</option>
                                        <option value="FOUNDATION">Foundation</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Subject</label>
                                    <input type="text" required value={newCourse.subject} onChange={e => setNewCourse({ ...newCourse, subject: e.target.value })} placeholder="e.g. Physics" className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2" />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Thumbnail URL</label>
                                    <input type="url" value={newCourse.thumbnailUrl} onChange={e => setNewCourse({ ...newCourse, thumbnailUrl: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Instructor</label>
                                    <select required value={newCourse.instructor} onChange={e => setNewCourse({ ...newCourse, instructor: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2">
                                        <option value="">Select Instructor...</option>
                                        {instructors.map(inst => (
                                            <option key={inst._id} value={inst._id}>{inst.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-white/10">
                                <button type="button" onClick={() => setShowCreateModal(false)} className="px-4 py-2 hover:bg-white/5 rounded-lg transition">Cancel</button>
                                <button type="submit" className="btn-gradient px-6 py-2 rounded-lg">Create Course</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminCourses;
