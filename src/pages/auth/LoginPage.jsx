import { useState } from 'react';
import {
	Mail,
	Lock,
	Eye,
	EyeOff,
	ArrowRight,
	Check,
	Loader,
	Facebook,
	Chrome,
	Apple,
	AlertCircle,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Logo from '../../assets/images/plantco-logo.png';
import { FEATURES } from '../../constants/constants';
import { useDispatch, useSelector } from 'react-redux';
import { login as loginAction } from '../../store/slices/authSlice';

const LoginPage = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const { loading, error: loginError } = useSelector((state) => state.auth);

	const [showPassword, setShowPassword] = useState(false);
	const [errors, setErrors] = useState([]);
	// Login state
	const [loginData, setLoginData] = useState({
		email: '',
		password: '',
		rememberMe: false,
	});

	const handleSubmit = async (e) => {
		e.preventDefault();
		setErrors([]);

		const resultAction = dispatch(
			loginAction({
				email: loginData.email,
				password: loginData.password,
			})
		);

		if (loginAction.rejected.match(resultAction)) {
			setErrors([{ message: resultAction.payload || 'Login failed' }]);
			return;
		}

		// Remember me flag (optional)
		if (loginData.rememberMe) {
			localStorage.setItem('rememberMe', 'true');
		}

		navigate('/dashboard', { replace: true });
	};

	const handleChange = (e) => {
		const { name, value, type, checked } = e.target;
		setLoginData((prev) => ({
			...prev,
			[name]: type === 'checkbox' ? checked : value,
		}));
	};

	const handleSocialLogin = (provider) => {
		console.log(`Login with ${provider}`);
		// Implement OAuth flow
	};

	return (
		<div className="min-h-screen flex">
			{/* Left Side - Form */}

			<form
				onSubmit={handleSubmit}
				className="flex-1 flex items-center justify-center p-8 bg-white"
			>
				<div className="w-full max-w-md">
					{/* Logo */}

					<img src={Logo} alt="PlantCo Logo" className="w-auto h-12" />

					<h2 className="text-3xl font-bold text-gray-900 mb-2">
						Welcome back!
					</h2>
					<p className="text-gray-600 mb-8">
						Sign in to continue to your account
					</p>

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

					<div className="space-y-5">
						{/* Email */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Email Address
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
									autoFocus
									value={loginData.email}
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
									disabled={loading}
									value={loginData.password}
									onChange={handleChange}
									placeholder="Enter your password"
									className="w-full pl-11 pr-11 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent"
									required
								/>
								<button
									type="button"
									aria-label={showPassword ? 'Hide password' : 'Show password'}
									onClick={() => setShowPassword(!showPassword)}
									className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
								>
									{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
								</button>
							</div>
						</div>

						{/* Remember & Forgot */}
						<div className="flex items-center justify-between">
							<label className="flex items-center gap-2 cursor-pointer">
								<input
									type="checkbox"
									name="rememberMe"
									disabled={loading}
									checked={loginData.rememberMe}
									onChange={handleChange}
									className="w-4 h-4 text-lime-600 rounded focus:ring-lime-500"
								/>
								<span className="text-sm text-gray-700">Remember me</span>
							</label>
							<button
								type="button"
								onClick={() => navigate('/forgot')}
								className="text-sm text-lime-600 hover:text-lime-700 font-medium"
							>
								Forgot password?
							</button>
						</div>

						{/* Submit Button */}
						<button
							disabled={loading}
							type="submit"
							className="w-full py-3 bg-lime-600 text-white rounded-lg hover:bg-lime-700 font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
						>
							{loading ? (
								<>
									<Loader size={20} className="animate-spin" />
									Signing in...
								</>
							) : (
								<>
									Sign In
									<ArrowRight size={20} />
								</>
							)}
						</button>
					</div>

					{/* Divider */}
					<div className="relative my-8">
						<div className="absolute inset-0 flex items-center">
							<div className="w-full border-t border-gray-300" />
						</div>
						<div className="relative flex justify-center text-sm">
							<span className="px-4 bg-white text-gray-500">
								Or continue with
							</span>
						</div>
					</div>

					{/* Social Login */}
					<div className="grid grid-cols-3 gap-3 mb-8">
						<button
							onClick={() => handleSocialLogin('google')}
							className="py-3 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center transition-colors"
						>
							<Chrome size={20} className="text-gray-700" />
						</button>
						<button
							onClick={() => handleSocialLogin('facebook')}
							className="py-3 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center transition-colors"
						>
							<Facebook size={20} className="text-blue-600" />
						</button>
						<button
							onClick={() => handleSocialLogin('apple')}
							className="py-3 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center transition-colors"
						>
							<Apple size={20} className="text-gray-700" />
						</button>
					</div>

					{/* Sign Up Link */}
					<p className="text-center text-gray-600">
						Don't have an account?{' '}
						<button
							onClick={() => navigate('/signup')}
							className="text-lime-600 hover:text-lime-700 font-semibold"
						>
							Sign up
						</button>
					</p>
				</div>
			</form>

			{/* Right Side - Image/Branding */}
			<div className="hidden lg:flex flex-1 bg-linear-to-br from-lime-500 to-emerald-600 p-12 items-center justify-center relative overflow-hidden">
				<div className="absolute inset-0 bg-black opacity-10" />
				<div className="relative z-10 text-white max-w-lg">
					<h2 className="text-4xl font-bold mb-6">Grow Your Garden Business</h2>
					<p className="text-lg text-lime-50 mb-8">
						Connect with customers, manage bookings, and track your earnings all
						in one place.
					</p>
					<div className="space-y-4">
						{FEATURES.map((feature) => (
							<div key={feature} className="flex items-center gap-3">
								<div className="p-1 bg-white bg-opacity-20 rounded-full">
									<Check size={16} color="#000" />
								</div>
								<span className="text-lime-50">{feature}</span>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
};
export default LoginPage;
