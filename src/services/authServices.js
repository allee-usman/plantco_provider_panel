// services/authService.js
import { apiClient } from './apiClient';

/**
 * Authentication Service
 * Handles all authentication-related API calls
 */
export const authService = {
	/**
	 * Login user
	 * @param {Object} credentials - Login credentials
	 * @param {string} credentials.email - User email
	 * @param {string} credentials.password - User password
	 * @returns {Promise<Object>} User data and token
	 */
	async login(credentials) {
		try {
			const response = await apiClient.post('/auth/login', credentials);
			return response.data;
		} catch (error) {
			console.error('Login error:', error);
			throw new Error(error.response?.data?.message || 'Login failed');
		}
	},

	/**
	 * Register new user
	 * @param {Object} userData - Registration data
	 * @returns {Promise<Object>} User data and token
	 */
	async register(userData) {
		try {
			const response = await apiClient.post('/auth/register', userData);
			return response.data;
		} catch (error) {
			console.error('Registration error:', error);
			throw new Error(error.response?.data?.message || 'Registration failed');
		}
	},

	/**
	 * Logout user
	 * @returns {Promise<void>}
	 */
	async logout() {
		try {
			await apiClient.post('/auth/logout');
		} catch (error) {
			console.error('Logout error:', error);
			// Don't throw error - logout should always succeed locally
		}
	},

	/**
	 * Verify authentication token
	 * @param {string} token - Authentication token
	 * @returns {Promise<Object>} User data
	 */
	async verifyToken(token) {
		try {
			const response = await apiClient.get('/auth/verify', {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			return response.data;
		} catch (error) {
			console.error('Token verification error:', error);
			throw new Error('Invalid or expired token');
		}
	},

	/**
	 * Get current authenticated user
	 * @returns {Promise<Object>} User data
	 */
	async getCurrentUser() {
		try {
			const response = await apiClient.get('/users/me');
			// console.log('response.data: ', response.data);

			return response.data;
		} catch (error) {
			console.error('Get current user error:', error);
			throw new Error('Failed to fetch user data');
		}
	},

	/**
	 * Change user password
	 * @param {string} oldPassword - Current password
	 * @param {string} newPassword - New password
	 * @returns {Promise<void>}
	 */
	async changePassword(oldPassword, newPassword) {
		try {
			await apiClient.post('/auth/change-password', {
				oldPassword,
				newPassword,
			});
		} catch (error) {
			console.error('Change password error:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to change password'
			);
		}
	},

	/**
	 * Request password reset
	 * @param {string} email - User email
	 * @returns {Promise<void>}
	 */
	async requestPasswordReset(email) {
		try {
			await apiClient.post('/auth/forgot-password', { email });
		} catch (error) {
			console.error('Password reset request error:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to request password reset'
			);
		}
	},

	/**
	 * Reset password with token
	 * @param {string} token - Reset token
	 * @param {string} newPassword - New password
	 * @returns {Promise<void>}
	 */
	async resetPassword(token, newPassword) {
		try {
			await apiClient.post('/auth/reset-password', {
				token,
				newPassword,
			});
		} catch (error) {
			console.error('Password reset error:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to reset password'
			);
		}
	},

	/**
	 * Refresh authentication token
	 * @param {string} refreshToken - Refresh token
	 * @returns {Promise<Object>} New tokens
	 */
	async refreshToken(refreshToken) {
		try {
			const response = await apiClient.post('/auth/refresh', {
				refreshToken,
			});
			return response.data;
		} catch (error) {
			console.error('Token refresh error:', error);
			throw new Error('Failed to refresh token');
		}
	},

	/**
	 * Verify email with token
	 * @param {string} token - Verification token
	 * @returns {Promise<void>}
	 */
	async verifyEmail(token) {
		try {
			await apiClient.post('/auth/verify-email', { token });
		} catch (error) {
			console.error('Email verification error:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to verify email'
			);
		}
	},

	/**
	 * Resend verification email
	 * @param {string} email - User email
	 * @returns {Promise<void>}
	 */
	async resendVerificationEmail(email) {
		try {
			await apiClient.post('/auth/resend-verification', { email });
		} catch (error) {
			console.error('Resend verification error:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to resend verification email'
			);
		}
	},
};
