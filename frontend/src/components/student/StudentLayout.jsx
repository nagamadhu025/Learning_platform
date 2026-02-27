import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import AiChatWidget from './AiChatWidget';

const StudentLayout = () => {
    return (
        <div className="min-h-screen bg-background text-textPrimary flex flex-col">
            <header className="h-16 bg-surfaceAlt border-b border-white/10 flex items-center justify-between px-6 sticky top-0 z-50">
                <div className="flex items-center gap-8">
                    <div className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                        NEET/JEE Prep
                    </div>
                    <nav className="hidden md:flex gap-6">
                        <Link to="/student/dashboard" className="hover:text-primary transition-colors">Dashboard</Link>
                        <Link to="/student/courses" className="hover:text-primary transition-colors">Courses</Link>
                        <Link to="/student/tests" className="hover:text-primary transition-colors">Tests</Link>
                        <Link to="/student/doubts" className="hover:text-primary transition-colors">Doubts</Link>
                        <Link to="/student/flashcards" className="hover:text-primary transition-colors">Flashcards</Link>
                        <Link to="/student/studyplan" className="hover:text-primary transition-colors">Study Plan</Link>
                        <Link to="/student/leaderboard" className="hover:text-primary transition-colors">Leaderboard</Link>
                        <Link to="/student/group-chat" className="hover:text-primary transition-colors">Group Chat</Link>
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-warning font-bold">
                        🔥 <span>3</span>
                    </div>
                    <div className="bg-white/10 px-3 py-1 rounded-full text-sm font-medium border border-white/20">
                        XP: 1200
                    </div>
                    <Link to="/student/profile" title="View Profile">
                        <div className="w-8 h-8 rounded-full bg-primary/80 ml-2 flex items-center justify-center text-white text-xs font-bold hover:ring-2 hover:ring-white transition-all cursor-pointer">
                            P
                        </div>
                    </Link>
                </div>
            </header>
            <main className="flex-1 container mx-auto px-4 py-8 relative">
                <Outlet />
            </main>
            <AiChatWidget />
        </div>
    );
};

export default StudentLayout;
