import TimeSlot from './TimeSlot';

export default function DayView({ currentDate, setSelectedBooking }) {
	const hours = Array.from({ length: 14 }, (_, i) => i + 6);

	return (
		<div className="bg-white rounded-xl shadow-sm border overflow-hidden">
			<div className="grid grid-cols-[80px,1fr]">
				<div className="border-r bg-gray-50">
					<div className="h-16 border-b flex items-center justify-center font-bold">
						Time
					</div>

					{hours.map((hour) => (
						<div key={hour} className="h-20 border-t flex justify-center pt-2">
							<span className="text-sm text-gray-600 font-medium">
								{hour < 12
									? `${hour} AM`
									: hour === 12
									? '12 PM'
									: `${hour - 12} PM`}
							</span>
						</div>
					))}
				</div>

				<div>
					<div className="h-16 border-b bg-gray-50 flex items-center justify-center">
						<h3 className="font-bold">
							{currentDate.toLocaleDateString('en-US', {
								weekday: 'long',
								month: 'long',
								day: 'numeric',
							})}
						</h3>
					</div>

					{hours.map((hour) => (
						<TimeSlot
							key={hour}
							hour={hour}
							currentDate={currentDate}
							setSelectedBooking={setSelectedBooking}
						/>
					))}
				</div>
			</div>
		</div>
	);
}
