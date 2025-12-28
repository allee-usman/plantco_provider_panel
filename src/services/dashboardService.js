// src/services/dashboardService.js
import { apiClient } from './apiClient';

/**
 * Dashboard Service
 * Handles all dashboard-related API calls
 */
export const dashboardService = {
	/**
	 * Get dashboard statistics
	 * @param {string} userId - User ID
	 * @returns {Promise<Object>} Dashboard stats
	 */
	async getStats(userId) {
		try {
			const response = await apiClient.get(`/api/providers/${userId}/stats`);
			return response.data;
		} catch (error) {
			console.error('Error fetching dashboard stats:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to fetch dashboard stats'
			);
		}
	},

	/**
	 * Get earnings data for a specific period
	 * @param {string} userId - User ID
	 * @param {string} period - Time period (6months, year, all)
	 * @returns {Promise<Array>} Earnings data
	 */
	async getEarnings(userId, period = '6months') {
		try {
			const response = await apiClient.get(`/api/${userId}/earnings`, {
				params: { period },
			});
			return response.data;
		} catch (error) {
			console.error('Error fetching earnings data:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to fetch earnings data'
			);
		}
	},

	/**
	 * Get recent bookings
	 * @param {string} userId - User ID
	 * @param {number} limit - Number of bookings to fetch
	 * @returns {Promise<Array>} Recent bookings
	 */
	async getRecentBookings(userId, limit = 5) {
		try {
			const response = await apiClient.get(
				`/api/dashboard/${userId}/bookings/recent`,
				{
					params: { limit },
				}
			);
			return response.data;
		} catch (error) {
			console.error('Error fetching recent bookings:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to fetch recent bookings'
			);
		}
	},

	/**
	 * Get today's schedule
	 * @param {string} userId - User ID
	 * @returns {Promise<Array>} Today's schedule
	 */
	async getTodaySchedule(userId) {
		try {
			const response = await apiClient.get(
				`/api/dashboard/${userId}/schedule/today`
			);
			return response.data;
		} catch (error) {
			console.error('Error fetching today schedule:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to fetch today schedule'
			);
		}
	},

	/**
	 * Get recent reviews
	 * @param {string} userId - User ID
	 * @param {number} limit - Number of reviews to fetch
	 * @returns {Promise<Array>} Recent reviews
	 */
	async getRecentReviews(userId, limit = 3) {
		try {
			const response = await apiClient.get(
				`/api/dashboard/${userId}/reviews/recent`,
				{
					params: { limit },
				}
			);
			return response.data;
		} catch (error) {
			console.error('Error fetching recent reviews:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to fetch recent reviews'
			);
		}
	},

	/**
	 * Get all bookings with filters
	 * @param {string} userId - User ID
	 * @param {Object} filters - Filter options
	 * @returns {Promise<Object>} Bookings with pagination
	 */
	async getAllBookings(userId, filters = {}) {
		try {
			const response = await apiClient.get(`/api/bookings/${userId}`, {
				params: filters,
			});
			return response.data;
		} catch (error) {
			console.error('Error fetching all bookings:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to fetch bookings'
			);
		}
	},

	/**
	 * Get booking details by ID
	 * @param {string} userId - User ID
	 * @param {string} bookingId - Booking ID
	 * @returns {Promise<Object>} Booking details
	 */
	async getBookingDetails(userId, bookingId) {
		try {
			const response = await apiClient.get(
				`/api/bookings/${userId}/${bookingId}`
			);
			return response.data;
		} catch (error) {
			console.error('Error fetching booking details:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to fetch booking details'
			);
		}
	},

	/**
	 * Update booking status
	 * @param {string} userId - User ID
	 * @param {string} bookingId - Booking ID
	 * @param {string} status - New status
	 * @returns {Promise<Object>} Updated booking
	 */
	async updateBookingStatus(userId, bookingId, status) {
		try {
			const response = await apiClient.patch(
				`/api/bookings/${userId}/${bookingId}/status`,
				{ status }
			);
			return response.data;
		} catch (error) {
			console.error('Error updating booking status:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to update booking status'
			);
		}
	},

	/**
	 * Get all reviews
	 * @param {string} userId - User ID
	 * @param {Object} params - Query parameters
	 * @returns {Promise<Object>} Reviews with pagination
	 */
	async getAllReviews(userId, params = {}) {
		try {
			const response = await apiClient.get(`/api/reviews/${userId}`, {
				params,
			});
			return response.data;
		} catch (error) {
			console.error('Error fetching reviews:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to fetch reviews'
			);
		}
	},

	/**
	 * Reply to a review
	 * @param {string} userId - User ID
	 * @param {string} reviewId - Review ID
	 * @param {string} reply - Reply text
	 * @returns {Promise<Object>} Updated review
	 */
	async replyToReview(userId, reviewId, reply) {
		try {
			const response = await apiClient.post(
				`/api/reviews/${userId}/${reviewId}/reply`,
				{ reply }
			);
			return response.data;
		} catch (error) {
			console.error('Error replying to review:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to reply to review'
			);
		}
	},

	/**
	 * Get analytics data
	 * @param {string} userId - User ID
	 * @param {Object} params - Query parameters
	 * @returns {Promise<Object>} Analytics data
	 */
	async getAnalytics(userId, params = {}) {
		try {
			const response = await apiClient.get(
				`/api/dashboard/${userId}/analytics`,
				{
					params,
				}
			);
			return response.data;
		} catch (error) {
			console.error('Error fetching analytics:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to fetch analytics'
			);
		}
	},

	/**
	 * Export earnings report
	 * @param {string} userId - User ID
	 * @param {Object} params - Export parameters
	 * @returns {Promise<Blob>} Report file
	 */
	async exportEarningsReport(userId, params = {}) {
		try {
			const response = await apiClient.get(
				`/api/dashboard/${userId}/earnings/export`,
				{
					params,
					responseType: 'blob',
				}
			);
			return response.data;
		} catch (error) {
			console.error('Error exporting earnings report:', error);
			throw new Error(
				error.response?.data?.message || 'Failed to export report'
			);
		}
	},
};

// ============================================
// Example API Response Formats
// ============================================

/**
 * Stats Response Format:
 * {
 *   totalBookings: 156,
 *   bookingsChange: 12,
 *   completedJobs: 142,
 *   completedChange: 8,
 *   totalEarnings: 125000,
 *   earningsChange: 15,
 *   averageRating: 4.8,
 *   ratingChange: 0.2,
 *   activeBookings: 5,
 *   responseRate: 95,
 *   completionRate: 91,
 *   monthlyEarnings: 15000,
 *   isTopPerformer: true,
 *   performancePercentile: 10,
 *   maxEarnings: 20000
 * }
 */

/**
 * Earnings Response Format:
 * [
 *   { month: 'January', amount: 12000 },
 *   { month: 'February', amount: 15000 },
 *   { month: 'March', amount: 13500 },
 *   ...
 * ]
 */

/**
 * Booking Response Format:
 * {
 *   id: 'booking_123',
 *   customer: 'John Doe',
 *   service: 'Lawn Mowing',
 *   date: '2024-01-15',
 *   time: '10:00 AM',
 *   amount: 1500,
 *   status: 'confirmed', // pending, confirmed, in_progress, completed, cancelled
 *   location: '123 Main St, Lahore',
 *   customerPhone: '+92 300 1234567',
 *   notes: 'Please bring your own equipment'
 * }
 */

/**
 * Schedule Response Format:
 * {
 *   id: 'schedule_123',
 *   customer: 'Jane Smith',
 *   service: 'Garden Design',
 *   time: '2:00 PM',
 *   location: '456 Park Ave, Lahore',
 *   duration: 120, // minutes
 *   status: 'confirmed',
 *   customerPhone: '+92 300 9876543'
 * }
 */

/**
 * Review Response Format:
 * {
 *   id: 'review_123',
 *   customer: 'Sarah Johnson',
 *   rating: 5,
 *   comment: 'Excellent service! Very professional and thorough.',
 *   date: '2024-01-10',
 *   serviceType: 'Lawn Mowing',
 *   reply: null // or string if provider has replied
 * }
 */
