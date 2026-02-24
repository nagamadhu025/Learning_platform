import React from 'react';
import PrivateRoute from './PrivateRoute';

const InstructorRoute = () => {
    return <PrivateRoute allowedRoles={['instructor', 'admin']} />;
};

export default InstructorRoute;
