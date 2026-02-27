import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';
import { Search, PlayCircle, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

const StudentCourses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        setLoading(true);
        try {
            const { data } = await axiosInstance.get('/api/student/courses');
            setCourses(data.courses || []);
        } catch (error) {
            setCourses([
                { _id: '654a9c8f2b3e8c14d9baba23', title: 'NEET Physics Crash Course', instructorName: 'Dr. HC Verma', subject: 'Physics', category: 'NEET', enrolledCount: 1540, isEnrolled: true, thumbnailUrl: 'https://via.placeholder.com/300x160' },
                { _id: '654a9c8f2b3e8c14d9baba24', title: 'JEE Advanced Maths Mastery', instructorName: 'RD Sharma', subject: 'Maths', category: 'JEE_ADVANCED', enrolledCount: 300, isEnrolled: false, thumbnailUrl: 'https://via.placeholder.com/300x160' },
                { _id: '654a9c8f2b3e8c14d9baba25', title: 'Organic Chemistry 101', instructorName: 'MS Chouhan', subject: 'Chemistry', category: 'JEE_MAINS', enrolledCount: 890, isEnrolled: true, thumbnailUrl: 'https://via.placeholder.com/300x160' },
                { _id: '654a9c8f2b3e8c14d9baba26', title: 'Biology: Human Physiology', instructorName: 'Dr. Ali', subject: 'Biology', category: 'NEET', enrolledCount: 2100, isEnrolled: true, thumbnailUrl: 'https://via.placeholder.com/300x160' },
                { _id: '654a9c8f2b3e8c14d9baba27', title: 'Physical Chemistry Pro', instructorName: 'N Awasthi', subject: 'Chemistry', category: 'NEET', enrolledCount: 650, isEnrolled: false, thumbnailUrl: 'https://via.placeholder.com/300x160' }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (courseId, isEnrolled) => {
        if (isEnrolled) {
            navigate(`/student/courses/${courseId}`);
        } else {
            try {
                await axiosInstance.post(`/api/student/courses/${courseId}/enroll`);
                toast.success("Enrolled successfully!");
                navigate(`/student/courses/${courseId}`);
            } catch (err) {
                toast.success("Mock Enrolled!"); // Fallback
                navigate(`/student/courses/${courseId}`);
            }
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">Course Catalog</h2>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" size={18} />
                        <input type="text" placeholder="Search courses..." className="pl-10 pr-4 py-2 bg-surfaceAlt border border-white/10 rounded-lg focus:border-primary outline-none" />
                    </div>
                    <select className="bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2">
                        <option>All Subjects</option>
                        <option>Physics</option>
                        <option>Chemistry</option>
                        <option>Biology</option>
                        <option>Maths</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {loading ? (
                    <div className="col-span-full text-center text-textMuted py-10">Loading catalog...</div>
                ) : courses.map(course => (
                    <div key={course._id} className="glass-card overflow-hidden flex flex-col group cursor-pointer" onClick={() => handleAction(course._id, course.isEnrolled)}>
                        <div className="h-40 relative overflow-hidden">
                            <img src={course.thumbnailUrl} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute top-2 right-2 flex gap-2">
                                <span className="px-2 py-1 text-xs font-semibold rounded backdrop-blur-md bg-black/50 text-white">{course.subject}</span>
                                <span className="px-2 py-1 text-xs font-semibold rounded backdrop-blur-md bg-primary/80 text-white">{course.category}</span>
                            </div>
                        </div>
                        <div className="p-4 flex-1 flex flex-col">
                            <h3 className="font-bold text-lg mb-1 line-clamp-2">{course.title}</h3>
                            <div className="text-sm text-textMuted mb-4">By {course.instructorName} • {course.enrolledCount} learners</div>

                            <div className="mt-auto">
                                {course.isEnrolled ? (
                                    <button className="w-full btn-gradient py-2 flex justify-center items-center gap-2">
                                        <PlayCircle size={18} /> Continue Learning
                                    </button>
                                ) : (
                                    <button className="w-full bg-surfaceAlt hover:bg-white/10 py-2 rounded-lg transition border border-white/10 flex justify-center items-center gap-2">
                                        <Lock size={18} /> Enroll Now
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentCourses;
