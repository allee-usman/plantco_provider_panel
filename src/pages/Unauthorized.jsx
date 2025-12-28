import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, LogOut } from 'lucide-react';

export default function Unauthorized() {
	const navigate = useNavigate();

	const handleLogout = () => {
		localStorage.clear();
		navigate('/login', { replace: true });
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
			<div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
				{/* Icon */}
				<div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-red-100 mb-6">
					<ShieldAlert size={32} className="text-red-600" />
				</div>

				{/* Title */}
				<h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>

				{/* Description */}
				<p className="text-gray-600 mb-6">
					You don’t have permission to access this page. This area is restricted
					to authorized service providers only.
				</p>

				{/* Actions */}
				<div className="flex flex-col gap-3">
					<button
						onClick={() => navigate('/dashboard')}
						className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-lime-600 text-white font-medium hover:bg-lime-700 transition"
					>
						<ArrowLeft size={18} />
						Back to Dashboard
					</button>

					<button
						onClick={handleLogout}
						className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
					>
						<LogOut size={18} />
						Logout & Switch Account
					</button>
				</div>

				{/* Footer */}
				<p className="text-xs text-gray-400 mt-6">
					Error Code: 403 · Unauthorized Access
				</p>
			</div>
		</div>
	);
}
