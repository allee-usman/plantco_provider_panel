// OTPVerification.jsx
import React, { useState, useEffect } from 'react';
import { Mail, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react';
import { authApi } from '../../api/auth.api';

export default function OTPVerification({ email, onSuccess, onBack }) {
	const [otp, setOtp] = useState(['', '', '', '']);
	const [errors, setErrors] = useState([]);
	const [loading, setLoading] = useState(false);
	const [resending, setResending] = useState(false);
	const [countdown, setCountdown] = useState(300); // 5 minutes
	const [canResend, setCanResend] = useState(false);

	// Countdown timer
	useEffect(() => {
		if (countdown > 0) {
			const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
			return () => clearTimeout(timer);
		} else {
			setCanResend(true);
		}
	}, [countdown]);

	const handleChange = (index, value) => {
		if (value.length > 1) return; // Only allow single digit

		const newOtp = [...otp];
		newOtp[index] = value;
		setOtp(newOtp);

		// Auto-focus next input
		if (value && index < 5) {
			const nextInput = document.getElementById(`otp-${index + 1}`);
			if (nextInput) nextInput.focus();
		}
	};

	const handleKeyDown = (index, e) => {
		// Handle backspace
		if (e.key === 'Backspace' && !otp[index] && index > 0) {
			const prevInput = document.getElementById(`otp-${index - 1}`);
			if (prevInput) prevInput.focus();
		}
	};

	const handlePaste = (e) => {
		e.preventDefault();
		const pastedData = e.clipboardData.getData('text').slice(0, 4);
		const newOtp = [...otp];

		for (let i = 0; i < pastedData.length; i++) {
			if (i < 4 && /^\d$/.test(pastedData[i])) {
				newOtp[i] = pastedData[i];
			}
		}
		setOtp(newOtp);
	};

	const handleSubmit = async () => {
		const otpString = otp.join('');

		if (otpString.length !== 4) {
			setErrors([{ message: 'Please enter complete 4-digit OTP' }]);
			return;
		}

		setLoading(true);
		setErrors([]);

		try {
			const result = await authApi.verifyOTP(email, otpString, 'signup');

			console.log('OTP verification result:', result);

			if (result.success) {
				onSuccess(result.token, result.user);
			} else {
				setErrors(result.errors || [{ message: result.message }]);
				setOtp(['', '', '', '']); // Clear OTP on error
			}
		} catch (error) {
			setErrors(
				error.message
					? [{ message: error.message }]
					: [{ message: 'Network error. Please try again.' }]
			);
		} finally {
			setLoading(false);
		}
	};

	const handleResend = async () => {
		setResending(true);
		setErrors([]);

		try {
			const result = await authApi.resendOTP(email);

			if (result.success) {
				setCountdown(300); // Reset to 5 minutes
				setCanResend(false);
				setErrors([
					{
						message: 'OTP sent successfully! Check your email.',
						type: 'success',
					},
				]);
			} else {
				setErrors(result.errors || [{ message: result.message }]);
			}
		} catch (error) {
			setErrors(
				error.message
					? [{ message: error.message }]
					: [{ message: 'Failed to resend OTP. Please try again.' }]
			);
		} finally {
			setResending(false);
		}
	};

	const formatTime = (seconds) => {
		const mins = Math.floor(seconds / 60);
		const secs = seconds % 60;
		return `${mins}:${secs.toString().padStart(2, '0')}`;
	};

	return (
		<div className="w-full max-w-md">
			<div className="bg-white rounded-2xl shadow-xl p-8">
				{/* Back Button */}
				{onBack && (
					<button
						onClick={onBack}
						className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
					>
						<ArrowLeft className="w-5 h-5" />
						<span className="text-sm">Back to signup</span>
					</button>
				)}

				{/* Header */}
				<div className="text-center mb-8">
					<div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
						<Mail className="text-white w-8 h-8" />
					</div>
					<h1 className="text-3xl font-bold text-gray-800">
						Verify Your Email
					</h1>
					<p className="text-gray-600 mt-2">We've sent a 4-digit code to</p>
					<p className="text-green-600 font-medium mt-1">{email}</p>
				</div>

				{/* Error/Success Messages */}
				{errors.length > 0 && (
					<div
						className={`mb-6 p-4 border rounded-lg ${
							errors[0].type === 'success'
								? 'bg-green-50 border-green-200'
								: 'bg-red-50 border-red-200'
						}`}
					>
						{errors.map((error, idx) => (
							<div
								key={idx}
								className={`flex items-start gap-2 text-sm ${
									error.type === 'success' ? 'text-green-700' : 'text-red-700'
								}`}
							>
								{error.type === 'success' ? (
									<CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
								) : (
									<AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
								)}
								<span>{error.message}</span>
							</div>
						))}
					</div>
				)}

				{/* OTP Input */}
				<div className="mb-6">
					<label className="block text-sm font-medium text-gray-700 mb-3 text-center">
						Enter 6-digit code
					</label>
					<div className="flex gap-2 justify-center" onPaste={handlePaste}>
						{otp.map((digit, index) => (
							<input
								key={index}
								id={`otp-${index}`}
								type="text"
								maxLength="1"
								value={digit}
								onChange={(e) => handleChange(index, e.target.value)}
								onKeyDown={(e) => handleKeyDown(index, e)}
								className="w-12 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
								disabled={loading}
							/>
						))}
					</div>
				</div>

				{/* Timer */}
				<div className="text-center mb-6">
					{countdown > 0 ? (
						<p className="text-sm text-gray-600">
							Code expires in{' '}
							<span className="font-semibold text-green-600">
								{formatTime(countdown)}
							</span>
						</p>
					) : (
						<p className="text-sm text-red-600 font-medium">Code expired</p>
					)}
				</div>

				{/* Verify Button */}
				<button
					onClick={handleSubmit}
					disabled={loading || otp.some((d) => !d)}
					className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-4"
				>
					{loading ? 'Verifying...' : 'Verify Email'}
				</button>

				{/* Resend OTP */}
				<div className="text-center">
					<p className="text-sm text-gray-600">
						Didn't receive the code?{' '}
						{canResend ? (
							<button
								onClick={handleResend}
								disabled={resending}
								className="text-green-500 font-medium hover:text-green-600 disabled:opacity-50"
							>
								{resending ? 'Sending...' : 'Resend OTP'}
							</button>
						) : (
							<span className="text-gray-400">
								Wait {formatTime(countdown)}
							</span>
						)}
					</p>
				</div>
			</div>
		</div>
	);
}
