import React from 'react';
import PrivateRoute from './PrivateRoute';

const StudentRoute = () => {
    return <PrivateRoute allowedRoles={['student', 'admin']} />;
};

export default StudentRoute;
