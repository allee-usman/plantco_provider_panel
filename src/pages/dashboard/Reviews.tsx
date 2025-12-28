import React, { useState } from 'react';
import {
	Star,
	ThumbsUp,
	MessageCircle,
	Filter,
	Search,
	TrendingUp,
	Calendar,
	User,
	Award,
	AlertCircle,
	ChevronDown,
	BarChart3,
	Heart,
	Flag,
	Reply,
	Send,
	MoreVertical,
	CheckCircle,
	XCircle,
	Clock,
	ArrowUpRight,
	ArrowDownRight,
} from 'lucide-react';
import { reviews, reviewStats } from '../../constants/mock.data';
import ReviewCard from '../../components/reviews/ReviewCard';
import StatCard from '../../components/reviews/StatCard';
import StarRating from '../../components/reviews/StarRating';
import RatingDistributionBar from '../../components/reviews/RatingDistributionBar';

const ReviewsScreen = () => {
	const [filterRating, setFilterRating] = useState('all');
	const [sortBy, setSortBy] = useState('recent');
	const [showReplyModal, setShowReplyModal] = useState(null);
	const [replyText, setReplyText] = useState('');
	const [showReportModal, setShowReportModal] = useState(null);

	const handleReply = () => {
		// API call to submit reply
		console.log('Reply submitted:', replyText);
		setShowReplyModal(null);
		setReplyText('');
	};

	const filteredReviews = reviews.filter((review) => {
		if (filterRating === 'all') return true;
		return review.rating === parseInt(filterRating);
	});

	const sortedReviews = [...filteredReviews].sort((a, b) => {
		if (sortBy === 'recent') return new Date(b.date) - new Date(a.date);
		if (sortBy === 'oldest') return new Date(a.date) - new Date(b.date);
		if (sortBy === 'highest') return b.rating - a.rating;
		if (sortBy === 'lowest') return a.rating - b.rating;
		if (sortBy === 'helpful') return b.helpful - a.helpful;
		return 0;
	});

	return (
		<div className="min-h-screen bg-gray-50 p-6">
			<div className="max-w-7xl mx-auto space-y-6">
				{/* Header */}
				<div className="flex items-center justify-between">
					<div>
						<h1 className="text-3xl font-bold text-gray-900">
							Reviews & Ratings
						</h1>
						<p className="text-gray-600 mt-1">
							Manage customer feedback and build your reputation
						</p>
					</div>
					<div className="flex items-center gap-3">
						<button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
							<Filter size={18} />
							Advanced Filters
						</button>
					</div>
				</div>

				{/* Stats Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
					<StatCard
						icon={Star}
						label="Average Rating"
						value={reviewStats.averageRating.toFixed(1)}
						subValue={`${reviewStats.totalReviews} total reviews`}
						color="yellow"
						trend={reviewStats.recentTrend}
					/>
					<StatCard
						icon={MessageCircle}
						label="Response Rate"
						value={`${reviewStats.responseRate}%`}
						subValue="Last 30 days"
						color="blue"
						trend={reviewStats.recentTrend} // TODO: change to specific trend
					/>
					<StatCard
						icon={Clock}
						label="Avg Response Time"
						value={`${reviewStats.averageResponseTime}h`}
						subValue="Target: <6 hours"
						color="purple"
						trend={reviewStats.recentTrend} //TODO: change to specific trend
					/>
					<StatCard
						icon={Award}
						label="Recommendation Rate"
						value={`${reviewStats.recommendationRate}%`}
						subValue="Customers recommend you"
						color="lime"
						trend={reviewStats.recentTrend} //TODO: change to specific trend
					/>
				</div>

				{/* Rating Distribution & Overview */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
					{/* Rating Distribution */}
					<div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
						<div className="flex items-center justify-between mb-6">
							<h2 className="text-xl font-bold text-gray-900">
								Rating Distribution
							</h2>
							<BarChart3 size={20} className="text-gray-400" />
						</div>

						<div className="space-y-3">
							{[5, 4, 3, 2, 1].map((stars) => (
								<RatingDistributionBar
									key={stars}
									stars={stars}
									count={reviewStats.ratingDistribution[stars]}
									total={reviewStats.totalReviews}
								/>
							))}
						</div>

						<div className="mt-6 pt-6 border-t border-gray-200 grid grid-cols-3 gap-4">
							<div className="text-center">
								<div className="text-2xl font-bold text-lime-600">
									{reviewStats.ratingDistribution[5]}
								</div>
								<div className="text-sm text-gray-600">5 Star Reviews</div>
							</div>
							<div className="text-center">
								<div className="text-2xl font-bold text-blue-600">
									{reviewStats.ratingDistribution[4]}
								</div>
								<div className="text-sm text-gray-600">4 Star Reviews</div>
							</div>
							<div className="text-center">
								<div className="text-2xl font-bold text-orange-600">
									{reviewStats.ratingDistribution[3] +
										reviewStats.ratingDistribution[2] +
										reviewStats.ratingDistribution[1]}
								</div>
								<div className="text-sm text-gray-600">Need Attention</div>
							</div>
						</div>
					</div>

					{/* Quick Insights */}
					<div className="space-y-6">
						{/* Overall Score */}
						<div className="bg-linear-to-br from-yellow-400 to-yellow-500 rounded-xl p-6 text-white shadow-lg">
							<div className="flex items-center justify-center mb-3">
								<Star size={32} className="fill-white" />
							</div>
							<div className="text-center">
								<div className="text-5xl font-bold mb-2">
									{reviewStats.averageRating}
								</div>
								<div className="text-yellow-100 text-sm">out of 5 stars</div>
								<div className="mt-4 pt-4 border-t border-yellow-300">
									<div className="text-yellow-100 text-sm">Based on</div>
									<div className="text-2xl font-bold">
										{reviewStats.totalReviews} reviews
									</div>
								</div>
							</div>
						</div>

						{/* Response Reminder */}
						<div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
							<div className="flex items-start gap-3">
								<AlertCircle size={20} className="text-blue-600 mt-0.5" />
								<div>
									<h4 className="font-bold text-blue-900 mb-1">
										Pending Responses
									</h4>
									<p className="text-sm text-blue-700 mb-2">
										You have {reviews.filter((r) => !r.replied).length} reviews
										waiting for your response.
									</p>
									<button className="text-sm text-blue-600 font-medium hover:text-blue-700">
										View All →
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Filters & Search */}
				<div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
					<div className="flex flex-wrap items-center gap-4">
						<div className="flex items-center gap-2">
							<label className="text-sm font-medium text-gray-700">
								Filter by:
							</label>
							<select
								value={filterRating}
								onChange={(e) => setFilterRating(e.target.value)}
								className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-lime-500"
							>
								<option value="all">All Ratings</option>
								<option value="5">5 Stars</option>
								<option value="4">4 Stars</option>
								<option value="3">3 Stars</option>
								<option value="2">2 Stars</option>
								<option value="1">1 Star</option>
							</select>
						</div>

						<div className="flex items-center gap-2">
							<label className="text-sm font-medium text-gray-700">
								Sort by:
							</label>
							<select
								value={sortBy}
								onChange={(e) => setSortBy(e.target.value)}
								className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-lime-500"
							>
								<option value="recent">Most Recent</option>
								<option value="oldest">Oldest First</option>
								<option value="highest">Highest Rating</option>
								<option value="lowest">Lowest Rating</option>
								<option value="helpful">Most Helpful</option>
							</select>
						</div>

						<div className="flex-1 min-w-[200px]">
							<div className="relative">
								<Search
									size={18}
									className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
								/>
								<input
									type="text"
									placeholder="Search reviews..."
									className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-lime-500"
								/>
							</div>
						</div>

						<div className="flex items-center gap-2 ml-auto">
							<button className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">
								Not Replied ({reviews.filter((r) => !r.replied).length})
							</button>
							<button className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">
								With Photos
							</button>
						</div>
					</div>
				</div>

				{/* Reviews List */}
				<div className="space-y-4">
					<div className="flex items-center justify-between">
						<h2 className="text-xl font-bold text-gray-900">
							All Reviews ({sortedReviews.length})
						</h2>
					</div>

					{sortedReviews.map((review) => (
						<ReviewCard
							key={review.id}
							review={review}
							setShowReplyModal={setShowReplyModal}
						/>
					))}
				</div>

				{/* Load More */}
				<div className="text-center py-6">
					<button className="px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors">
						Load More Reviews
					</button>
				</div>
			</div>

			{/* Reply Modal */}
			{showReplyModal && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
					<div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
						<div className="p-6 border-b border-gray-200 flex items-center justify-between">
							<h3 className="text-xl font-bold text-gray-900">
								Reply to Review
							</h3>
							<button
								onClick={() => setShowReplyModal(null)}
								className="p-2 hover:bg-gray-100 rounded-lg"
							>
								<XCircle size={20} />
							</button>
						</div>

						{/* Original Review */}
						<div className="p-6 bg-gray-50 border-b border-gray-200">
							<div className="flex items-start gap-3 mb-3">
								<img
									src={showReplyModal.customer.avatar}
									alt={showReplyModal.customer.name}
									className="w-10 h-10 rounded-full"
								/>
								<div className="flex-1">
									<h4 className="font-bold text-gray-900">
										{showReplyModal.customer.name}
									</h4>
									<StarRating rating={showReplyModal.rating} size={14} />
								</div>
							</div>
							<p className="text-gray-700">{showReplyModal.comment}</p>
						</div>

						{/* Reply Form */}
						<div className="p-6">
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Your Response
							</label>
							<textarea
								value={replyText}
								onChange={(e) => setReplyText(e.target.value)}
								rows={5}
								placeholder="Thank the customer and address any concerns..."
								className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 resize-none"
							/>
							<p className="text-xs text-gray-500 mt-2">
								{replyText.length}/500 characters
							</p>

							<div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
								<div className="flex items-start gap-2">
									<AlertCircle size={16} className="text-blue-600 mt-0.5" />
									<div className="text-xs text-blue-700">
										<p className="font-medium mb-1">
											Tips for great responses:
										</p>
										<ul className="list-disc list-inside space-y-1">
											<li>Thank the customer for their feedback</li>
											<li>Address any concerns professionally</li>
											<li>Keep it personal and genuine</li>
											<li>Invite them back for future services</li>
										</ul>
									</div>
								</div>
							</div>
						</div>

						<div className="p-6 border-t border-gray-200 flex justify-end gap-3">
							<button
								onClick={() => setShowReplyModal(null)}
								className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
							>
								Cancel
							</button>
							<button
								onClick={handleReply}
								className="flex items-center gap-2 px-4 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700 font-medium"
							>
								<Send size={16} />
								Send Reply
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default ReviewsScreen;
