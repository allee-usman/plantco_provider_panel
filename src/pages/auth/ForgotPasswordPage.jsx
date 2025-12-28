import { useState } from 'react';
import { Mail, Lock, Check, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ForgotPasswordPage = () => {
	// Forgot password state
	const [forgotEmail, setForgotEmail] = useState('');
	const [resetSent, setResetSent] = useState(false);

	const [loading, setLoading] = useState(false);

	const navigate = useNavigate();

	const handleForgotPassword = async (e) => {
		e.preventDefault();
		setLoading(true);
		setTimeout(() => {
			setResetSent(true);
			setLoading(false);
		}, 1500);
	};

	return (
		<div className="min-h-screen flex items-center justify-center p-8 bg-linear-to-br from-lime-50 to-emerald-50">
			<div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
				{!resetSent ? (
					<>
						<div className="w-16 h-16 bg-lime-100 rounded-full flex items-center justify-center mx-auto mb-6">
							<Lock size={32} className="text-lime-600" />
						</div>
						<h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
							Forgot Password?
						</h2>
						<p className="text-gray-600 text-center mb-8">
							No worries, we'll send you reset instructions.
						</p>

						<div className="space-y-5">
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
										value={forgotEmail}
										onChange={(e) => setForgotEmail(e.target.value)}
										placeholder="Enter your email"
										className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent"
										required
									/>
								</div>
							</div>

							<button
								onClick={handleForgotPassword}
								disabled={loading}
								className="w-full py-3 bg-lime-600 text-white rounded-lg hover:bg-lime-700 font-semibold flex items-center justify-center gap-2 disabled:opacity-50 transition-colors"
							>
								{loading ? (
									<>
										<Loader size={20} className="animate-spin" />
										Sending...
									</>
								) : (
									'Send Reset Link'
								)}
							</button>
						</div>

						<button
							onClick={() => navigate('/login')}
							className="w-full mt-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
						>
							Back to Login
						</button>
					</>
				) : (
					<>
						<div className="w-16 h-16 bg-lime-100 rounded-full flex items-center justify-center mx-auto mb-6">
							<Check size={32} className="text-lime-600" />
						</div>
						<h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
							Check Your Email
						</h2>
						<p className="text-gray-600 text-center mb-8">
							We sent a password reset link to
							<br />
							<span className="font-semibold text-gray-900">{forgotEmail}</span>
						</p>

						<button
							onClick={() => navigate('login')}
							className="w-full py-3 bg-lime-600 text-white rounded-lg hover:bg-lime-700 font-semibold transition-colors"
						>
							Back to Login
						</button>

						<p className="text-center text-sm text-gray-600 mt-4">
							Didn't receive the email?{' '}
							<button
								onClick={() => setResetSent(false)}
								className="text-lime-600 hover:text-lime-700 font-medium"
							>
								Resend
							</button>
						</p>
					</>
				)}
			</div>
		</div>
	);
};
export default ForgotPasswordPage;
