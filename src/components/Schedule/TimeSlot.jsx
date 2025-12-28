import React from 'react';
import { bookings } from '../../constants/mock.data';

export default function TimeSlot({ hour, currentDate, setSelectedBooking }) {
	const currentDateStr = currentDate.toISOString().split('T')[0];

	const slotBookings = bookings.filter((b) => {
		if (b.date !== currentDateStr) return false;
		return parseInt(b.startTime.split(':')[0]) === hour;
	});

	return (
		<div className="border-t border-gray-200 h-20 relative">
			{slotBookings.map((booking) => (
				<button
					key={booking.id}
					onClick={() => setSelectedBooking(booking)}
					className={`absolute left-0 right-0 mx-1 rounded-lg p-2 text-left hover:shadow-md transition-all ${
						booking.status === 'confirmed'
							? 'bg-green-100 border-l-4 border-green-500'
							: booking.status === 'pending'
							? 'bg-yellow-100 border-l-4 border-yellow-500'
							: booking.status === 'in_progress'
							? 'bg-blue-100 border-l-4 border-blue-500'
							: 'bg-gray-100 border-l-4 border-gray-500'
					}`}
					style={{ height: `${booking.duration * 40}px` }}
				>
					<p className="text-xs font-bold text-gray-900 truncate">
						{booking.service}
					</p>
					<p className="text-xs text-gray-600 truncate">
						{booking.customer.name}
					</p>
					<p className="text-xs text-gray-500">
						{booking.startTime} - {booking.endTime}
					</p>
				</button>
			))}
		</div>
	);
}
