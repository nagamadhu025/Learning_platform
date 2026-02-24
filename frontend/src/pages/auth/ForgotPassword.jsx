import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axiosInstance.post('/api/auth/forgot-password', { email });
            toast.success('Password reset link sent to your email!');
            setEmail('');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to send reset link.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="max-w-md w-full glass-card p-8">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold mb-2">Reset Password</h2>
                    <p className="text-textMuted">Enter your email and we'll send you a link to reset your password.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-2">Email Address</label>
                        <input
                            type="email"
                            required
                            className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-gradient py-3 flex justify-center items-center"
                    >
                        {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : "Send Reset Link"}
                    </button>
                </form>
                <p className="mt-6 text-center text-textMuted">
                    Remembered your password? <Link to="/login" className="text-primary hover:underline">Sign in</Link>
                </p>
            </div>
        </div>
    );
};

export default ForgotPassword;
