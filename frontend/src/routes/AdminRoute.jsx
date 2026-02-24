import React from 'react';
import PrivateRoute from './PrivateRoute';

const AdminRoute = () => {
    return <PrivateRoute allowedRoles={['admin']} />;
};

export default AdminRoute;
