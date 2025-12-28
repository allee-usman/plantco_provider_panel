const API_BASE =
	import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const userApi = {
	completeProfile: async (data, token) => {
		const response = await fetch(`${API_BASE}/service-providers/me/profile`, {
			method: 'PATCH',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`,
			},
			body: JSON.stringify(data),
		});
		return response.json();
	},

	getProfile: async (token) => {
		const response = await fetch(`${API_BASE}/users/profile`, {
			method: 'GET',
			headers: {
				Authorization: `Bearer ${token}`,
			},
		});
		return response.json();
	},
};
