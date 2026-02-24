import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Settings, User, Mail, Phone, Target, Lock, Activity } from 'lucide-react';
import toast from 'react-hot-toast';

const StudentProfile = () => {
    const { user } = useSelector(state => state.auth);

    const [profile, setProfile] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        target: user?.target || 'NEET',
        language: 'English'
    });

    const [passwords, setPasswords] = useState({
        current: '', new: '', confirm: ''
    });

    const handleProfileUpdate = (e) => {
        e.preventDefault();
        toast.success('Profile updated successfully');
    };

    const handlePasswordUpdate = (e) => {
        e.preventDefault();
        if (passwords.new !== passwords.confirm) return toast.error("New passwords do not match");
        toast.success('Password changed successfully');
        setPasswords({ current: '', new: '', confirm: '' });
    };

    // Generate mock heatmap data (365 days)
    const heatmapData = Array.from({ length: 365 }).map(() => Math.floor(Math.random() * 5));

    const getColor = (val) => {
        if (val === 0) return 'bg-surfaceAlt border border-white/5';
        if (val === 1) return 'bg-primary/20';
        if (val === 2) return 'bg-primary/40';
        if (val === 3) return 'bg-primary/70';
        return 'bg-primary';
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-6">
                <Settings className="text-textMuted" /> Account Settings
            </h2>

            <div className="glass-card p-6">
                <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
                    <Activity className="text-success" /> Learning Activity Map
                </h3>
                <p className="text-textMuted text-sm mb-4">Your daily platform activity (lessons, tests, practice) over the last year.</p>

                <div className="overflow-x-auto pb-4">
                    <div className="flex flex-col gap-1 w-max">
                        {/* Split 365 days into 7 rows (weeks) */}
                        {Array.from({ length: 7 }).map((_, rowIndex) => (
                            <div key={rowIndex} className="flex gap-1">
                                {heatmapData.slice(rowIndex * 52, (rowIndex + 1) * 52).map((val, colIndex) => (
                                    <div
                                        key={colIndex}
                                        className={`w-3 h-3 rounded-sm ${getColor(val)}`}
                                        title={`${val} activities`}
                                    ></div>
                                ))}
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-end items-center gap-2 mt-2 text-xs text-textMuted">
                        <span>Less</span>
                        <div className="w-3 h-3 rounded-sm bg-surfaceAlt border border-white/5"></div>
                        <div className="w-3 h-3 rounded-sm bg-primary/20"></div>
                        <div className="w-3 h-3 rounded-sm bg-primary/40"></div>
                        <div className="w-3 h-3 rounded-sm bg-primary/70"></div>
                        <div className="w-3 h-3 rounded-sm bg-primary"></div>
                        <span>More</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass-card p-6">
                    <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Personal Details</h3>
                    <form onSubmit={handleProfileUpdate} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1"><User size={14} className="inline mr-1" /> Full Name</label>
                            <input type="text" required value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1"><Mail size={14} className="inline mr-1" /> Email Address</label>
                            <input type="email" required value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2 opacity-70 cursor-not-allowed" disabled />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1"><Phone size={14} className="inline mr-1" /> Phone Number</label>
                            <input type="tel" value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1"><Target size={14} className="inline mr-1" /> Target Exam</label>
                                <select value={profile.target} onChange={e => setProfile({ ...profile, target: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2">
                                    <option value="NEET">NEET</option>
                                    <option value="JEE_MAINS">JEE Mains</option>
                                    <option value="JEE_ADVANCED">JEE Advanced</option>
                                    <option value="FOUNDATION">Foundation</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Language</label>
                                <select value={profile.language} onChange={e => setProfile({ ...profile, language: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2">
                                    <option value="English">English</option>
                                    <option value="Hindi">Hindi</option>
                                </select>
                            </div>
                        </div>
                        <button type="submit" className="w-full btn-gradient py-2 rounded-lg font-bold mt-4">Save Profile</button>
                    </form>
                </div>

                <div className="glass-card p-6 h-max">
                    <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Change Password</h3>
                    <form onSubmit={handlePasswordUpdate} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1"><Lock size={14} className="inline mr-1" /> Current Password</label>
                            <input type="password" required value={passwords.current} onChange={e => setPasswords({ ...passwords, current: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">New Password</label>
                            <input type="password" required minLength={6} value={passwords.new} onChange={e => setPasswords({ ...passwords, new: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Confirm New Password</label>
                            <input type="password" required minLength={6} value={passwords.confirm} onChange={e => setPasswords({ ...passwords, confirm: e.target.value })} className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2" />
                        </div>
                        <button type="submit" className="w-full bg-surface hover:bg-white/10 border border-white/20 py-2 rounded-lg font-bold mt-4 transition">Update Password</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default StudentProfile;
