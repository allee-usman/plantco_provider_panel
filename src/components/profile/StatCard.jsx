const StatCard = ({ icon: Icon, label, value, color = 'blue' }) => (
	<div className="bg-white rounded-lg p-4 border border-gray-200">
		<div className="flex items-center gap-3">
			<div className={`p-2 rounded-lg bg-${color}-50`}>
				<Icon size={20} className={`text-${color}-600`} />
			</div>
			<div>
				<p className="text-2xl font-bold text-gray-900">{value}</p>
				<p className="text-sm text-gray-600">{label}</p>
			</div>
		</div>
	</div>
);
export default StatCard;
