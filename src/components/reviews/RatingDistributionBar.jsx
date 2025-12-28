import { Star } from 'lucide-react';

const RatingDistributionBar = ({ stars, count, total }) => {
	const percentage = (count / total) * 100;
	return (
		<div className="flex items-center gap-3">
			<div className="flex items-center gap-1 w-16">
				<span className="text-sm font-medium text-gray-700">{stars}</span>
				<Star size={14} className="text-yellow-500 fill-yellow-500" />
			</div>
			<div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
				<div
					className="bg-linear-to-r from-yellow-400 to-yellow-500 h-3 rounded-full transition-all"
					style={{ width: `${percentage}%` }}
				/>
			</div>
			<span className="text-sm font-medium text-gray-700 w-12 text-right">
				{count}
			</span>
		</div>
	);
};

export default RatingDistributionBar;
