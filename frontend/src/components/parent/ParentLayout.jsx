import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/authSlice';
import { LogOut, User } from 'lucide-react';

const ParentLayout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector(state => state.auth);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-background text-textPrimary flex flex-col">
            {/* Top Header */}
            <header className="h-16 border-b border-white/10 bg-surface flex items-center justify-between px-6 sticky top-0 z-40">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                        A
                    </div>
                    <span className="font-bold text-lg tracking-wider">AIMR<span className="text-primary text-xs ml-1 uppercase border border-primary/30 px-1 rounded">Parent Portal</span></span>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <User size={18} className="text-textMuted" />
                        <span className="text-sm font-medium">{user?.name || 'Parent'}</span>
                    </div>
                    <button onClick={handleLogout} className="p-2 text-textMuted hover:text-danger hover:bg-danger/10 rounded-lg transition" title="Logout">
                        <LogOut size={18} />
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 p-6 md:p-8 max-w-5xl mx-auto w-full">
                <Outlet />
            </main>
        </div>
    );
};

export default ParentLayout;
