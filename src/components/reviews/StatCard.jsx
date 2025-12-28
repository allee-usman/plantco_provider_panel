import { TrendingUp } from 'lucide-react';

export default function StatCard({
	icon: Icon,
	label,
	value,
	subValue,
	color = 'blue',
	trend,
}) {
	return (
		<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
			<div className="flex items-start justify-between mb-4">
				<div className={`p-3 rounded-lg bg-${color}-50`}>
					<Icon size={24} className={`text-${color}-600`} />
				</div>
				{trend && (
					<div
						className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
							trend > 0 ? 'bg-lime-50 text-lime-700' : 'bg-red-50 text-red-700'
						}`}
					>
						{trend > 0 ? (
							<TrendingUp size={14} />
						) : (
							<ArrowDownRight size={14} />
						)}
						{Math.abs(trend)}%
					</div>
				)}
			</div>
			<h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
			<p className="text-sm text-gray-600 font-medium">{label}</p>
			{subValue && <p className="text-xs text-gray-500 mt-1">{subValue}</p>}
		</div>
	);
}
