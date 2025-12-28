import { bookings } from '../constants/mock.data';

export const getBookingsForDate = (date) => {
	const dateStr = date.toISOString().split('T')[0];
	return bookings.filter((b) => b.date === dateStr);
};
