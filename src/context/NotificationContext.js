// context/NotificationContext.js
import React, { createContext, useState, useCallback } from 'react';
import { Check, AlertCircle, Info, AlertTriangle } from 'lucide-react';

export const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
	const [notifications, setNotifications] = useState([]);

	const removeNotification = useCallback((id) => {
		setNotifications((prev) => prev.filter((n) => n.id !== id));
	}, []);

	const showNotification = useCallback(
		(message, type = 'info', duration = 3000) => {
			const id = Date.now();
			const notification = {
				id,
				message,
				type,
			};

			setNotifications((prev) => [...prev, notification]);

			if (duration > 0) {
				setTimeout(() => {
					removeNotification(id);
				}, duration);
			}

			return id;
		},
		[removeNotification]
	);

	const value = {
		showNotification,
		removeNotification,
	};

	return (
		<NotificationContext.Provider value={value}>
			{children}
			<NotificationContainer
				notifications={notifications}
				onRemove={removeNotification}
			/>
		</NotificationContext.Provider>
	);
};
