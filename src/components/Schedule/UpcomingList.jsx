import { Calendar, Clock, DollarSign } from 'lucide-react';
import { bookings } from '../../constants/mock.data';
import StatusBadge from '../StatusBadge';
const UpcomingList = ({ setSelectedBooking }) => {
	const upcomingBookings = bookings
		.filter((b) => b.status === 'confirmed' || b.status === 'pending')
		.sort((a, b) => {
			if (a.date !== b.date) return new Date(a.date) - new Date(b.date);
			return a.startTime.localeCompare(b.startTime);
		})
		.slice(0, 5);

	return (
		<div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
			<h3 className="text-lg font-bold text-gray-900 mb-4">
				Upcoming Bookings
			</h3>
			<div className="space-y-3">
				{upcomingBookings.map((booking) => (
					<button
						key={booking.id}
						onClick={() => setSelectedBooking(booking)}
						className="w-full p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-left"
					>
						<div className="flex items-start justify-between mb-2">
							<div className="flex items-center gap-3">
								<img
									src={booking.customer.avatar}
									alt={booking.customer.name}
									className="w-10 h-10 rounded-full"
								/>
								<div>
									<h4 className="font-bold text-gray-900">
										{booking.customer.name}
									</h4>
									<p className="text-sm text-gray-600">{booking.service}</p>
								</div>
							</div>
							<StatusBadge status={booking.status} />
						</div>
						<div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
							<div className="flex items-center gap-1">
								<Calendar size={14} />
								{new Date(booking.date).toLocaleDateString()}
							</div>
							<div className="flex items-center gap-1">
								<Clock size={14} />
								{booking.startTime} - {booking.endTime}
							</div>
							<div className="flex items-center gap-1">
								<DollarSign size={14} />₨{booking.amount}
							</div>
						</div>
					</button>
				))}
			</div>
		</div>
	);
};
export default UpcomingList;
