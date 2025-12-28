import { Download, Plus, XCircle } from 'lucide-react';

export default function HeaderActions({ setShowAddTimeOff }) {
	return (
		<div className="flex items-center justify-between">
			<div>
				<h1 className="text-3xl font-bold text-gray-900">
					Schedule & Calendar
				</h1>
				<p className="text-gray-600 mt-1">
					Manage your bookings and availability
				</p>
			</div>
			<div className="flex items-center gap-3">
				<button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
					<Download size={18} />
					Export
				</button>
				<button
					onClick={() => setShowAddTimeOff(true)}
					className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-medium"
				>
					<XCircle size={18} />
					Mark Time Off
				</button>
				<button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium">
					<Plus size={18} />
					Add Booking
				</button>
			</div>
		</div>
	);
}
