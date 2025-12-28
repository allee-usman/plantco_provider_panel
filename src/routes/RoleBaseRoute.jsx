// src/routes/RoleRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function RoleBaseRoute({ allowedRole }) {
	const { user, loading } = useSelector((state) => state.auth);
	if (loading) return <div className="spinner">Loading...</div>;

	if (!user || user.role !== allowedRole) {
		return <Navigate to="/unauthorized" replace />;
	}

	return <Outlet />;
}
