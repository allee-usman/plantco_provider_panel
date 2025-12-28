import { Star } from 'lucide-react';

export default function StarRating({ rating, size = 16, showNumber = false }) {
	return (
		<div className="flex items-center gap-1">
			{[1, 2, 3, 4, 5].map((star) => (
				<Star
					key={star}
					size={size}
					className={
						star <= rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'
					}
				/>
			))}
			{showNumber && (
				<span className="ml-1 text-sm font-bold text-gray-900">
					{rating.toFixed(1)}
				</span>
			)}
		</div>
	);
}
