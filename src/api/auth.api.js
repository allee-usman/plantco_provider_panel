// src/api/auth.api.js
const API_BASE =
	import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const authApi = {
	signup: async (data) => {
		const response = await fetch(`${API_BASE}/auth/signup`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(data),
		});
		return response.json();
	},

	verifyOTP: async (email, otp, context = 'signup') => {
		const response = await fetch(`${API_BASE}/auth/verify-otp`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ email, otp, context }),
		});
		return response.json();
	},

	resendOTP: async (email) => {
		const response = await fetch(`${API_BASE}/auth/send-otp`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ email }),
		});
		return response.json();
	},

	login: async (data) => {
		const response = await fetch(`${API_BASE}/auth/login`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(data),
		});
		return response.json();
	},
};
