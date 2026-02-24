import React from 'react';
import { Outlet, Link } from 'react-router-dom';

const InstructorLayout = () => {
    return (
        <div className="flex h-screen bg-background text-textPrimary">
            <aside className="w-64 bg-surfaceAlt border-r border-white/10 flex flex-col">
                <div className="p-6 font-bold text-xl text-secondary">Instructor Panel</div>
                <nav className="flex-1 px-4 space-y-2">
                    <Link to="/instructor/dashboard" className="block p-3 rounded hover:bg-white/5">Dashboard</Link>
                    <Link to="/instructor/courses" className="block p-3 rounded hover:bg-white/5">My Courses</Link>
                    <Link to="/instructor/questions" className="block p-3 rounded hover:bg-white/5">Questions</Link>
                    <Link to="/instructor/doubts" className="block p-3 rounded hover:bg-white/5">Doubts</Link>
                </nav>
            </aside>
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                <header className="h-16 bg-surfaceAlt border-b border-white/10 flex items-center px-6 justify-end">
                    <div className="flex items-center gap-4">
                        <span>Instructor Name</span>
                        <div className="w-8 h-8 rounded-full bg-secondary"></div>
                    </div>
                </header>
                <div className="flex-1 overflow-auto p-6">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default InstructorLayout;
