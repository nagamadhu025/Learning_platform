import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactPlayer from 'react-player';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';
import { PlayCircle, FileText, CheckCircle, ChevronDown, ChevronRight, BookmarkPlus, ArrowLeft, MessageSquare } from 'lucide-react';
import FullChatPanel from '../../components/student/chat/FullChatPanel';

const StudentCourseDetail = () => {
    const { id } = useParams();
    const [course, setCourse] = useState(null);
    const [activeLesson, setActiveLesson] = useState(null);
    const [expandedChapters, setExpandedChapters] = useState({});
    const [bookmarks, setBookmarks] = useState([]);
    const [bookmarkText, setBookmarkText] = useState('');
    const [sidebarTab, setSidebarTab] = useState('syllabus'); // syllabus, bookmarks, chat
    const playerRef = useRef(null);

    useEffect(() => {
        // Mock course detail data
        const mockCourse = {
            _id: id,
            title: 'NEET Physics Crash Course',
            instructorName: 'Dr. HC Verma',
            description: 'Master physics for NEET with this comprehensive crash course covering all 11th and 12th topics.',
            isEnrolled: true,
            chapters: [
                {
                    _id: 'c1', title: 'Kinematics 1D', order: 1,
                    lessons: [
                        { _id: 'l1', title: 'Distance & Displacement', type: 'VIDEO', duration: '45:00', videoUrl: 'https://vimeo.com/144931818', isCompleted: true },
                        { _id: 'l2', title: 'Speed & Velocity', type: 'VIDEO', duration: '50:00', videoUrl: 'https://vimeo.com/90509568', isCompleted: false },
                        { _id: 'l3', title: 'Kinematics Formulas Sheet', type: 'NOTES', duration: '5 pages', isCompleted: false }
                    ]
                },
                {
                    _id: 'c2', title: 'Kinematics 2D', order: 2,
                    lessons: [
                        { _id: 'l4', title: 'Projectile Motion', type: 'VIDEO', duration: '55:00', videoUrl: 'https://vimeo.com/144931818', isCompleted: false },
                    ]
                }
            ]
        };

        setCourse(mockCourse);
        // Auto-expand first chapter
        if (mockCourse.chapters.length > 0) {
            setExpandedChapters({ [mockCourse.chapters[0]._id]: true });
            setActiveLesson(mockCourse.chapters[0].lessons[0]);
        }
    }, [id]);

    const toggleChapter = (chapterId) => {
        setExpandedChapters(prev => ({ ...prev, [chapterId]: !prev[chapterId] }));
    };

    const handleAddBookmark = () => {
        if (!playerRef.current || !bookmarkText) return;
        const time = playerRef.current.getCurrentTime();
        setBookmarks([...bookmarks, { time, text: bookmarkText, lessonId: activeLesson._id }]);
        setBookmarkText('');
        toast.success('Bookmark saved');
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    const seekTo = (time) => {
        if (playerRef.current) playerRef.current.seekTo(time);
    };

    if (!course) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)]">
            {/* Main Content Area */}
            <div className="flex-1 overflow-y-auto space-y-6 lg:pr-4">
                <Link to="/student/courses" className="text-secondary hover:text-white flex items-center gap-2 mb-4">
                    <ArrowLeft size={16} /> Back to Courses
                </Link>
                <div className="mb-4">
                    <h2 className="text-2xl font-bold">{activeLesson?.title || course.title}</h2>
                    <p className="text-textMuted mt-1">{course.title} • {course.instructorName}</p>
                </div>

                {activeLesson?.type === 'VIDEO' ? (
                    <div className="space-y-4">
                        <div className="w-full aspect-video bg-black rounded-lg overflow-hidden border border-white/10 relative">
                            <ReactPlayer
                                ref={playerRef}
                                url={activeLesson.videoUrl}
                                width="100%"
                                height="100%"
                                controls
                            />
                        </div>

                        <div className="flex flex-col md:flex-row justify-between gap-4 p-4 glass-card">
                            <div className="flex-1 flex gap-2">
                                <input
                                    type="text"
                                    value={bookmarkText}
                                    onChange={(e) => setBookmarkText(e.target.value)}
                                    placeholder="Add a note for this timestamp..."
                                    className="flex-1 bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2 text-sm focus:border-primary outline-none"
                                />
                                <button onClick={handleAddBookmark} className="btn-gradient px-4 py-2 rounded-lg text-sm flex items-center gap-2">
                                    <BookmarkPlus size={16} /> Save
                                </button>
                            </div>
                            <button className="bg-success/20 hover:bg-success/30 text-success border border-success/30 px-6 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition">
                                <CheckCircle size={16} /> Mark as Complete (+50 XP)
                            </button>
                        </div>

                        <div className="glass-card p-6">
                            <h3 className="font-bold text-lg mb-4 text-secondary">Lesson Notes</h3>
                            <div className="text-textPrimary/80 leading-relaxed text-sm">
                                No extra notes provided by the instructor for this video.
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="glass-card p-12 text-center rounded-lg border-2 border-dashed border-white/20">
                        <FileText size={48} className="mx-auto text-primary mb-4" />
                        <h3 className="text-xl font-bold mb-2">Reading Material</h3>
                        <p className="text-textMuted mb-6">Review the notes/formula sheet.</p>
                        <button className="btn-gradient px-8 py-3 rounded-lg mx-auto flex items-center gap-2">
                            <CheckCircle size={18} /> Complete Document (+20 XP)
                        </button>
                    </div>
                )}
            </div>

            {/* Sidebar Area */}
            <div className="w-full lg:w-[35%] flex flex-col h-full bg-[#1a1a2e] border border-white/10 rounded-lg overflow-hidden shrink-0">

                {/* Tabs */}
                <div className="flex border-b border-white/10 shrink-0">
                    <button
                        className={`flex-1 py-3 text-sm font-semibold transition ${sidebarTab === 'syllabus' ? 'bg-primary/20 text-primary border-b-2 border-primary' : 'text-slate-400 hover:text-white'}`}
                        onClick={() => setSidebarTab('syllabus')}
                    >
                        Syllabus
                    </button>
                    <button
                        className={`flex-1 py-3 text-sm font-semibold transition flex items-center justify-center gap-2 ${sidebarTab === 'chat' ? 'bg-primary/20 text-primary border-b-2 border-primary' : 'text-slate-400 hover:text-white'}`}
                        onClick={() => setSidebarTab('chat')}
                    >
                        <MessageSquare size={16} /> Chat
                    </button>
                    <button
                        className={`flex-1 py-3 text-sm font-semibold transition flex items-center justify-center gap-2 ${sidebarTab === 'bookmarks' ? 'bg-primary/20 text-primary border-b-2 border-primary' : 'text-slate-400 hover:text-white'}`}
                        onClick={() => setSidebarTab('bookmarks')}
                    >
                        <BookmarkPlus size={16} /> Notes
                    </button>
                </div>

                {/* Tab Content */}
                <div className="flex-1 overflow-hidden flex flex-col relative w-full h-full">
                    {/* Course Syllabus */}
                    {sidebarTab === 'syllabus' && (
                        <div className="flex-1 overflow-y-auto w-full p-4 space-y-4">
                            {course.chapters.map(chapter => (
                                <div key={chapter._id} className="border border-white/5 rounded-lg overflow-hidden">
                                    <div
                                        className="bg-surfaceAlt p-3 flex justify-between items-center cursor-pointer hover:bg-white/5 transition"
                                        onClick={() => toggleChapter(chapter._id)}
                                    >
                                        <div className="font-semibold text-sm">Ch {chapter.order}: {chapter.title}</div>
                                        {expandedChapters[chapter._id] ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                                    </div>
                                    {expandedChapters[chapter._id] && (
                                        <div className="divide-y divide-white/5 bg-black/20">
                                            {chapter.lessons.map((lesson, idx) => (
                                                <div
                                                    key={lesson._id}
                                                    onClick={() => setActiveLesson(lesson)}
                                                    className={`p-3 text-sm cursor-pointer hover:bg-primary/10 transition flex items-start gap-3 
                            ${activeLesson?._id === lesson._id ? 'bg-primary/20 border-l-2 border-primary' : ''}`}
                                                >
                                                    <div className="mt-0.5">
                                                        {lesson.isCompleted ? (
                                                            <CheckCircle size={16} className="text-success" />
                                                        ) : lesson.type === 'VIDEO' ? (
                                                            <PlayCircle size={16} className={activeLesson?._id === lesson._id ? 'text-primary' : 'text-textMuted'} />
                                                        ) : (
                                                            <FileText size={16} className={activeLesson?._id === lesson._id ? 'text-primary' : 'text-textMuted'} />
                                                        )}
                                                    </div>
                                                    <div>
                                                        <div className={`line-clamp-2 leading-snug ${activeLesson?._id === lesson._id ? 'text-primary font-medium' : ''}`}>
                                                            {idx + 1}. {lesson.title}
                                                        </div>
                                                        <div className="text-xs text-textMuted mt-1">{lesson.duration}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Chat Panel */}
                    {sidebarTab === 'chat' && (
                        <FullChatPanel courseId={course._id} />
                    )}

                    {/* Bookmarks */}
                    {sidebarTab === 'bookmarks' && (
                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {bookmarks.filter(b => b.lessonId === activeLesson?._id).length === 0 && (
                                <div className="text-center text-slate-500 italic mt-6">No bookmarks for this lesson.</div>
                            )}
                            {bookmarks.filter(b => b.lessonId === activeLesson?._id).map((b, i) => (
                                <div key={i} className="text-sm border-l-2 border-secondary pl-3">
                                    <div
                                        className="font-mono text-secondary hover:underline cursor-pointer inline-block mb-1"
                                        onClick={() => seekTo(b.time)}
                                    >
                                        [{formatTime(b.time)}]
                                    </div>
                                    <div className="text-textPrimary/90">{b.text}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StudentCourseDetail;
