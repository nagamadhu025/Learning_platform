import React from 'react';
import { Outlet, Link } from 'react-router-dom';

const AdminLayout = () => {
    return (
        <div className="flex h-screen bg-background text-textPrimary">
            <aside className="w-64 bg-surfaceAlt border-r border-white/10 flex flex-col">
                <div className="p-6 font-bold text-xl text-primary">Admin Panel</div>
                <nav className="flex-1 px-4 space-y-2">
                    <Link to="/admin/dashboard" className="block p-3 rounded hover:bg-white/5">Dashboard</Link>
                    <Link to="/admin/users" className="block p-3 rounded hover:bg-white/5">Users</Link>
                    <Link to="/admin/courses" className="block p-3 rounded hover:bg-white/5">Courses</Link>
                    <Link to="/admin/questions" className="block p-3 rounded hover:bg-white/5">Questions</Link>
                    <Link to="/admin/tests" className="block p-3 rounded hover:bg-white/5">Tests</Link>
                    <Link to="/admin/stats" className="block p-3 rounded hover:bg-white/5">Stats</Link>
                </nav>
            </aside>
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                <header className="h-16 bg-surfaceAlt border-b border-white/10 flex items-center px-6 justify-between">
                    <div className="font-semibold">Dashboard</div>
                    <div className="flex items-center gap-4">
                        <span>Admin User</span>
                        <div className="w-8 h-8 rounded-full bg-primary"></div>
                    </div>
                </header>
                <div className="flex-1 overflow-auto p-6">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
