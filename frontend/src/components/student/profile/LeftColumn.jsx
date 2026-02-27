import React, { useState } from 'react';
import { Flame, Zap, BarChart2, Edit3, Award, Clock, Target, CalendarDays, CheckCircle2 } from 'lucide-react';
import EditProfileDrawer from './EditProfileDrawer';
import SkillsRadar from './SkillsRadar';
import { format } from 'date-fns';

const formatTime = (mins) => {
    if (!mins) return '0h 0m';
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h}h ${m}m`;
};

const getLevelStyles = (levelName) => {
    switch (levelName) {
        case 'Bronze': return { color: 'text-gray-400', border: 'border-gray-500', bg: 'bg-gray-500/10', glow: 'shadow-[0_0_15px_rgba(156,163,175,0.3)]' };
        case 'Silver': return { color: 'text-slate-300', border: 'border-slate-300', bg: 'bg-slate-400/10', glow: 'shadow-[0_0_15px_rgba(203,213,225,0.4)]' };
        case 'Gold': return { color: 'text-yellow-400', border: 'border-yellow-400', bg: 'bg-yellow-500/10', glow: 'shadow-[0_0_15px_rgba(250,204,21,0.4)]' };
        case 'Platinum': return { color: 'text-cyan-400', border: 'border-cyan-400', bg: 'bg-cyan-500/10', glow: 'shadow-[0_0_15px_rgba(34,211,238,0.4)]' };
        case 'Diamond': return { color: 'text-blue-400', border: 'border-blue-400', bg: 'bg-blue-500/10', glow: 'shadow-[0_0_20px_rgba(96,165,250,0.6)] animate-pulse' };
        default: return { color: 'text-gray-400', border: 'border-gray-500', bg: 'bg-gray-500/10', glow: '' };
    }
};

const LeftColumn = ({ profileData, isOwnProfile, onProfileUpdate }) => {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    if (!profileData) return null;

    const { basic, level, streak, tests } = profileData;
    const levelStyles = getLevelStyles(level.currentLevel);

    return (
        <div className="flex flex-col gap-6">
            {/* Identity Card */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl relative overflow-hidden flex flex-col items-center p-8 text-center">
                {isOwnProfile && (
                    <button
                        onClick={() => setIsDrawerOpen(true)}
                        className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all"
                        title="Edit Profile"
                    >
                        <Edit3 size={18} />
                    </button>
                )}

                {/* Avatar */}
                <div className={`relative w-28 h-28 rounded-full flex items-center justify-center mb-4 border-2 ${levelStyles.border} ${levelStyles.glow}`}>
                    {basic.avatar ? (
                        <img src={basic.avatar} alt={basic.name} className="w-full h-full object-cover rounded-full" />
                    ) : (
                        <span className={`text-4xl font-bold ${levelStyles.color}`}>{basic.name?.charAt(0).toUpperCase()}</span>
                    )}
                </div>

                {/* Name & Verification */}
                <h1 className="text-2xl font-bold text-white flex items-center justify-center gap-2 mb-2">
                    {basic.name}
                    {basic.isVerified && <CheckCircle2 size={20} className="text-blue-500" />}
                </h1>

                {/* Tags */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${levelStyles.border} ${levelStyles.color} ${levelStyles.bg} ${level.currentLevel === 'Diamond' ? 'animate-pulse' : ''}`}>
                        {level.currentLevel}
                    </span>
                    {basic.targetExam && basic.targetExam !== 'None' && (
                        <span className="px-3 py-1 rounded-full text-xs font-medium border border-indigo-500/50 text-indigo-300 bg-indigo-500/10">
                            {basic.targetExam}
                        </span>
                    )}
                    {basic.class && (
                        <span className="px-3 py-1 rounded-full text-xs font-medium border border-purple-500/50 text-purple-300 bg-purple-500/10">
                            {basic.class}
                        </span>
                    )}
                </div>

                <p className="text-sm text-gray-400 mb-6">
                    Member since {format(new Date(basic.joinedDate), 'MMMM yyyy')}
                </p>

                {/* Quick Stats Grid */}
                <div className="grid grid-cols-3 gap-3 w-full mb-6">
                    <div className="bg-white/5 rounded-xl p-3 flex flex-col items-center justify-center border border-white/5">
                        <Flame size={20} className="text-orange-500 mb-1" />
                        <span className="text-lg font-bold text-white leading-none mb-1">{streak.current}</span>
                        <span className="text-[10px] text-gray-400 uppercase tracking-wider">Day Streak</span>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3 flex flex-col items-center justify-center border border-white/5">
                        <Zap size={20} className="text-yellow-400 mb-1" />
                        <span className="text-lg font-bold text-white leading-none mb-1">{level.xp}</span>
                        <span className="text-[10px] text-gray-400 uppercase tracking-wider">Total XP</span>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3 flex flex-col items-center justify-center border border-white/5">
                        <BarChart2 size={20} className="text-emerald-400 mb-1" />
                        <span className="text-lg font-bold text-white leading-none mb-1">{tests.totalTests}</span>
                        <span className="text-[10px] text-gray-400 uppercase tracking-wider">Tests Taken</span>
                    </div>
                </div>

                {/* XP Progress Bar */}
                <div className="w-full">
                    <div className="flex justify-between text-xs mb-2">
                        <span className={levelStyles.color}>{level.currentLevel}</span>
                        <span className="text-gray-400">{level.xp} / {level.nextThreshold} XP</span>
                    </div>
                    <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-1000 ease-out"
                            style={{ width: `${level.progress}%` }}
                        ></div>
                    </div>
                </div>
            </div>

            {/* Badges Section */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                    <Award size={20} className="text-yellow-400" />
                    <h3 className="text-lg font-bold text-white">Badges</h3>
                </div>
                {basic.badges?.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {basic.badges.map((badge, idx) => (
                            <div key={idx} className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 flex items-center gap-2 text-sm text-gray-200 cursor-help" title={`Earned ${badge}`}>
                                <span className="text-yellow-400">★</span> {badge}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-6 text-gray-500 text-sm border border-dashed border-gray-700 rounded-xl">
                        No badges earned yet. Keep learning!
                    </div>
                )}
            </div>

            {/* Skills Radar */}
            <SkillsRadar testStats={tests} streakStats={streak} />

            {/* Social Style List Stats */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col gap-4">
                <h3 className="text-lg font-bold text-white mb-2">Overall Performance</h3>

                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                    <div className="flex items-center gap-2 text-gray-400"><Target size={16} /> Total Questions</div>
                    <span className="text-white font-semibold">{tests.totalQuestions.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                    <div className="flex items-center gap-2 text-gray-400"><CheckCircle2 size={16} className="text-emerald-500" /> Overall Accuracy</div>
                    <span className="text-white font-semibold">{tests.overallAccuracy}%</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                    <div className="flex items-center gap-2 text-gray-400"><Award size={16} className="text-yellow-400" /> Best Score</div>
                    <span className="text-white font-semibold">{tests.bestScore}%</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                    <div className="flex items-center gap-2 text-gray-400"><Clock size={16} /> Total Study Time</div>
                    <span className="text-white font-semibold">{formatTime(tests.totalTimeMinutes + profileData.courses.totalWatchTimeMinutes)}</span>
                </div>
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-gray-400"><CalendarDays size={16} /> Active Days</div>
                    <span className="text-white font-semibold">{streak.totalActiveDays}</span>
                </div>
            </div>

            <EditProfileDrawer
                isOpen={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
                profileData={basic}
                onSuccess={() => {
                    setIsDrawerOpen(false);
                    if (onProfileUpdate) onProfileUpdate();
                }}
            />
        </div>
    );
};

export default LeftColumn;
