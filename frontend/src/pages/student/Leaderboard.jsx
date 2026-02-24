import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Trophy, Medal, Star, Flame } from 'lucide-react';

const StudentLeaderboard = () => {
    const { user } = useSelector(state => state.auth);
    const [leaderboard, setLeaderboard] = useState([]);

    useEffect(() => {
        // Mock Data
        const mockData = Array.from({ length: 100 }).map((_, i) => ({
            _id: `u${i + 1}`,
            name: i === 15 ? (user?.name || 'Current User') : `Student ${i + 1}`,
            target: i % 2 === 0 ? 'NEET' : 'JEE MAINS',
            xp: 15000 - (i * 120),
            streak: Math.floor(Math.random() * 50) + 1,
            isCurrentUser: i === 15
        }));
        setLeaderboard(mockData);
    }, [user]);

    const renderRankIcon = (rank) => {
        if (rank === 1) return <Trophy className="text-yellow-400" size={24} />;
        if (rank === 2) return <Medal className="text-gray-300" size={24} />;
        if (rank === 3) return <Medal className="text-amber-600" size={24} />;
        return <span className="font-bold text-textMuted w-6 text-center">{rank}</span>;
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center mb-10">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 text-primary mb-4 shadow-[0_0_30px_rgba(99,102,241,0.3)]">
                    <Trophy size={40} />
                </div>
                <h2 className="text-3xl font-bold">Global Leaderboard</h2>
                <p className="text-textMuted mt-2">Ranked by total XP earned across all activities.</p>
            </div>

            {leaderboard.find(u => u.isCurrentUser) && (
                <div className="glass-card p-4 border border-primary bg-primary/5 flex items-center mb-8 sticky top-20 z-10 shadow-lg">
                    <div className="w-16 flex justify-center">{renderRankIcon(16)}</div>
                    <div className="flex-1 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold text-white text-lg">
                            {user?.name?.charAt(0) || 'Y'}
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-primary">You ({user?.name || 'Student'})</h3>
                            <span className="text-xs bg-surfaceAlt px-2 py-0.5 rounded text-textMuted">{user?.target || 'NEET'}</span>
                        </div>
                    </div>
                    <div className="text-right flex items-center gap-6">
                        <div className="flex flex-col items-center">
                            <span className="text-xs text-textMuted">Streak</span>
                            <span className="font-bold text-warning flex items-center gap-1"><Flame size={14} /> {leaderboard.find(u => u.isCurrentUser).streak}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-xs text-textMuted">Total XP</span>
                            <span className="font-bold text-secondary text-xl">{leaderboard.find(u => u.isCurrentUser).xp}</span>
                        </div>
                    </div>
                </div>
            )}

            <div className="glass-card overflow-hidden">
                {leaderboard.slice(0, 100).map((student, idx) => (
                    <div
                        key={student._id}
                        className={`flex items-center p-4 border-b border-white/5 transition hover:bg-white/5
              ${student.isCurrentUser ? 'bg-primary/10 border-l-4 border-l-primary' : ''}`}
                    >
                        <div className="w-16 flex justify-center">
                            {renderRankIcon(idx + 1)}
                        </div>
                        <div className="flex-1 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-surfaceAlt flex items-center justify-center font-bold text-textMuted text-lg border border-white/10">
                                {student.name.charAt(0)}
                            </div>
                            <div>
                                <h3 className="font-bold">{student.name}</h3>
                                <span className="text-xs text-textMuted">{student.target}</span>
                            </div>
                        </div>
                        <div className="text-right flex items-center gap-6">
                            <div className="min-w-[60px] text-center hidden sm:block">
                                <span className="font-bold text-warning flex items-center justify-center gap-1"><Flame size={14} /> {student.streak}</span>
                            </div>
                            <div className="min-w-[80px] text-right">
                                <span className="font-bold text-secondary">{student.xp}</span> <span className="text-xs text-textMuted">XP</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentLeaderboard;
