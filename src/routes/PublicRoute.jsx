// src/routes/PublicRoute.jsx

import { Navigate, Outlet } from 'react-router-dom';

export default function PublicRoute() {
	const token = localStorage.getItem('authToken');

	return token ? <Navigate to="/dashboard" replace /> : <Outlet />;
}
