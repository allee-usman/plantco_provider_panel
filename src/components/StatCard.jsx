//components/StatCard.jsx
import React from 'react';
import { TrendingUp } from 'lucide-react';
export const StatCard = ({ icon: Icon, label, value, change, trend }) => (
	<div className="bg-white rounded-xl px-4 py-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
		<div className="flex items-start justify-between">
			<div className="flex-1">
				<p className="text-gray-600 text-sm font-medium mb-1">{label}</p>
				<h3 className="text-2xl font-bold text-gray-900 mb-2">{value}</h3>
			</div>
			<div
				className={`p-3 rounded-lg ${
					trend === 'up'
						? 'bg-lime-50'
						: trend === 'down'
						? 'bg-red-50'
						: 'bg-blue-50'
				}`}
			>
				<Icon
					size={24}
					className={`${
						trend === 'up'
							? 'text-lime-600'
							: trend === 'down'
							? 'text-red-600'
							: 'text-blue-600'
					}`}
				/>
			</div>
		</div>
		{change && (
			<div
				className={`flex flex-1 items-center text-sm ${
					trend === 'up' ? 'text-emerald-600' : 'text-red-600'
				}`}
			>
				<TrendingUp
					size={16}
					className={trend === 'down' ? 'rotate-180' : ''}
				/>
				<span className="ml-1">{change}% vs last month</span>
			</div>
		)}
	</div>
);

export default StatCard;
