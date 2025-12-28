import { useMemo, useState } from 'react';
import {
	Mail,
	Lock,
	User,
	Phone,
	Eye,
	EyeOff,
	ArrowRight,
	Check,
	X,
	Loader,
	Briefcase,
	Leaf,
	AlertCircle,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Logo from '../../assets/images/plantco-logo.png';
import { authApi } from '../../api/auth.api';
import { PASSWORD_RULES } from '../../utils/constants';
import { icons } from '../../constants/icons';

const SignupPage = () => {
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [loading, setLoading] = useState(false);
	const [errors, setErrors] = useState([]);

	const navigate = useNavigate();

	// Signup state
	const [formData, setFormData] = useState({
		username: '',
		email: '',
		password: '',
		confirmPassword: '',
		role: 'service_provider',
		acceptTerms: false,
	});

	// Password validation
	const passwordRequirements = useMemo(
		() =>
			PASSWORD_RULES.map((rule) => ({
				label: rule.label,
				met: rule.test(formData.password),
			})),
		[formData.password]
	);
	const allRequirementsMet = passwordRequirements.every((req) => req.met);

	const passwordsMatch =
		!!formData.confirmPassword &&
		formData.password === formData.confirmPassword;

	const isFormValid =
		allRequirementsMet && passwordsMatch && formData.acceptTerms;

	const handleAccountTypeChange = (role) => {
		setFormData((prev) => ({
			...prev,
			role,
		}));
	};

	const handleChange = (e) => {
		const { name, value, type, checked } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: type === 'checkbox' ? checked : value,
		}));
	};

	const normalizeErrors = (error) => {
		if (Array.isArray(error)) return error;
		if (typeof error === 'string') return [{ message: error }];
		return [{ message: 'Something went wrong' }];
	};

	const handleSubmit = async (e) => {
		if (loading) return;
		e.preventDefault();
		setErrors([]);
		if (!isFormValid) return;

		setLoading(true);
		// Simulate API call
		try {
			const payload = {
				...formData,
				email: formData.email.trim().toLowerCase(),
				username: formData.username.trim(),
			};

			const result = await authApi.signup(payload);

			if (result.success) {
				// Pass user data and email to verify OTP screen
				console.log('Signup successful, navigating to verify page');
				navigate('/verify', {
					state: {
						email: formData.email,
						role: formData.role,
						expiresAt: result.data.expiresAt,
					},
				});
			} else {
				setErrors(normalizeErrors(result.errors || result.message));
			}
		} catch (error) {
			setErrors([{ message: 'Network error. Please try again.' }]);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen flex">
			{/* Left Side - Branding */}
			<div className="hidden lg:flex flex-1 bg-linear-to-br from-lime-500 to-emerald-600 p-12 items-center justify-center relative overflow-hidden">
				<div className="absolute inset-0 bg-black opacity-10" />
				<div className="relative z-10 text-white max-w-lg">
					<div className="p-3 bg-white bg-opacity-20 rounded-2xl w-fit mb-6">
						<Leaf size={48} />
					</div>
					<h2 className="text-4xl font-bold mb-6">Join Our Community</h2>
					<p className="text-lg text-lime-50 mb-8">
						Start your journey with LimePro today. Whether you're a customer
						looking for garden services or a professional provider, we've got
						you covered.
					</p>
					<div className="grid grid-cols-2 gap-4">
						<div className="p-4 bg-white bg-opacity-10 rounded-lg backdrop-blur-sm">
							<h3 className="font-bold mb-1 text-lime-500">500+</h3>
							<p className="text-sm text-lime-500">Active Providers</p>
						</div>
						<div className="p-4 bg-white bg-opacity-10 rounded-lg backdrop-blur-sm">
							<h3 className="font-bold mb-1 text-lime-500">10k+</h3>
							<p className="text-sm text-lime-500">Happy Customers</p>
						</div>
						<div className="p-4 bg-white bg-opacity-10 rounded-lg backdrop-blur-sm">
							<h3 className="font-bold mb-1 text-lime-500">4.8★</h3>
							<p className="text-sm text-lime-500">Average Rating</p>
						</div>
						<div className="p-4 bg-white bg-opacity-10 rounded-lg backdrop-blur-sm">
							<h3 className="font-bold mb-1 text-lime-500">24/7</h3>
							<p className="text-sm text-lime-500">Support</p>
						</div>
					</div>
				</div>
			</div>

			{/* Right Side - Form */}
			<form
				onSubmit={handleSubmit}
				className="flex-1 flex items-center justify-center p-8 bg-white overflow-y-auto"
			>
				<div className="w-full max-w-md">
					{/* Logo */}
					<img src={Logo} alt="PlantCo Logo" className="w-auto h-12" />
					<h2 className="text-3xl font-bold text-gray-900 mb-2">
						Create Account
					</h2>
					<p className="text-gray-600 mb-6">
						Join us and start your journey today
					</p>

					{/* Account Type Selection */}
					<div className="mb-6">
						<label className="block text-sm font-medium text-gray-700 mb-3">
							I want to...
						</label>
						<div className="grid grid-cols-2 gap-3">
							<button
								type="button"
								onClick={() => handleAccountTypeChange('customer')}
								className={`p-2 border-2 rounded-xl transition-all ${
									formData.role === 'customer'
										? 'border-lime-600 bg-lime-50'
										: 'border-gray-300 hover:border-gray-400'
								}`}
							>
								<img
									src={icons.customerOutline}
									alt="Customer Icon"
									className="mx-auto mb-2 w-auto h-6"
								/>
								<p
									className={`font-semibold text-sm ${
										formData.role === 'customer'
											? 'text-lime-900'
											: 'text-gray-900'
									}`}
								>
									Find Services
								</p>
								<p className="text-xs text-gray-600 mt-1">
									Book garden services
								</p>
							</button>
							<button
								type="button"
								onClick={() => handleAccountTypeChange('service_provider')}
								className={`p-2 border-2 rounded-xl transition-all ${
									formData.role === 'service_provider'
										? 'border-lime-600 bg-lime-50'
										: 'border-gray-300 hover:border-gray-400'
								}`}
							>
								<img
									src={icons.briefcase}
									alt="Customer Icon"
									className="mx-auto mb-2 w-auto h-6"
								/>
								<p
									className={`font-semibold text-sm ${
										formData.role === 'service_provider'
											? 'text-lime-900'
											: 'text-gray-900'
									}`}
								>
									Offer Services
								</p>
								<p className="text-xs text-gray-600 mt-1">Become a provider</p>
							</button>
						</div>
					</div>

					{/* Error Messages */}
					{errors.length > 0 && (
						<div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
							{errors.map((error) => (
								<div
									key={error.message}
									className="flex items-start gap-2 text-red-700 text-sm"
								>
									<AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
									<span>{error.message}</span>
								</div>
							))}
						</div>
					)}

					<div className="space-y-4">
						{/* Username */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Username
							</label>
							<div className="relative">
								<User
									size={20}
									className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
								/>
								<input
									type="text"
									disabled={loading}
									name="username"
									value={formData.username}
									onChange={handleChange}
									placeholder="John Doe"
									className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent"
									required
								/>
							</div>
						</div>

						{/* Email  */}
						{/* Username */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Email
							</label>
							<div className="relative">
								<Mail
									size={20}
									className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
								/>
								<input
									type="email"
									name="email"
									disabled={loading}
									value={formData.email}
									onChange={handleChange}
									placeholder="ali@example.com"
									className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent"
									required
								/>
							</div>
						</div>

						{/* Password */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Password
							</label>
							<div className="relative">
								<Lock
									size={20}
									className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
								/>
								<input
									type={showPassword ? 'text' : 'password'}
									name="password"
									onChange={handleChange}
									disabled={loading}
									value={formData.password}
									placeholder="Create a strong password"
									className="w-full pl-11 pr-11 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent"
									required
								/>
								<button
									type="button"
									onClick={() => setShowPassword(!showPassword)}
									className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
								>
									{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
								</button>
							</div>
						</div>

						{/* Password Requirements */}
						{formData.password && (
							<div className="p-3 bg-gray-50 rounded-lg space-y-2">
								<p className="text-xs font-semibold text-gray-700 mb-2">
									Password must contain:
								</p>
								{passwordRequirements.map((req) => (
									<div
										key={req.label}
										className="flex items-center gap-2 text-xs"
									>
										{req.met ? (
											<Check size={14} className="text-green-600" />
										) : (
											<X size={14} className="text-gray-400" />
										)}
										<span
											className={req.met ? 'text-green-600' : 'text-gray-600'}
										>
											{req.label}
										</span>
									</div>
								))}
							</div>
						)}

						{/* Confirm Password */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Confirm Password
							</label>
							<div className="relative">
								<Lock
									size={20}
									className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
								/>
								<input
									type={showConfirmPassword ? 'text' : 'password'}
									value={formData.confirmPassword}
									name="confirmPassword"
									disabled={loading}
									onChange={handleChange}
									placeholder="Re-enter your password"
									className={`w-full pl-11 pr-11 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
										formData.confirmPassword && !passwordsMatch
											? 'border-red-500'
											: 'border-gray-300'
									}`}
									required
								/>
								<button
									type="button"
									onClick={() => setShowConfirmPassword(!showConfirmPassword)}
									className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
								>
									{showConfirmPassword ? (
										<EyeOff size={20} />
									) : (
										<Eye size={20} />
									)}
								</button>
							</div>
							{formData.confirmPassword && !passwordsMatch && (
								<p className="text-xs text-red-600 mt-1 flex items-center gap-1">
									<X size={12} />
									Passwords do not match
								</p>
							)}
							{passwordsMatch && (
								<p className="text-xs text-green-600 mt-1 flex items-center gap-1">
									<Check size={12} />
									Passwords match
								</p>
							)}
						</div>

						{/* Terms & Conditions */}
						<label className="flex items-start gap-3 cursor-pointer">
							<input
								type="checkbox"
								name="acceptTerms"
								checked={formData.acceptTerms}
								onChange={handleChange}
								className="w-4 h-4 text-lime-600 rounded focus:ring-lime-500 mt-1"
								required
							/>
							<span className="text-sm text-gray-700">
								I agree to the{' '}
								<a
									href="#"
									className="text-lime-600 hover:text-lime-700 font-medium"
								>
									Terms of Service
								</a>{' '}
								and{' '}
								<a
									href="#"
									className="text-lime-600 hover:text-lime-700 font-medium"
								>
									Privacy Policy
								</a>
							</span>
						</label>

						{/* Submit Button */}
						<button
							type="submit"
							disabled={loading || !isFormValid}
							className="w-full py-3 bg-lime-600 text-white rounded-lg hover:bg-lime-700 font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
						>
							{loading ? (
								<>
									<Loader size={20} className="animate-spin" />
									Creating account...
								</>
							) : (
								<>
									Create Account
									<ArrowRight size={20} />
								</>
							)}
						</button>
					</div>

					{/* Sign In Link */}
					<p className="text-center text-gray-600 mt-6">
						Already have an account?{' '}
						<button
							onClick={() => navigate('/login')}
							className="text-lime-600 hover:text-lime-700 font-semibold"
						>
							Sign in
						</button>
					</p>
				</div>
			</form>
		</div>
	);
};

export default SignupPage;
