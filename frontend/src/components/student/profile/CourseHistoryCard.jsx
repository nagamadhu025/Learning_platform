import React, { useState, useEffect } from 'react';
import axiosInstance from '../../../api/axiosInstance';
import { PlayCircle, Clock, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import CircularProgress from './CircularProgress';
import { format } from 'date-fns';

const CourseHistoryCard = ({ userId }) => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCourses = async () => {
            setLoading(true);
            try {
                const res = await axiosInstance.get(`/api/student/profile/${userId}/courses`);
                setCourses(res.data);
            } catch (err) {
                console.error("Failed to fetch course history", err);
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, [userId]);

    if (loading) {
        return <div className="text-center text-gray-400 p-8">Loading enrolled courses...</div>;
    }

    if (courses.length === 0) {
        return (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center text-gray-500">
                You haven't enrolled in any courses yet.
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((course) => (
                <div key={course.id} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all group flex flex-col">
                    <div className="h-40 w-full overflow-hidden relative">
                        {course.thumbnail ? (
                            <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-indigo-900 to-purple-900 group-hover:scale-105 transition-transform duration-500"></div>
                        )}
                        <div className="absolute top-3 left-3 flex gap-2">
                            <span className="px-2 py-1 bg-black/60 backdrop-blur-md rounded text-[10px] uppercase font-bold text-white border border-white/10">{course.subject}</span>
                        </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                        <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">{course.title}</h3>
                        <p className="text-sm text-gray-400 mb-4">By {course.instructorName}</p>

                        <div className="flex items-center justify-between mt-auto mb-5">
                            <div className="flex items-center gap-3">
                                <CircularProgress value={course.completionPercentage} size={46} strokeWidth={4} color="text-emerald-500" />
                                <div className="flex flex-col">
                                    <span className="text-xs text-gray-500 uppercase tracking-wider">Progress</span>
                                    <span className="text-sm font-semibold text-gray-300">{course.completedLessons} / {course.totalLessons} Lessons</span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => navigate(`/student/courses/${course.id}`)}
                            className="w-full py-2.5 bg-white/5 hover:bg-indigo-600 border border-white/10 hover:border-indigo-500 rounded-xl text-sm font-medium text-white transition-all flex items-center justify-center gap-2"
                        >
                            <PlayCircle size={18} /> Continue Learning
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default CourseHistoryCard;
