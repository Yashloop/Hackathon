import React from 'react';
import { Navigate } from 'react-router-dom';
import { isAuthenticated, getRole } from '../api/authApi';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const authenticated = isAuthenticated();
    const userRole = getRole();

    if (!authenticated) {
        return <Navigate to="/" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(userRole)) {
        // Redirect to appropriate dashboard based on role
        if (userRole === 'ADMIN') {
            return <Navigate to="/admin" replace />;
        } else {
            return <Navigate to="/user" replace />;
        }
    }

    return children;
};

export default ProtectedRoute;
