// services/profileService.js
import { apiClient } from './apiClient';

/**
 * Profile & User Service
 * Uses authenticated user (JWT-based)
 */
export const profileService = {
	/* =======================
     PROFILE
  ======================= */

	// Get logged-in user's profile
	async getProfile() {
		try {
			const { data } = await apiClient.get('/profile');
			return data;
		} catch (error) {
			console.error('Error fetching profile:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to fetch profile'
			);
		}
	},

	// Update logged-in user's profile
	async updateProfile(profileData) {
		try {
			const { data } = await apiClient.patch(
				'providers/me/profile',
				profileData
			);
			console.log('Updated DataL ', data);

			return data;
		} catch (error) {
			console.error('Error updating profile:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to update profile'
			);
		}
	},

	// Upload avatar
	async uploadAvatar(file) {
		try {
			const formData = new FormData();
			formData.append('avatar', file);
			const { data } = await apiClient.put('/profile/avatar', formData, {
				headers: {
					'Content-Type': 'multipart/form-data',
				},
			});
			// Return the avatar URL from the response
			return data.avatar?.url || data.avatarUrl || data.url || data;
		} catch (error) {
			console.error('Error uploading avatar:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to upload avatar'
			);
		}
	},

	// Delete avatar
	async deleteAvatar() {
		try {
			const { data } = await apiClient.delete('/profile/avatar');
			return data;
		} catch (error) {
			console.error('Error deleting avatar:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to delete avatar'
			);
		}
	},

	// Add portfolio item
	async addPortfolioItem(item) {
		try {
			const { data } = await apiClient.post('/profile/portfolio', item);
			return data;
		} catch (error) {
			console.error('Error adding portfolio item:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to add portfolio item'
			);
		}
	},

	// Delete portfolio item - FIXED syntax error
	async deletePortfolioItem(itemId) {
		try {
			const { data } = await apiClient.delete(`/profile/portfolio/${itemId}`);
			return data;
		} catch (error) {
			console.error('Error deleting portfolio item:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to delete portfolio item'
			);
		}
	},

	// Upload portfolio images
	async uploadPortfolioImages(files) {
		try {
			const formData = new FormData();
			files.forEach((file) => formData.append('images', file));
			const { data } = await apiClient.post(
				'/profile/portfolio/images',
				formData,
				{
					headers: {
						'Content-Type': 'multipart/form-data',
					},
				}
			);
			return data;
		} catch (error) {
			console.error('Error uploading portfolio images:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to upload portfolio images'
			);
		}
	},

	/* =======================
     SETTINGS
  ======================= */

	async changePassword(payload) {
		try {
			const { data } = await apiClient.put('/change-password', payload);
			return data;
		} catch (error) {
			console.error('Error changing password:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to change password'
			);
		}
	},

	async requestEmailChange(payload) {
		try {
			const { data } = await apiClient.post('/change-email/request', payload);
			return data;
		} catch (error) {
			console.error('Error requesting email change:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to request email change'
			);
		}
	},

	async verifyEmailChange(payload) {
		try {
			const { data } = await apiClient.post('/change-email/verify', payload);
			return data;
		} catch (error) {
			console.error('Error verifying email change:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to verify email change'
			);
		}
	},

	async getNotificationSettings() {
		try {
			const { data } = await apiClient.get('/settings/notifications');
			return data;
		} catch (error) {
			console.error('Error fetching notification settings:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to fetch notification settings'
			);
		}
	},

	async updateNotificationSettings(payload) {
		try {
			const { data } = await apiClient.put('/settings/notifications', payload);
			return data;
		} catch (error) {
			console.error('Error updating notification settings:', error);
			throw new Error(
				error.response?.data?.message ||
					'Failed to update notification settings'
			);
		}
	},

	async deleteAccount() {
		try {
			const { data } = await apiClient.delete('/delete-account');
			return data;
		} catch (error) {
			console.error('Error deleting account:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to delete account'
			);
		}
	},
};
