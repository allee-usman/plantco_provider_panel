import { bookings, timeOffDays, weekDays } from '../../constants/mock.data';
import { getBookingsForDate } from '../../utils/booking.utils';

export default function WeekView({ weekDates, setSelectedBooking }) {
	return (
		<div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
			<div className="grid grid-cols-8 border-b border-gray-200">
				<div className="p-4 bg-gray-50 border-r border-gray-200">
					<span className="text-sm font-bold text-gray-700">Time</span>
				</div>
				{weekDates.map((date, idx) => {
					const isToday = date.toDateString() === new Date().toDateString();
					const dateBookings = getBookingsForDate(date);
					const hasTimeOff = timeOffDays.some(
						(t) => t.date === date.toISOString().split('T')[0]
					);

					return (
						<div
							key={idx}
							className={`p-4 border-r border-gray-200 ${
								isToday ? 'bg-green-50' : 'bg-gray-50'
							} ${hasTimeOff ? 'opacity-50' : ''}`}
						>
							<div className="text-center">
								<p className="text-xs font-medium text-gray-600">
									{weekDays[date.getDay()]}
								</p>
								<p
									className={`text-lg font-bold ${
										isToday ? 'text-green-600' : 'text-gray-900'
									}`}
								>
									{date.getDate()}
								</p>
								{dateBookings.length > 0 && (
									<span className="inline-block mt-1 w-2 h-2 bg-green-500 rounded-full" />
								)}
								{hasTimeOff && (
									<p className="text-xs text-red-600 mt-1">Day Off</p>
								)}
							</div>
						</div>
					);
				})}
			</div>

			<div className="max-h-[600px] overflow-y-auto">
				{Array.from({ length: 14 }, (_, i) => i + 6).map((hour) => (
					<div key={hour} className="grid grid-cols-8 border-b border-gray-200">
						<div className="p-2 border-r border-gray-200 bg-gray-50">
							<span className="text-xs font-medium text-gray-600">
								{hour === 0
									? '12 AM'
									: hour < 12
									? `${hour} AM`
									: hour === 12
									? '12 PM'
									: `${hour - 12} PM`}
							</span>
						</div>
						{weekDates.map((date, idx) => {
							const dateStr = date.toISOString().split('T')[0];
							const slotBookings = bookings.filter((b) => {
								if (b.date !== dateStr) return false;
								const startHour = parseInt(b.startTime.split(':')[0]);
								return startHour === hour;
							});

							return (
								<div
									key={idx}
									className="border-r border-gray-200 h-16 relative p-1"
								>
									{slotBookings.map((booking) => (
										<button
											key={booking.id}
											onClick={() => setSelectedBooking(booking)}
											className={`absolute inset-1 rounded text-left p-1 hover:shadow-md transition-all overflow-hidden ${
												booking.status === 'confirmed'
													? 'bg-green-100 border-l-2 border-green-500'
													: booking.status === 'pending'
													? 'bg-yellow-100 border-l-2 border-yellow-500'
													: booking.status === 'in_progress'
													? 'bg-blue-100 border-l-2 border-blue-500'
													: 'bg-gray-100 border-l-2 border-gray-500'
											}`}
										>
											<p className="text-xs font-bold text-gray-900 truncate">
												{booking.customer.name}
											</p>
											<p className="text-xs text-gray-600 truncate">
												{booking.service}
											</p>
										</button>
									))}
								</div>
							);
						})}
					</div>
				))}
			</div>
		</div>
	);
}
