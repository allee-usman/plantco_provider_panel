// ============================================================
// FILE: src/pages/auth/SignupPage.jsx
// Fixed: Navigate to verify page with email
// ============================================================

import { useNavigate } from 'react-router-dom';
import SignupForm from '../../components/auth/SignupForm';

export default function SignupPage() {
	const navigate = useNavigate();

	const handleSuccess = (data) => {
		// Store email and role for verification
		localStorage.setItem(
			'pendingUser',
			JSON.stringify({
				email: data.email,
				role: data.role,
				expiresAt: data.expiresAt,
			})
		);

		// Navigate to verify page
		navigate('/verify');
	};

	return (
		<div className="min-h-screen bg-linear-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
			<SignupForm onSuccess={handleSuccess} />
		</div>
	);
}
