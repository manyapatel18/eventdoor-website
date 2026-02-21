import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { isAuthenticated, loading, user } = useAuth();

    if (loading) return <div>Loading...</div>;

    if (!isAuthenticated) {
        // Not logged in
        return <Navigate to="/" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Role not authorized
        return <Navigate to={user.role === 'vendor' ? '/dashboard' : '/'} replace />;
    }

    return children;
};

export default ProtectedRoute;
