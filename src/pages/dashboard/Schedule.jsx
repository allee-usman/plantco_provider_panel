import React, { useState } from 'react';
import {
	Calendar,
	Clock,
	MapPin,
	User,
	Phone,
	DollarSign,
	ChevronLeft,
	ChevronRight,
	Plus,
	Filter,
	Search,
	CheckCircle,
	XCircle,
	AlertCircle,
	Edit2,
	Trash2,
	Navigation,
	MessageCircle,
	MoreVertical,
	Eye,
	RefreshCw,
	Download,
	Bell,
	Settings as SettingsIcon,
} from 'lucide-react';
import { bookings, months } from '../../constants/mock.data';
import HeaderActions from '../../components/Schedule/HeaderActions';
import QuickStats from '../../components/Schedule/QuickStats';
import DayView from '../../components/Schedule/DayView';
import WeekView from '../../components/Schedule/WeekView';
import UpcomingList from '../../components/Schedule/UpcomingList';

const ScheduleScreen = () => {
	const [currentDate, setCurrentDate] = useState(new Date(2024, 11, 10)); // Dec 10, 2024
	const [viewMode, setViewMode] = useState('week'); // 'day', 'week', 'month'
	const [selectedBooking, setSelectedBooking] = useState(null);
	const [showAddTimeOff, setShowAddTimeOff] = useState(false);

	const getWeekDates = (date) => {
		const start = new Date(date);
		start.setDate(start.getDate() - start.getDay());
		return Array.from({ length: 7 }, (_, i) => {
			const d = new Date(start);
			d.setDate(start.getDate() + i);
			return d;
		});
	};

	const weekDates = getWeekDates(currentDate);

	const TimeSlot = ({ hour }) => {
		const currentDateStr = currentDate.toISOString().split('T')[0];
		const slotBookings = bookings.filter((b) => {
			if (b.date !== currentDateStr) return false;
			const startHour = parseInt(b.startTime.split(':')[0]);
			return startHour === hour;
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
	};

	// const DayView = () => {
	// 	const hours = Array.from({ length: 14 }, (_, i) => i + 6); // 6 AM to 8 PM

	// 	return (
	// 		<div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
	// 			<div className="grid grid-cols-[80px,1fr]">
	// 				{/* Time labels */}
	// 				<div className="border-r border-gray-200">
	// 					<div className="h-16 border-b border-gray-200 bg-gray-50 flex items-center justify-center font-bold text-gray-700">
	// 						Time
	// 					</div>
	// 					{hours.map((hour) => (
	// 						<div
	// 							key={hour}
	// 							className="h-20 border-t border-gray-200 flex items-start justify-center pt-2"
	// 						>
	// 							<span className="text-sm font-medium text-gray-600">
	// 								{hour === 0
	// 									? '12 AM'
	// 									: hour < 12
	// 									? `${hour} AM`
	// 									: hour === 12
	// 									? '12 PM'
	// 									: `${hour - 12} PM`}
	// 							</span>
	// 						</div>
	// 					))}
	// 				</div>

	// 				{/* Schedule column */}
	// 				<div>
	// 					<div className="h-16 border-b border-gray-200 bg-gray-50 flex items-center justify-center">
	// 						<h3 className="font-bold text-gray-900">
	// 							{currentDate.toLocaleDateString('en-US', {
	// 								weekday: 'long',
	// 								month: 'long',
	// 								day: 'numeric',
	// 							})}
	// 						</h3>
	// 					</div>
	// 					{hours.map((hour) => (
	// 						<TimeSlot key={hour} hour={hour} />
	// 					))}
	// 				</div>
	// 			</div>
	// 		</div>
	// 	);
	// };

	// const WeekView = () => {
	// 	return (
	// 		<div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
	// 			<div className="grid grid-cols-8 border-b border-gray-200">
	// 				<div className="p-4 bg-gray-50 border-r border-gray-200">
	// 					<span className="text-sm font-bold text-gray-700">Time</span>
	// 				</div>
	// 				{weekDates.map((date, idx) => {
	// 					const isToday = date.toDateString() === new Date().toDateString();
	// 					const dateBookings = getBookingsForDate(date);
	// 					const hasTimeOff = timeOffDays.some(
	// 						(t) => t.date === date.toISOString().split('T')[0]
	// 					);

	// 					return (
	// 						<div
	// 							key={idx}
	// 							className={`p-4 border-r border-gray-200 ${
	// 								isToday ? 'bg-green-50' : 'bg-gray-50'
	// 							} ${hasTimeOff ? 'opacity-50' : ''}`}
	// 						>
	// 							<div className="text-center">
	// 								<p className="text-xs font-medium text-gray-600">
	// 									{weekDays[date.getDay()]}
	// 								</p>
	// 								<p
	// 									className={`text-lg font-bold ${
	// 										isToday ? 'text-green-600' : 'text-gray-900'
	// 									}`}
	// 								>
	// 									{date.getDate()}
	// 								</p>
	// 								{dateBookings.length > 0 && (
	// 									<span className="inline-block mt-1 w-2 h-2 bg-green-500 rounded-full" />
	// 								)}
	// 								{hasTimeOff && (
	// 									<p className="text-xs text-red-600 mt-1">Day Off</p>
	// 								)}
	// 							</div>
	// 						</div>
	// 					);
	// 				})}
	// 			</div>

	// 			<div className="max-h-[600px] overflow-y-auto">
	// 				{Array.from({ length: 14 }, (_, i) => i + 6).map((hour) => (
	// 					<div
	// 						key={hour}
	// 						className="grid grid-cols-8 border-b border-gray-200"
	// 					>
	// 						<div className="p-2 border-r border-gray-200 bg-gray-50">
	// 							<span className="text-xs font-medium text-gray-600">
	// 								{hour === 0
	// 									? '12 AM'
	// 									: hour < 12
	// 									? `${hour} AM`
	// 									: hour === 12
	// 									? '12 PM'
	// 									: `${hour - 12} PM`}
	// 							</span>
	// 						</div>
	// 						{weekDates.map((date, idx) => {
	// 							const dateStr = date.toISOString().split('T')[0];
	// 							const slotBookings = bookings.filter((b) => {
	// 								if (b.date !== dateStr) return false;
	// 								const startHour = parseInt(b.startTime.split(':')[0]);
	// 								return startHour === hour;
	// 							});

	// 							return (
	// 								<div
	// 									key={idx}
	// 									className="border-r border-gray-200 h-16 relative p-1"
	// 								>
	// 									{slotBookings.map((booking) => (
	// 										<button
	// 											key={booking.id}
	// 											onClick={() => setSelectedBooking(booking)}
	// 											className={`absolute inset-1 rounded text-left p-1 hover:shadow-md transition-all overflow-hidden ${
	// 												booking.status === 'confirmed'
	// 													? 'bg-green-100 border-l-2 border-green-500'
	// 													: booking.status === 'pending'
	// 													? 'bg-yellow-100 border-l-2 border-yellow-500'
	// 													: booking.status === 'in_progress'
	// 													? 'bg-blue-100 border-l-2 border-blue-500'
	// 													: 'bg-gray-100 border-l-2 border-gray-500'
	// 											}`}
	// 										>
	// 											<p className="text-xs font-bold text-gray-900 truncate">
	// 												{booking.customer.name}
	// 											</p>
	// 											<p className="text-xs text-gray-600 truncate">
	// 												{booking.service}
	// 											</p>
	// 										</button>
	// 									))}
	// 								</div>
	// 							);
	// 						})}
	// 					</div>
	// 				))}
	// 			</div>
	// 		</div>
	// 	);
	// };

	const navigateDate = (direction) => {
		const newDate = new Date(currentDate);
		if (viewMode === 'day') {
			newDate.setDate(newDate.getDate() + direction);
		} else if (viewMode === 'week') {
			newDate.setDate(newDate.getDate() + direction * 7);
		}
		setCurrentDate(newDate);
	};

	return (
		<div className="min-h-screen bg-gray-50 p-6">
			<div className="max-w-7xl mx-auto space-y-6">
				{/* Header */}
				<HeaderActions setShowAddTimeOff={() => {}} />

				{/* Quick Stats */}
				<QuickStats currentDate={currentDate} weekDates={weekDates} />

				{/* Calendar Controls */}
				<div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-4">
							<button
								onClick={() => setCurrentDate(new Date())}
								className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium"
							>
								Today
							</button>
							<div className="flex items-center gap-2">
								<button
									onClick={() => navigateDate(-1)}
									className="p-2 hover:bg-gray-100 rounded-lg"
								>
									<ChevronLeft size={20} />
								</button>
								<h2 className="text-xl font-bold text-gray-900 min-w-[200px] text-center">
									{viewMode === 'day'
										? currentDate.toLocaleDateString('en-US', {
												month: 'long',
												day: 'numeric',
												year: 'numeric',
										  })
										: `${
												months[weekDates[0].getMonth()]
										  } ${weekDates[0].getDate()} - ${
												months[weekDates[6].getMonth()]
										  } ${weekDates[6].getDate()}, ${weekDates[0].getFullYear()}`}
								</h2>
								<button
									onClick={() => navigateDate(1)}
									className="p-2 hover:bg-gray-100 rounded-lg"
								>
									<ChevronRight size={20} />
								</button>
							</div>
						</div>

						<div className="flex items-center gap-2">
							<div className="flex bg-gray-100 rounded-lg p-1">
								<button
									onClick={() => setViewMode('day')}
									className={`px-4 py-2 rounded-lg font-medium transition-colors ${
										viewMode === 'day'
											? 'bg-white text-gray-900 shadow-sm'
											: 'text-gray-600'
									}`}
								>
									Day
								</button>
								<button
									onClick={() => setViewMode('week')}
									className={`px-4 py-2 rounded-lg font-medium transition-colors ${
										viewMode === 'week'
											? 'bg-white text-gray-900 shadow-sm'
											: 'text-gray-600'
									}`}
								>
									Week
								</button>
							</div>
							<button className="p-2 hover:bg-gray-100 rounded-lg">
								<Filter size={20} className="text-gray-600" />
							</button>
							<button className="p-2 hover:bg-gray-100 rounded-lg">
								<RefreshCw size={20} className="text-gray-600" />
							</button>
						</div>
					</div>
				</div>

				{/* Calendar View */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
					<div className="lg:col-span-2">
						{viewMode === 'day' ? (
							<DayView
								currentDate={currentDate}
								setSelectedBooking={setSelectedBooking}
							/>
						) : (
							<WeekView
								weekDates={weekDates}
								setSelectedBooking={setSelectedBooking}
							/>
						)}
					</div>
					<div>
						<UpcomingList setSelectedBooking={setSelectedBooking} />
					</div>
				</div>
			</div>

			{/* Booking Details Modal */}
			{selectedBooking && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
					<div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
						<div className="p-6 border-b border-gray-200 flex items-center justify-between">
							<h3 className="text-xl font-bold text-gray-900">
								Booking Details
							</h3>
							<button
								onClick={() => setSelectedBooking(null)}
								className="p-2 hover:bg-gray-100 rounded-lg"
							>
								<XCircle size={20} />
							</button>
						</div>

						<div className="p-6 space-y-6">
							{/* Customer Info */}
							<div className="flex items-start gap-4">
								<img
									src={selectedBooking.customer.avatar}
									alt={selectedBooking.customer.name}
									className="w-16 h-16 rounded-full"
								/>
								<div className="flex-1">
									<h4 className="text-lg font-bold text-gray-900">
										{selectedBooking.customer.name}
									</h4>
									<div className="flex items-center gap-2 mt-1">
										<Phone size={14} className="text-gray-400" />
										<span className="text-sm text-gray-600">
											{selectedBooking.customer.phone}
										</span>
									</div>
								</div>
								<StatusBadge status={selectedBooking.status} />
							</div>

							{/* Service Details */}
							<div className="grid grid-cols-2 gap-4">
								<div>
									<p className="text-sm text-gray-600 mb-1">Service</p>
									<p className="font-semibold text-gray-900">
										{selectedBooking.service}
									</p>
								</div>
								<div>
									<p className="text-sm text-gray-600 mb-1">Amount</p>
									<p className="font-semibold text-gray-900">
										₨{selectedBooking.amount}
									</p>
								</div>
								<div>
									<p className="text-sm text-gray-600 mb-1">Date</p>
									<p className="font-semibold text-gray-900">
										{new Date(selectedBooking.date).toLocaleDateString(
											'en-US',
											{
												weekday: 'long',
												month: 'long',
												day: 'numeric',
											}
										)}
									</p>
								</div>
								<div>
									<p className="text-sm text-gray-600 mb-1">Time</p>
									<p className="font-semibold text-gray-900">
										{selectedBooking.startTime} - {selectedBooking.endTime}
									</p>
								</div>
								<div>
									<p className="text-sm text-gray-600 mb-1">Duration</p>
									<p className="font-semibold text-gray-900">
										{selectedBooking.duration} hours
									</p>
								</div>
								<div>
									<p className="text-sm text-gray-600 mb-1">Payment Status</p>
									<span
										className={`inline-block px-2 py-1 rounded text-xs font-medium ${
											selectedBooking.paymentStatus === 'paid'
												? 'bg-green-100 text-green-800'
												: 'bg-yellow-100 text-yellow-800'
										}`}
									>
										{selectedBooking.paymentStatus === 'paid'
											? 'Paid'
											: 'Pending'}
									</span>
								</div>
							</div>

							{/* Location */}
							<div>
								<div className="flex items-center gap-2 mb-2">
									<MapPin size={16} className="text-gray-400" />
									<p className="text-sm font-semibold text-gray-900">
										Location
									</p>
								</div>
								<p className="text-sm text-gray-600 ml-6">
									{selectedBooking.location.address}
								</p>
								<button className="ml-6 mt-2 flex items-center gap-2 text-sm text-green-600 hover:text-green-700 font-medium">
									<Navigation size={14} />
									Get Directions
								</button>
							</div>

							{/* Notes */}
							{selectedBooking.notes && (
								<div>
									<p className="text-sm font-semibold text-gray-900 mb-2">
										Customer Notes
									</p>
									<p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
										{selectedBooking.notes}
									</p>
								</div>
							)}
						</div>

						<div className="p-6 border-t border-gray-200 flex gap-3">
							<button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
								<MessageCircle size={18} />
								Message Customer
							</button>
							<button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
								<Edit2 size={18} />
								Reschedule
							</button>
							{selectedBooking.status === 'pending' && (
								<button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium">
									<CheckCircle size={18} />
									Confirm
								</button>
							)}
							{selectedBooking.status === 'confirmed' && (
								<button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
									<Clock size={18} />
									Start Job
								</button>
							)}
						</div>
					</div>
				</div>
			)}

			{/* Time Off Modal */}
			{showAddTimeOff && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
					<div className="bg-white rounded-xl max-w-md w-full">
						<div className="p-6 border-b border-gray-200 flex items-center justify-between">
							<h3 className="text-xl font-bold text-gray-900">Mark Time Off</h3>
							<button
								onClick={() => setShowAddTimeOff(false)}
								className="p-2 hover:bg-gray-100 rounded-lg"
							>
								<XCircle size={20} />
							</button>
						</div>

						<div className="p-6 space-y-4">
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Date
								</label>
								<input
									type="date"
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
								/>
							</div>

							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Type
								</label>
								<select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500">
									<option value="full_day">Full Day</option>
									<option value="morning">Morning Only</option>
									<option value="afternoon">Afternoon Only</option>
								</select>
							</div>

							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Reason
								</label>
								<input
									type="text"
									placeholder="e.g., Personal Day, Vacation, etc."
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
								/>
							</div>
						</div>

						<div className="p-6 border-t border-gray-200 flex gap-3">
							<button
								onClick={() => setShowAddTimeOff(false)}
								className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
							>
								Cancel
							</button>
							<button className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-medium">
								Mark Time Off
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default ScheduleScreen;
