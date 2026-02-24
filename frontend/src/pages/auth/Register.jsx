import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../../store/authSlice';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';

const Register = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'student',
        target: 'NEET',
        class: '11',
        language: 'English'
    });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            return toast.error("Passwords do not match");
        }

        setLoading(true);
        try {
            const payload = { ...formData };
            delete payload.confirmPassword;

            const { data } = await axiosInstance.post('/api/auth/register', payload);

            // Backend returns { _id, name, email, role, token }
            const userObj = {
                _id: data._id,
                name: data.name,
                email: data.email,
                role: data.role
            };

            dispatch(loginSuccess({ user: userObj, token: data.token }));
            toast.success('Registration successful!');

            const role = data.role;
            if (role === 'admin') navigate('/admin/dashboard');
            else if (role === 'instructor') navigate('/instructor/dashboard');
            else if (role === 'student') navigate('/student/dashboard');
            else if (role === 'parent') navigate('/parent/dashboard');
            else navigate('/');

        } catch (err) {
            toast.error(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
            <div className="max-w-xl w-full glass-card p-8">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold mb-2">Create an Account</h2>
                    <p className="text-textMuted">Join thousands of students cracking NEET & JEE</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Full Name</label>
                            <input type="text" name="name" required value={formData.name} onChange={handleChange}
                                className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Email</label>
                            <input type="email" name="email" required value={formData.email} onChange={handleChange}
                                className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Password</label>
                            <input type="password" name="password" required value={formData.password} onChange={handleChange}
                                className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Confirm Password</label>
                            <input type="password" name="confirmPassword" required value={formData.confirmPassword} onChange={handleChange}
                                className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Role</label>
                            <select name="role" value={formData.role} onChange={handleChange}
                                className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
                                <option value="student">Student</option>
                                <option value="instructor">Instructor</option>
                            </select>
                        </div>
                        {formData.role === 'student' && (
                            <div>
                                <label className="block text-sm font-medium mb-1">Target Exam</label>
                                <select name="target" value={formData.target} onChange={handleChange}
                                    className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
                                    <option value="NEET">NEET</option>
                                    <option value="JEE_MAINS">JEE Mains</option>
                                    <option value="JEE_ADVANCED">JEE Advanced</option>
                                    <option value="BOTH">Both</option>
                                </select>
                            </div>
                        )}
                        {formData.role === 'student' && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Class</label>
                                    <select name="class" value={formData.class} onChange={handleChange}
                                        className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
                                        <option value="11">Class 11</option>
                                        <option value="12">Class 12</option>
                                        <option value="DROPPER">Dropper</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Language</label>
                                    <select name="language" value={formData.language} onChange={handleChange}
                                        className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
                                        <option value="English">English</option>
                                        <option value="Hindi">Hindi</option>
                                    </select>
                                </div>
                            </>
                        )}
                    </div>

                    <button type="submit" disabled={loading} className="w-full btn-gradient py-3 mt-6 flex justify-center">
                        {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : "Create Account"}
                    </button>
                </form>
                <p className="mt-6 text-center text-textMuted">
                    Already have an account? <Link to="/login" className="text-primary hover:underline">Sign in</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
