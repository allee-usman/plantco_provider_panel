// hooks/useNotification.js
import { useState, useCallback } from 'react';

/**
 * Custom hook for managing notifications
 *
 * @returns {Object} Notification state and methods
 */
export const useNotification = () => {
	const [notifications, setNotifications] = useState([]);

	/**
	 * Show a notification
	 * @param {string} message - Notification message
	 * @param {string} type - Type: success, error, warning, info
	 * @param {number} duration - Auto-dismiss duration (ms), 0 for no auto-dismiss
	 * @returns {string} Notification ID
	 */
	const showNotification = useCallback(
		(message, type = 'info', duration = 3000) => {
			const id = Date.now().toString() + Math.random().toString(36);

			const notification = {
				id,
				message,
				type,
				timestamp: new Date(),
			};

			setNotifications((prev) => [...prev, notification]);

			// Auto-dismiss if duration is set
			if (duration > 0) {
				setTimeout(() => {
					removeNotification(id);
				}, duration);
			}

			return id;
		},
		[]
	);

	/**
	 * Show success notification
	 * @param {string} message - Success message
	 * @param {number} duration - Duration in ms
	 */
	const showSuccess = useCallback(
		(message, duration = 3000) => {
			return showNotification(message, 'success', duration);
		},
		[showNotification]
	);

	/**
	 * Show error notification
	 * @param {string} message - Error message
	 * @param {number} duration - Duration in ms
	 */
	const showError = useCallback(
		(message, duration = 5000) => {
			return showNotification(message, 'error', duration);
		},
		[showNotification]
	);

	/**
	 * Show warning notification
	 * @param {string} message - Warning message
	 * @param {number} duration - Duration in ms
	 */
	const showWarning = useCallback(
		(message, duration = 4000) => {
			return showNotification(message, 'warning', duration);
		},
		[showNotification]
	);

	/**
	 * Show info notification
	 * @param {string} message - Info message
	 * @param {number} duration - Duration in ms
	 */
	const showInfo = useCallback(
		(message, duration = 3000) => {
			return showNotification(message, 'info', duration);
		},
		[showNotification]
	);

	/**
	 * Remove a notification by ID
	 * @param {string} id - Notification ID
	 */
	const removeNotification = useCallback((id) => {
		setNotifications((prev) => prev.filter((n) => n.id !== id));
	}, []);

	/**
	 * Clear all notifications
	 */
	const clearAll = useCallback(() => {
		setNotifications([]);
	}, []);

	/**
	 * Get notification count
	 */
	const count = notifications.length;

	/**
	 * Check if there are any notifications
	 */
	const hasNotifications = notifications.length > 0;

	return {
		// State
		notifications,
		count,
		hasNotifications,

		// Methods
		showNotification,
		showSuccess,
		showError,
		showWarning,
		showInfo,
		removeNotification,
		clearAll,
	};
};
