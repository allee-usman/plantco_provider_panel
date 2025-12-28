// src/components/profile/AvailabilitySection.jsx
const AvailabilitySection = ({ formData, isEditing, onChange }) => {
	const toggleWorkingDay = (day) => {
		if (!isEditing) return;

		const currentDays = formData?.availability?.workingDays || [];
		const newDays = currentDays.includes(day)
			? currentDays.filter((d) => d !== day)
			: [...currentDays, day];

		onChange('availability', {
			...formData.availability,
			workingDays: newDays,
		});
	};

	const handleTimeChange = (field, value) => {
		onChange('availability', {
			...formData.availability,
			workingHours: {
				...formData.availability.workingHours,
				[field]: value,
			},
		});
	};

	return (
		<div className="space-y-6">
			<h2 className="text-2xl font-bold text-gray-900 mb-6">
				Availability Settings
			</h2>

			<div>
				<label className="block text-sm font-medium text-gray-700 mb-2">
					Current Status
				</label>
				<select
					value={formData?.availability?.status || 'available'}
					disabled={!isEditing}
					className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
					onChange={(e) =>
						onChange('availability', {
							...formData.availability,
							status: e.target.value,
						})
					}
				>
					<option value="available">Available for Work</option>
					<option value="busy">Busy</option>
					<option value="on_leave">On Leave</option>
				</select>
			</div>

			<div>
				<label className="block text-sm font-medium text-gray-700 mb-3">
					Working Days
				</label>
				<div className="grid grid-cols-2 md:grid-cols-4 gap-3">
					{[
						'monday',
						'tuesday',
						'wednesday',
						'thursday',
						'friday',
						'saturday',
						'sunday',
					].map((day) => (
						<label
							key={day}
							className={`flex items-center gap-2 p-3 border-2 rounded-lg cursor-pointer transition-colors ${
								formData?.availability?.workingDays?.includes(day)
									? 'border-lime-500 bg-lime-50'
									: 'border-gray-200'
							} ${!isEditing ? 'pointer-events-none opacity-75' : ''}`}
						>
							<input
								type="checkbox"
								checked={
									formData?.availability?.workingDays?.includes(day) || false
								}
								disabled={!isEditing}
								onChange={() => toggleWorkingDay(day)}
								className="w-4 h-4 text-lime-600 rounded focus:ring-lime-500"
							/>
							<span className="text-sm font-medium text-gray-700 capitalize">
								{day}
							</span>
						</label>
					))}
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Start Time
					</label>
					<input
						type="time"
						value={formData?.availability?.workingHours?.start || '09:00'}
						disabled={!isEditing}
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
						onChange={(e) => handleTimeChange('start', e.target.value)}
					/>
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						End Time
					</label>
					<input
						type="time"
						value={formData?.availability?.workingHours?.end || '17:00'}
						disabled={!isEditing}
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
						onChange={(e) => handleTimeChange('end', e.target.value)}
					/>
				</div>
			</div>
		</div>
	);
};

export default AvailabilitySection;
