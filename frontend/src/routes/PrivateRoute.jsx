import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PrivateRoute = ({ allowedRoles }) => {
    const { isAuthenticated, user } = useSelector((state) => state.auth);

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Allow access if no specific roles are required OR user role is allowed
    if (!allowedRoles || (allowedRoles && allowedRoles.includes(user?.role))) {
        return <Outlet />;
    }

    // Redirect wrong role to their correct dashboard if accessing restricted route
    if (user?.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    if (user?.role === 'instructor') return <Navigate to="/instructor/dashboard" replace />;
    if (user?.role === 'student') return <Navigate to="/student/dashboard" replace />;
    if (user?.role === 'parent') return <Navigate to="/parent/dashboard" replace />;

    return <Navigate to="/login" replace />;
};

export default PrivateRoute;
