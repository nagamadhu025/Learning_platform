import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../../store/authSlice';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await axiosInstance.post('/api/auth/login', formData);

            // Backend returns { _id, name, email, role, token }
            const userObj = {
                _id: data._id,
                name: data.name,
                email: data.email,
                role: data.role
            };

            dispatch(loginSuccess({ user: userObj, token: data.token }));
            toast.success('Logged in successfully!');

            // Redirect based on role
            const role = data.role;
            if (role === 'admin') navigate('/admin/dashboard');
            else if (role === 'instructor') navigate('/instructor/dashboard');
            else if (role === 'student') navigate('/student/dashboard');
            else if (role === 'parent') navigate('/parent/dashboard');
            else navigate('/');

        } catch (err) {
            toast.error(err.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="max-w-md w-full glass-card p-8">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
                    <p className="text-textMuted">Enter your credentials to access your account</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-2">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            required
                            className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-sm font-medium">Password</label>
                            <Link to="/forgot-password" className="text-sm text-primary hover:underline">Forgot password?</Link>
                        </div>
                        <input
                            type="password"
                            name="password"
                            required
                            className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-gradient py-3 flex justify-center items-center"
                    >
                        {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : "Sign In"}
                    </button>
                </form>
                <p className="mt-6 text-center text-textMuted">
                    Don't have an account? <Link to="/register" className="text-primary hover:underline">Sign up</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
