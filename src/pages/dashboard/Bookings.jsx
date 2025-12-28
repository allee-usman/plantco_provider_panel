import React from 'react';
import StatusBadge from '../../components/StatusBadge';
import { recentBookings } from '../../constants/mock.data';

const Bookings = ({ recentBookingss }) => {
	return (
		<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
			<h2 className="text-xl font-bold text-gray-900 mb-4">All Bookings</h2>
			<div className="overflow-x-auto">
				<table className="w-full">
					<thead>
						<tr className="border-b border-gray-200">
							<th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
								Customer
							</th>
							<th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
								Service
							</th>
							<th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
								Date & Time
							</th>
							<th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
								Amount
							</th>
							<th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
								Status
							</th>
							<th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
								Actions
							</th>
						</tr>
					</thead>
					<tbody>
						{recentBookings.map((booking) => (
							<tr
								key={booking.id}
								className="border-b border-gray-100 hover:bg-gray-50"
							>
								<td className="py-4 px-4 text-sm text-gray-900">
									{booking.customer}
								</td>
								<td className="py-4 px-4 text-sm text-gray-700">
									{booking.service}
								</td>
								<td className="py-4 px-4 text-sm text-gray-700">
									{booking.date}
									<br />
									{booking.time}
								</td>
								<td className="py-4 px-4 text-sm font-semibold text-gray-900">
									Rs {booking.amount}
								</td>
								<td className="py-4 px-4">
									<StatusBadge status={booking.status} />
								</td>
								<td className="py-4 px-4">
									<button className="text-lime-600 hover:text-lime-700 text-sm font-medium">
										View Details
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
};

export default Bookings;
