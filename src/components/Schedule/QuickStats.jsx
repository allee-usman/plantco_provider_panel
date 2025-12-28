import { Calendar, CheckCircle, Clock, DollarSign } from 'lucide-react';
import { bookings } from '../../constants/mock.data';
import { getBookingsForDate } from '../../utils/booking.utils';

export default function QuickStats({ currentDate, weekDates }) {
	return (
		<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
			<div className="bg-white rounded-lg p-4 border border-gray-200">
				<div className="flex items-center justify-between">
					<div>
						<p className="text-sm text-gray-600 mb-1">Today's Bookings</p>
						<p className="text-2xl font-bold text-gray-900">
							{getBookingsForDate(new Date()).length}
						</p>
					</div>
					<div className="p-3 bg-blue-50 rounded-lg">
						<Calendar size={24} className="text-blue-600" />
					</div>
				</div>
			</div>

			<div className="bg-white rounded-lg p-4 border border-gray-200">
				<div className="flex items-center justify-between">
					<div>
						<p className="text-sm text-gray-600 mb-1">This Week</p>
						<p className="text-2xl font-bold text-gray-900">
							{
								bookings.filter((b) => {
									const bDate = new Date(b.date);
									return weekDates.some(
										(d) => d.toDateString() === bDate.toDateString()
									);
								}).length
							}
						</p>
					</div>
					<div className="p-3 bg-green-50 rounded-lg">
						<CheckCircle size={24} className="text-green-600" />
					</div>
				</div>
			</div>

			<div className="bg-white rounded-lg p-4 border border-gray-200">
				<div className="flex items-center justify-between">
					<div>
						<p className="text-sm text-gray-600 mb-1">Pending</p>
						<p className="text-2xl font-bold text-gray-900">
							{bookings.filter((b) => b.status === 'pending').length}
						</p>
					</div>
					<div className="p-3 bg-yellow-50 rounded-lg">
						<Clock size={24} className="text-yellow-600" />
					</div>
				</div>
			</div>

			<div className="bg-white rounded-lg p-4 border border-gray-200">
				<div className="flex items-center justify-between">
					<div>
						<p className="text-sm text-gray-600 mb-1">Revenue Today</p>
						<p className="text-2xl font-bold text-gray-900">
							₨
							{getBookingsForDate(new Date()).reduce(
								(sum, b) => sum + b.amount,
								0
							)}
						</p>
					</div>
					<div className="p-3 bg-purple-50 rounded-lg">
						<DollarSign size={24} className="text-purple-600" />
					</div>
				</div>
			</div>
		</div>
	);
}
