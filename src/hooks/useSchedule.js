import { useState } from 'react';

export const useSchedule = () => {
	const [currentDate, setCurrentDate] = useState(new Date(2024, 11, 10));
	const [viewMode, setViewMode] = useState('week');
	const [selectedBooking, setSelectedBooking] = useState(null);
	const [showAddTimeOff, setShowAddTimeOff] = useState(false);

	const navigateDate = (direction) => {
		const newDate = new Date(currentDate);

		if (viewMode === 'day') newDate.setDate(newDate.getDate() + direction);
		else if (viewMode === 'week')
			newDate.setDate(newDate.getDate() + direction * 7);

		setCurrentDate(newDate);
	};

	return {
		currentDate,
		setCurrentDate,
		viewMode,
		setViewMode,
		selectedBooking,
		setSelectedBooking,
		showAddTimeOff,
		setShowAddTimeOff,
		navigateDate,
	};
};
