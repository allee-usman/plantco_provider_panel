//CompleteProfilePage.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CompleteProfileForm from '../../components/profile/CompleteProfileForm';

export default function CompleteProfilePage() {
	const navigate = useNavigate();
	const [user, setUser] = useState(null);
	const [token, setToken] = useState(null);

	useEffect(() => {
		// Get user and token from localStorage
		const storedToken = localStorage.getItem('authToken');
		const storedUser = JSON.parse(localStorage.getItem('user') || '{}');

		if (!storedToken || !storedUser.role) {
			navigate('/signup');
			return;
		}

		// Only service providers and vendors need to complete profile
		if (storedUser.role === 'customer') {
			navigate('/dashboard');
			return;
		}

		setToken(storedToken);
		setUser(storedUser);
	}, [navigate]);

	const handleSuccess = () => {
		// Update user profile completion status
		const updatedUser = { ...user, profileCompleted: true };
		localStorage.setItem('user', JSON.stringify(updatedUser));

		// Redirect to dashboard
		navigate('/dashboard');
	};

	if (!user || !token) {
		return (
			<div className="min-h-screen bg-linear-to-br from-green-50 to-emerald-100 flex items-center justify-center">
				<div className="text-gray-600">Loading...</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-linear-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
			<CompleteProfileForm
				user={user}
				token={token}
				onSuccess={handleSuccess}
			/>
		</div>
	);
}
