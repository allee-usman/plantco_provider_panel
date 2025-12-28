import { CheckCircle, Flag, MoreVertical, Reply, ThumbsUp } from 'lucide-react';
import StarRating from './StarRating';

export default function ReviewCard({ review, setShowReplyModal }) {
	return (
		<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
			{/* Header */}
			<div className="flex items-start justify-between mb-4">
				<div className="flex items-start gap-3">
					<img
						src={review.customer.avatar}
						alt={review.customer.name}
						className="w-12 h-12 rounded-full object-cover"
					/>
					<div>
						<div className="flex items-center gap-2 mb-1">
							<h4 className="font-bold text-gray-900">
								{review.customer.name}
							</h4>
							{review.customer.verified && (
								<CheckCircle size={16} className="text-lime-500" />
							)}
						</div>
						<StarRating rating={review.rating} size={14} />
						<div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
							<span>{new Date(review.date).toLocaleDateString()}</span>
							<span>•</span>
							<span>{review.service}</span>
						</div>
					</div>
				</div>
				<button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
					<MoreVertical size={18} className="text-gray-400" />
				</button>
			</div>

			{/* Comment */}
			<p className="text-gray-700 mb-4 leading-relaxed">{review.comment}</p>

			{/* Images */}
			{review.images.length > 0 && (
				<div className="flex gap-2 mb-4">
					{review.images.map((img, idx) => (
						<img
							key={idx}
							src={img}
							alt={`Review ${idx + 1}`}
							className="w-24 h-24 rounded-lg object-cover cursor-pointer hover:opacity-90 transition-opacity"
						/>
					))}
				</div>
			)}

			{/* Actions */}
			<div className="flex items-center justify-between pt-4 border-t border-gray-200">
				<div className="flex items-center gap-4">
					<button className="flex items-center gap-1 text-gray-600 hover:text-lime-600 transition-colors">
						<ThumbsUp size={18} />
						<span className="text-sm font-medium">{review.helpful}</span>
					</button>
					<button className="flex items-center gap-1 text-gray-600 hover:text-red-500 transition-colors">
						<Flag size={18} />
						<span className="text-sm font-medium">Report</span>
					</button>
				</div>
				{!review.replied ? (
					<button
						onClick={() => setShowReplyModal(review)}
						className="flex items-center gap-2 px-4 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700 font-medium transition-colors"
					>
						<Reply size={16} />
						Reply
					</button>
				) : (
					<span className="flex items-center gap-1 text-lime-600 text-sm font-medium">
						<CheckCircle size={16} />
						Replied
					</span>
				)}
			</div>

			{/* Reply */}
			{review.replied && review.reply && (
				<div className="mt-4 p-4 bg-lime-50 border-l-4 border-lime-500 rounded-r-lg">
					<div className="flex items-center gap-2 mb-2">
						<Reply size={16} className="text-lime-600" />
						<span className="text-sm font-bold text-gray-900">Your Reply</span>
						<span className="text-xs text-gray-500">
							{new Date(review.reply.date).toLocaleDateString()}
						</span>
					</div>
					<p className="text-sm text-gray-700">{review.reply.text}</p>
				</div>
			)}
		</div>
	);
}
