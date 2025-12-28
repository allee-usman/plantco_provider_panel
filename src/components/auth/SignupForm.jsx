// SignupForm.jsx
import React, { useState } from 'react';
import { User, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { authApi } from '../../api/auth.api';

export default function SignupForm({ onSuccess }) {
	const [formData, setFormData] = useState({
		username: '',
		email: '',
		password: '',
		role: 'customer',
	});
	const [showPassword, setShowPassword] = useState(false);
	const [errors, setErrors] = useState([]);
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setErrors([]);

		try {
			const result = await authApi.signup(formData);

			if (result.success) {
				// Pass user data and email to verify OTP screen
				onSuccess({
					email: formData.email,
					role: formData.role,
					expiresAt: result.data.expiresAt,
				});
			} else {
				setErrors(result.errors || [{ message: result.message }]);
			}
		} catch (error) {
			setErrors([{ message: 'Network error. Please try again.' }]);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="w-full max-w-md">
			<div className="bg-white rounded-2xl shadow-xl p-8">
				{/* Header */}
				<div className="text-center mb-8">
					<div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
						<User className="text-white w-8 h-8" />
					</div>
					<h1 className="text-3xl font-bold text-gray-800">Create Account</h1>
					<p className="text-gray-600 mt-2">Join PlantCo today</p>
				</div>

				{/* Error Messages */}
				{errors.length > 0 && (
					<div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
						{errors.map((error, idx) => (
							<div
								key={idx}
								className="flex items-start gap-2 text-red-700 text-sm"
							>
								<AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
								<span>{error.message}</span>
							</div>
						))}
					</div>
				)}

				<div className="space-y-5">
					{/* Username */}
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Username
						</label>
						<div className="relative">
							<User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
							<input
								type="text"
								value={formData.username}
								onChange={(e) =>
									setFormData({ ...formData, username: e.target.value })
								}
								className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
								placeholder="johndoe123"
							/>
						</div>
					</div>

					{/* Email */}
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Email
						</label>
						<div className="relative">
							<Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
							<input
								type="email"
								value={formData.email}
								onChange={(e) =>
									setFormData({ ...formData, email: e.target.value })
								}
								className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
								placeholder="john@example.com"
							/>
						</div>
					</div>

					{/* Password */}
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Password
						</label>
						<div className="relative">
							<Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
							<input
								type={showPassword ? 'text' : 'password'}
								value={formData.password}
								onChange={(e) =>
									setFormData({ ...formData, password: e.target.value })
								}
								className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
								placeholder="••••••••"
							/>
							<button
								onClick={() => setShowPassword(!showPassword)}
								className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
							>
								{showPassword ? (
									<EyeOff className="w-5 h-5" />
								) : (
									<Eye className="w-5 h-5" />
								)}
							</button>
						</div>
					</div>

					{/* Role Selection */}
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-3">
							I want to join as
						</label>
						<div className="grid grid-cols-3 gap-3">
							{[
								{ value: 'customer', label: 'Customer', icon: '🛒' },
								{ value: 'vendor', label: 'Vendor', icon: '🏪' },
								{ value: 'service_provider', label: 'Provider', icon: '🌿' },
							].map((role) => (
								<button
									key={role.value}
									onClick={() => setFormData({ ...formData, role: role.value })}
									className={`p-3 rounded-lg border-2 transition-all ${
										formData.role === role.value
											? 'border-green-500 bg-green-50 text-green-700'
											: 'border-gray-200 hover:border-gray-300'
									}`}
								>
									<div className="text-2xl mb-1">{role.icon}</div>
									<div className="text-xs font-medium">{role.label}</div>
								</button>
							))}
						</div>
					</div>

					{/* Submit Button */}
					<button
						onClick={handleSubmit}
						disabled={loading}
						className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
					>
						{loading ? 'Creating Account...' : 'Sign Up'}
					</button>
				</div>

				{/* Footer */}
				<p className="text-center text-sm text-gray-600 mt-6">
					Already have an account?{' '}
					<a
						href="/login"
						className="text-green-500 font-medium hover:text-green-600"
					>
						Sign in
					</a>
				</p>
			</div>
		</div>
	);
}
