// ============================================================
// FILE: src/pages/auth/VerifyPage.jsx
// Fixed: Get email from state/localStorage and handle success
// ============================================================

import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import OTPVerification from '../../components/auth/OTPVerification';

export default function VerifyPage() {
	const navigate = useNavigate();
	const location = useLocation();

	// Get email and role from location.state (passed from signup)
	const stateUser = location.state || {};

	const [pendingUser, setPendingUser] = useState(() => {
		// Use state if available, otherwise fallback to localStorage
		const saved = localStorage.getItem('pendingUser');
		return saved ? JSON.parse(saved) : stateUser;
	});

	useEffect(() => {
		if (!pendingUser || !pendingUser.email || !pendingUser.role) {
			// No email or role → redirect to signup
			navigate('/signup');
		} else {
			// Persist in localStorage so user can refresh page
			localStorage.setItem('pendingUser', JSON.stringify(pendingUser));
		}
	}, [pendingUser, navigate]);

	const handleSuccess = (token, user) => {
		// Clear pending user
		localStorage.removeItem('pendingUser');

		// Store token and verified user
		localStorage.setItem('authToken', token);
		localStorage.setItem('user', JSON.stringify(user));

		// Redirect based on role
		if (user.role === 'service_provider' || user.role === 'vendor') {
			navigate('/complete-profile');
		} else {
			navigate('/dashboard');
		}
	};

	const handleBack = () => {
		localStorage.removeItem('pendingUser');
		navigate('/signup');
	};

	if (!pendingUser) {
		return (
			<div className="min-h-screen bg-linear-to-br from-green-50 to-emerald-100 flex items-center justify-center">
				<div className="text-gray-600">Loading...</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-linear-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
			<OTPVerification
				email={pendingUser.email}
				onSuccess={handleSuccess}
				onBack={handleBack}
			/>
		</div>
	);
}
