import React, { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';
import { Search, Edit, Trash2, Shield, Ban, CheckCircle, XCircle } from 'lucide-react';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('');
    const [targetFilter, setTargetFilter] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setPages] = useState(1);

    // Modals state
    const [editModal, setEditModal] = useState({ show: false, user: null });
    const [deleteModal, setDeleteModal] = useState({ show: false, userId: null });

    useEffect(() => {
        fetchUsers();
    }, [page, roleFilter, targetFilter, searchTerm]);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            // Mocking or trying real API
            let query = `?page=${page}&limit=10`;
            if (searchTerm) query += `&search=${searchTerm}`;
            if (roleFilter) query += `&role=${roleFilter}`;
            if (targetFilter) query += `&target=${targetFilter}`;

            const { data } = await axiosInstance.get(`/api/admin/users${query}`);
            setUsers(data.users || []);
            setPages(data.totalPages || 1);
        } catch (error) {
            console.warn('API /api/admin/users not available, using mock data.');
            // Mock data fallback
            setUsers([
                { _id: '1', name: 'John Doe', email: 'john@example.com', role: 'student', target: 'NEET', class: '12', isVerified: true, active: true, createdAt: '2026-02-15T12:00:00Z' },
                { _id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'instructor', isVerified: false, active: true, createdAt: '2026-02-18T10:00:00Z' }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (action, userId, data = null) => {
        try {
            if (action === 'delete') {
                await axiosInstance.delete(`/api/admin/users/${userId}`);
                toast.success('User deleted');
                setDeleteModal({ show: false, userId: null });
            } else if (action === 'editRole') {
                await axiosInstance.put(`/api/admin/users/${userId}`, data);
                toast.success('User updated');
                setEditModal({ show: false, user: null });
            } else if (action === 'verify') {
                await axiosInstance.patch(`/api/admin/users/${userId}/verify`);
                toast.success('User verified');
            } else if (action === 'deactivate') {
                await axiosInstance.patch(`/api/admin/users/${userId}/deactivate`);
                toast.success('User deactivated');
            } else if (action === 'activate') {
                await axiosInstance.patch(`/api/admin/users/${userId}/activate`);
                toast.success('User activated');
            }
            fetchUsers();
        } catch (err) {
            toast.error(`Action failed: ${err.message}`);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Manage Users</h2>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" size={18} />
                        <input
                            type="text"
                            placeholder="Search users..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 bg-surfaceAlt border border-white/10 rounded-lg focus:border-primary outline-none transition"
                        />
                    </div>
                    <select
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value)}
                        className="bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2 focus:border-primary outline-none"
                    >
                        <option value="">All Roles</option>
                        <option value="student">Student</option>
                        <option value="instructor">Instructor</option>
                        <option value="admin">Admin</option>
                    </select>
                    <select
                        value={targetFilter}
                        onChange={(e) => setTargetFilter(e.target.value)}
                        className="bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2 focus:border-primary outline-none"
                    >
                        <option value="">All Targets</option>
                        <option value="NEET">NEET</option>
                        <option value="JEE_MAINS">JEE Mains</option>
                        <option value="JEE_ADVANCED">JEE Advanced</option>
                    </select>
                </div>
            </div>

            <div className="glass-card overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-surfaceAlt text-textMuted text-sm uppercase">
                        <tr>
                            <th className="px-6 py-4 font-medium">Name</th>
                            <th className="px-6 py-4 font-medium">Role</th>
                            <th className="px-6 py-4 font-medium">Target/Class</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium">Joined</th>
                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                        {loading ? (
                            <tr><td colSpan="6" className="px-6 py-8 text-center text-textMuted">Loading users...</td></tr>
                        ) : users.length === 0 ? (
                            <tr><td colSpan="6" className="px-6 py-8 text-center text-textMuted">No users found.</td></tr>
                        ) : (
                            users.map(user => (
                                <tr key={user._id} className="hover:bg-white/5 transition">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-textPrimary">{user.name}</div>
                                        <div className="text-sm text-textMuted">{user.email}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold
                      ${user.role === 'admin' ? 'bg-danger/20 text-danger' :
                                                user.role === 'instructor' ? 'bg-secondary/20 text-secondary' :
                                                    'bg-primary/20 text-primary'}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        {user.role === 'student' ? (
                                            <div>
                                                <div className="font-medium">{user.target}</div>
                                                <div className="text-sm text-textMuted">Class {user.class}</div>
                                            </div>
                                        ) : '-'}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1">
                                            {user.isVerified ?
                                                <span className="flex items-center gap-1 text-xs text-success"><CheckCircle size={12} /> Verified</span> :
                                                <span className="flex items-center gap-1 text-xs text-warning"><AlertCircle size={12} /> Pending</span>}
                                            {user.active ?
                                                <span className="flex items-center gap-1 text-xs text-success"><CheckCircle size={12} /> Active</span> :
                                                <span className="flex items-center gap-1 text-xs text-danger"><Ban size={12} /> Banned</span>}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-textMuted">
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <button onClick={() => setEditModal({ show: true, user: { ...user } })} className="p-2 hover:bg-white/10 rounded-lg text-secondary transition" title="Edit Role/Verify">
                                                <Edit size={18} />
                                            </button>
                                            <button onClick={() => handleAction(user.active ? 'deactivate' : 'activate', user._id)} className="p-2 hover:bg-white/10 rounded-lg text-warning transition" title={user.active ? "Ban User" : "Unban User"}>
                                                <Ban size={18} />
                                            </button>
                                            <button onClick={() => setDeleteModal({ show: true, userId: user._id })} className="p-2 hover:bg-white/10 rounded-lg text-danger transition" title="Delete User">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>

                {/* Pagination placeholder */}
                <div className="px-6 py-4 border-t border-white/10 flex justify-between items-center text-sm text-textMuted">
                    <div>Showing page {page} of {totalPages}</div>
                    <div className="flex gap-2">
                        <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1 bg-surfaceAlt rounded border border-white/10 hover:bg-white/10 disabled:opacity-50">Prev</button>
                        <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1 bg-surfaceAlt rounded border border-white/10 hover:bg-white/10 disabled:opacity-50">Next</button>
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            {editModal.show && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
                    <div className="glass-card w-full max-w-md p-6">
                        <h3 className="text-xl font-bold mb-4">Edit User</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Role</label>
                                <select
                                    value={editModal.user.role}
                                    onChange={e => setEditModal({ ...editModal, user: { ...editModal.user, role: e.target.value } })}
                                    className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2"
                                >
                                    <option value="student">Student</option>
                                    <option value="instructor">Instructor</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={editModal.user.isVerified}
                                    onChange={e => setEditModal({ ...editModal, user: { ...editModal.user, isVerified: e.target.checked } })}
                                    id="isVerified"
                                    className="w-4 h-4 bg-surfaceAlt border-white/10 rounded"
                                />
                                <label htmlFor="isVerified">Account Verified</label>
                            </div>
                        </div>
                        <div className="flex justify-end gap-3 mt-8">
                            <button onClick={() => setEditModal({ show: false, user: null })} className="px-4 py-2 hover:bg-white/5 rounded-lg transition">Cancel</button>
                            <button
                                onClick={() => handleAction('editRole', editModal.user._id, { role: editModal.user.role, isVerified: editModal.user.isVerified })}
                                className="btn-gradient px-4 py-2 rounded-lg"
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteModal.show && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
                    <div className="glass-card w-full max-w-sm p-6 text-center">
                        <Trash2 className="w-12 h-12 text-danger mx-auto mb-4" />
                        <h3 className="text-xl font-bold mb-2">Delete User?</h3>
                        <p className="text-textMuted mb-8">Are you sure you want to delete this user? This action cannot be undone.</p>
                        <div className="flex justify-center gap-3">
                            <button onClick={() => setDeleteModal({ show: false, userId: null })} className="px-6 py-2 hover:bg-white/5 border border-white/10 rounded-lg transition">Cancel</button>
                            <button onClick={() => handleAction('delete', deleteModal.userId)} className="px-6 py-2 bg-danger text-white hover:bg-danger/80 rounded-lg transition">Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminUsers;
