// src/routes/ProtectedRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function ProtectedRoute() {
	const { isAuthenticated, loading } = useSelector((state) => state.auth);
	// console.log('isAuth: ', isAuthenticated);

	if (loading) return <div>Loading...</div>; // optional

	// Not logged in → redirect
	if (!isAuthenticated) {
		console.error('No auth token found, redirecting to login.');
		return <Navigate to="/login" replace />;
	}

	// Logged in → allow access
	return <Outlet />;
}
