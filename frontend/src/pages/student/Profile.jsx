import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';
import LeftColumn from '../../components/student/profile/LeftColumn';
import ActivityHeatmap from '../../components/student/profile/ActivityHeatmap';
import PerformanceTrend from '../../components/student/profile/PerformanceTrend';
import SubjectAccuracyCard from '../../components/student/profile/SubjectAccuracyCard';
import WeakTopicsBar from '../../components/student/profile/WeakTopicsBar';
import TestHistoryTable from '../../components/student/profile/TestHistoryTable';
import CourseHistoryCard from '../../components/student/profile/CourseHistoryCard';
import ActivityFeed from '../../components/student/profile/ActivityFeed';




const Profile = () => {
    const { userId } = useParams();
    const isOwnProfile = !userId;
    const targetUserId = userId || 'me';

    const [profileData, setProfileData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('Overview');

    const fetchProfile = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await axiosInstance.get(`/api/student/profile/${targetUserId}`);
            setProfileData(res.data);
        } catch (err) {
            console.error("Failed to load profile", err);
            setError(err.response?.data?.message || 'Failed to load profile data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, [targetUserId]);

    const tabs = ['Overview', 'Tests', 'Courses', 'Doubts', 'Activity'];

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0f0f13] text-white p-4 md:p-8 flex justify-center items-center">
                <div className="flex flex-col items-center">
                    <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                    <p className="text-gray-400 animate-pulse">Loading amazing stats...</p>
                </div>
            </div>
        );
    }

    if (error || !profileData) {
        return (
            <div className="min-h-screen bg-[#0f0f13] text-white p-8 flex justify-center items-center">
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-6 rounded-xl max-w-md text-center">
                    <h2 className="text-xl font-bold mb-2">Error</h2>
                    <p>{error || 'Profile not found'}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0f0f13] text-white pt-24 pb-12 px-4 md:px-8 font-sans transition-colors duration-500">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">

                {/* Left Column - 30% on desktop */}
                <div className="w-full lg:w-[32%] flex-shrink-0 animate-fade-in-up">
                    <LeftColumn
                        profileData={profileData}
                        isOwnProfile={isOwnProfile}
                        onProfileUpdate={fetchProfile}
                    />
                </div>

                {/* Right Column - 70% on desktop */}
                <div className="w-full lg:w-[68%] flex flex-col animate-fade-in-up" style={{ animationDelay: '150ms' }}>

                    {/* Tab Bar */}
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-2 mb-6 overflow-x-auto custom-scrollbar">
                        <div className="flex gap-2 min-w-max px-2">
                            {tabs.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 relative ${activeTab === tab
                                        ? 'text-white bg-indigo-500/20'
                                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    {tab}
                                    {activeTab === tab && (
                                        <div className="absolute inset-x-0 -bottom-2 h-0.5 bg-indigo-500 rounded-t-full shadow-[0_-2px_8px_rgba(99,102,241,0.8)]" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Tab Content Area */}
                    <div className="flex-1 w-full space-y-6">

                        {/* OVERVIEW TAB */}
                        {activeTab === 'Overview' && (
                            <div className="flex flex-col gap-6 animate-fade-in">
                                <ActivityHeatmap heatmapData={profileData.heatmap} />

                                <div className="flex justify-between items-center bg-white/5 border border-white/10 rounded-2xl p-4 px-6">
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-white">{profileData.streak.totalActiveDays}</div>
                                        <div className="text-xs text-gray-500 uppercase tracking-wider">Total Active Days</div>
                                    </div>
                                    <div className="w-px h-10 bg-white/10"></div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-orange-400">{profileData.streak.longest}</div>
                                        <div className="text-xs text-gray-500 uppercase tracking-wider">Longest Streak</div>
                                    </div>
                                </div>

                                <PerformanceTrend data={profileData.tests.performanceTrend} />

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {profileData.tests.subjectAccuracy?.map((subj, idx) => (
                                        <SubjectAccuracyCard key={idx} subjectData={subj} />
                                    ))}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Difficulty Breakdown inside Overview */}
                                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col gap-4">
                                        <h3 className="text-white font-bold mb-2">Difficulty Breakdown</h3>
                                        {['Easy', 'Medium', 'Hard'].map((diff) => {
                                            const st = profileData.tests.difficultyBreakdown[diff];
                                            let colors = diff === 'Easy' ? 'bg-emerald-500' : diff === 'Medium' ? 'bg-yellow-500' : 'bg-red-500';
                                            let textColors = diff === 'Easy' ? 'text-emerald-400' : diff === 'Medium' ? 'text-yellow-400' : 'text-red-400';
                                            return (
                                                <div key={diff} className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                                                    <div>
                                                        <div className={`text-sm font-bold ${textColors}`}>{diff}</div>
                                                        <div className="text-xs text-gray-500">{st.correct}/{st.attempted} correct</div>
                                                    </div>
                                                    <div className="text-lg font-bold text-white">{st.accuracy}%</div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <WeakTopicsBar topics={profileData.tests.weakTopics} />
                                </div>
                            </div>
                        )}

                        {/* TESTS TAB */}
                        {activeTab === 'Tests' && (
                            <div className="animate-fade-in flex flex-col gap-6">
                                {/* Summary Cards */}
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center transition-transform hover:-translate-y-1">
                                        <div className="text-3xl font-bold text-indigo-400 mb-1 animate-pulse">{profileData.tests.totalTests}</div>
                                        <div className="text-xs text-gray-500 uppercase tracking-wider">Total Tests</div>
                                    </div>
                                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center transition-transform hover:-translate-y-1">
                                        <div className="text-3xl font-bold text-emerald-400 mb-1">{profileData.tests.averageScore}%</div>
                                        <div className="text-xs text-gray-500 uppercase tracking-wider">Average Score</div>
                                    </div>
                                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center transition-transform hover:-translate-y-1">
                                        <div className="text-3xl font-bold text-yellow-400 mb-1">{profileData.tests.bestScore}%</div>
                                        <div className="text-xs text-gray-500 uppercase tracking-wider">Best Score</div>
                                    </div>
                                </div>
                                <TestHistoryTable userId={targetUserId} />
                            </div>
                        )}

                        {/* COURSES TAB */}
                        {activeTab === 'Courses' && (
                            <div className="animate-fade-in flex flex-col gap-6">
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center transition-transform hover:-translate-y-1">
                                        <div className="text-3xl font-bold text-blue-400 mb-1">{profileData.courses.totalEnrolled}</div>
                                        <div className="text-xs text-gray-500 uppercase tracking-wider">Courses Enrolled</div>
                                    </div>
                                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center transition-transform hover:-translate-y-1">
                                        <div className="text-3xl font-bold text-purple-400 mb-1">{profileData.courses.totalLessonsCompleted}</div>
                                        <div className="text-xs text-gray-500 uppercase tracking-wider">Lessons Completed</div>
                                    </div>
                                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center transition-transform hover:-translate-y-1">
                                        <div className="text-3xl font-bold text-pink-400 mb-1">{Math.floor(profileData.courses.totalWatchTimeMinutes / 60)}h</div>
                                        <div className="text-xs text-gray-500 uppercase tracking-wider">Watch Time</div>
                                    </div>
                                </div>
                                <CourseHistoryCard userId={targetUserId} />
                            </div>
                        )}

                        {/* DOUBTS TAB */}
                        {activeTab === 'Doubts' && (
                            <div className="animate-fade-in flex flex-col gap-6">
                                <div className="grid grid-cols-3 gap-4 mb-2">
                                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
                                        <div className="text-3xl font-bold text-white mb-1">{profileData.doubts.totalAsked}</div>
                                        <div className="text-xs text-gray-500 uppercase tracking-wider">Doubts Asked</div>
                                    </div>
                                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
                                        <div className="text-3xl font-bold text-emerald-400 mb-1">{profileData.doubts.resolvedByAI}</div>
                                        <div className="text-xs text-gray-500 uppercase tracking-wider">AI Resolved</div>
                                    </div>
                                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
                                        <div className="text-3xl font-bold text-indigo-400 mb-1">{profileData.doubts.answeredByInstructor}</div>
                                        <div className="text-xs text-gray-500 uppercase tracking-wider">Instructor Replies</div>
                                    </div>
                                </div>

                                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center text-gray-500">
                                    <span className="block mb-2 text-2xl">🤔</span>
                                    Detailed doubts history will appear here soon. Keep asking questions!
                                </div>
                            </div>
                        )}

                        {/* ACTIVITY TAB */}
                        {activeTab === 'Activity' && (
                            <div className="animate-fade-in">
                                <ActivityFeed activities={profileData.activityFeed} />
                            </div>
                        )}

                    </div>
                </div>
            </div>

            <style jsx global>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in { animation: fade-in 0.4s ease-out forwards; }
                .animate-fade-in-up { opacity: 0; animation: fade-in-up 0.6s ease-out forwards; }
                .animate-slide-in-right { animation: slide-in-right 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
                @keyframes slide-in-right {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
                .custom-scrollbar::-webkit-scrollbar { height: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); border-radius: 4px; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
            `}</style>
        </div>
    );
};

export default Profile;
