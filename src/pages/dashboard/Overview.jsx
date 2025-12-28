// src/pages/dashboard/Overview.jsx
import React, { useState, useEffect, useCallback } from 'react';
import {
	Calendar,
	CheckCircle,
	DollarSign,
	Star,
	Clock,
	MapPin,
	ChevronRight,
	Award,
	Loader,
	AlertCircle,
} from 'lucide-react';
import StatCard from '../../components/StatCard';
import StatusBadge from '../../components/StatusBadge';
import { useSelector } from 'react-redux';
import { dashboardService } from '../../services/dashboardService';
import { useNotification } from '../../hooks/useNotification';

const Overview = () => {
	const { user } = useSelector((state) => state.auth);
	const { showError } = useNotification();

	// State for all dashboard data
	const [loading, setLoading] = useState(true);
	const [refreshing, setRefreshing] = useState(false);
	const [error, setError] = useState(null);
	const [selectedPeriod, setSelectedPeriod] = useState('6months');

	// Data states
	const [stats, setStats] = useState(null);
	const [earningsData, setEarningsData] = useState([]);
	const [recentBookings, setRecentBookings] = useState([]);
	const [todaySchedule, setTodaySchedule] = useState([]);
	const [recentReviews, setRecentReviews] = useState([]);

	/**
	 * Fetch all dashboard data
	 */
	const fetchDashboardData = useCallback(async () => {
		if (!user?.id) return;

		setLoading(true);
		setError(null);

		try {
			// Fetch all data in parallel for better performance
			const [
				statsResponse,
				earningsResponse,
				bookingsResponse,
				scheduleResponse,
				reviewsResponse,
			] = await Promise.all([
				dashboardService.getStats(user.id),
				dashboardService.getEarnings(user.id, selectedPeriod),
				dashboardService.getRecentBookings(user.id),
				dashboardService.getTodaySchedule(user.id),
				dashboardService.getRecentReviews(user.id),
			]);

			// Update all states
			setStats(statsResponse);
			setEarningsData(earningsResponse);
			setRecentBookings(bookingsResponse);
			setTodaySchedule(scheduleResponse);
			setRecentReviews(reviewsResponse);
		} catch (err) {
			console.error('Failed to fetch dashboard data:', err);
			setError(err.message || 'Failed to load dashboard data');
			showError('Failed to load dashboard data. Please try again.');
		} finally {
			setLoading(false);
		}
	}, [selectedPeriod, showError, user?.id]);

	// Fetch all dashboard data on component mount
	useEffect(() => {
		fetchDashboardData();
	}, [user?.id, fetchDashboardData]);

	/**
	 * Fetch earnings data for selected period
	 */
	const fetchEarningsData = useCallback(
		async (period) => {
			if (!user?.id) return;

			try {
				const data = await dashboardService.getEarnings(user.id, period);
				setEarningsData(data);
			} catch (err) {
				console.error('Failed to fetch earnings data:', err);
			}
		},
		[user?.id]
	);

	// Fetch earnings data when period changes
	useEffect(() => {
		if (user?.id) {
			fetchEarningsData(selectedPeriod);
		}
	}, [selectedPeriod, user?.id, fetchEarningsData]);

	/**
	 * Refresh dashboard data
	 */
	const handleRefresh = async () => {
		setRefreshing(true);
		await fetchDashboardData();
		setRefreshing(false);
	};

	/**
	 * Navigate to booking details
	 */
	const handleViewBooking = (bookingId) => {
		// Implement navigation to booking details
		window.location.href = `/bookings/${bookingId}`;
	};

	/**
	 * Navigate to schedule details
	 */
	const handleViewSchedule = (scheduleId) => {
		// Implement navigation to schedule details
		window.location.href = `/schedule/${scheduleId}`;
	};

	// Loading state
	if (loading) {
		return (
			<div className="flex items-center justify-center min-h-[400px]">
				<div className="text-center">
					<Loader
						size={48}
						className="animate-spin text-lime-600 mx-auto mb-4"
					/>
					<p className="text-gray-600">Loading dashboard...</p>
				</div>
			</div>
		);
	}

	// Error state
	if (error) {
		return (
			<div className="flex items-center justify-center min-h-[400px]">
				<div className="text-center max-w-md">
					<AlertCircle size={48} className="text-red-500 mx-auto mb-4" />
					<h3 className="text-lg font-semibold text-gray-900 mb-2">
						Failed to Load Dashboard
					</h3>
					<p className="text-gray-600 mb-4">{error}</p>
					<button
						onClick={fetchDashboardData}
						className="px-4 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700"
					>
						Try Again
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="space-y-6">
			{/* Header with Refresh Button */}
			<div className="flex items-center justify-between">
				<div>
					<h2 className="text-2xl font-bold text-gray-900">
						Dashboard Overview
					</h2>
					<p className="text-sm text-gray-500">
						Welcome back, {user?.name || 'User'}!
					</p>
				</div>
				<button
					onClick={handleRefresh}
					disabled={refreshing}
					className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50"
				>
					<Loader size={16} className={refreshing ? 'animate-spin' : ''} />
					{refreshing ? 'Refreshing...' : 'Refresh'}
				</button>
			</div>

			{/* Stats Grid */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				<StatCard
					icon={Calendar}
					label="Total Bookings"
					value={stats?.totalBookings || 0}
					change={stats?.bookingsChange || 0}
					trend={stats?.bookingsChange >= 0 ? 'up' : 'down'}
				/>
				<StatCard
					icon={CheckCircle}
					label="Completed Jobs"
					value={stats?.completedJobs || 0}
					change={stats?.completedChange || 0}
					trend={stats?.completedChange >= 0 ? 'up' : 'down'}
				/>
				<StatCard
					icon={DollarSign}
					label="Total Earnings"
					value={`Rs. ${(stats?.totalEarnings || 0).toLocaleString()}`}
					change={stats?.earningsChange || 0}
					trend={stats?.earningsChange >= 0 ? 'up' : 'down'}
				/>
				<StatCard
					icon={Star}
					label="Rating"
					value={stats?.averageRating || 0}
					change={stats?.ratingChange || 0}
					trend={stats?.ratingChange >= 0 ? 'up' : 'down'}
				/>
			</div>

			{/* Earnings + Quick Stats */}
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Earnings Overview */}
				<div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
					<div className="flex items-center justify-between mb-6">
						<h3 className="text-lg font-bold text-gray-900">
							Earnings Overview
						</h3>
						<select
							value={selectedPeriod}
							onChange={(e) => setSelectedPeriod(e.target.value)}
							className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-lime-500"
						>
							<option value="6months">Last 6 months</option>
							<option value="year">This year</option>
							<option value="all">All time</option>
						</select>
					</div>
					<div className="space-y-4">
						{earningsData.length > 0 ? (
							earningsData.map((item, idx) => (
								<div key={idx}>
									<div className="flex items-center justify-between mb-2">
										<span className="text-sm font-medium text-gray-700">
											{item.month}
										</span>
										<span className="text-sm font-bold text-gray-900">
											Rs. {item.amount.toLocaleString()}
										</span>
									</div>
									<div className="w-full bg-gray-100 rounded-full h-2">
										<div
											className="bg-gradient-to-r from-lime-500 to-emerald-600 h-2 rounded-full transition-all"
											style={{
												width: `${Math.min(
													(item.amount / (stats?.maxEarnings || 15000)) * 100,
													100
												)}%`,
											}}
										/>
									</div>
								</div>
							))
						) : (
							<div className="text-center py-8 text-gray-500">
								No earnings data available
							</div>
						)}
					</div>
				</div>

				{/* Quick Stats & Badge */}
				<div className="space-y-6">
					<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
						<h3 className="text-lg font-bold text-gray-900 mb-4">
							Quick Stats
						</h3>
						<div className="space-y-4">
							<div className="flex items-center justify-between">
								<span className="text-gray-600 text-sm">Active Bookings</span>
								<span className="font-bold text-blue-600">
									{stats?.activeBookings || 0}
								</span>
							</div>
							<div className="flex items-center justify-between">
								<span className="text-gray-600 text-sm">Response Rate</span>
								<span className="font-bold text-lime-600">
									{stats?.responseRate || 0}%
								</span>
							</div>
							<div className="flex items-center justify-between">
								<span className="text-gray-600 text-sm">Completion Rate</span>
								<span className="font-bold text-lime-600">
									{stats?.completionRate || 0}%
								</span>
							</div>
							<div className="flex items-center justify-between">
								<span className="text-gray-600 text-sm">This Month</span>
								<span className="font-bold text-lime-600">
									₨{(stats?.monthlyEarnings || 0).toLocaleString()}
								</span>
							</div>
						</div>
					</div>

					{/* Performance Badge */}
					{stats?.isTopPerformer && (
						<div className="bg-gradient-to-br from-lime-500 to-emerald-600 rounded-xl p-6 text-white">
							<Award size={44} className="mb-3" />
							<h4 className="font-bold text-lg mb-2">Top Performer!</h4>
							<p className="text-lime-50 text-sm">
								You're in the top {stats?.performancePercentile || 10}% of
								service providers this month
							</p>
						</div>
					)}
				</div>
			</div>

			{/* Recent Bookings & Schedule */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* Recent Bookings */}
				<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
					<div className="flex items-center justify-between mb-4">
						<h3 className="text-lg font-bold text-gray-900">Recent Bookings</h3>
						<a
							href="/bookings"
							className="text-sm text-lime-600 hover:text-lime-700 font-medium"
						>
							View All
						</a>
					</div>
					<div className="space-y-3">
						{recentBookings.length > 0 ? (
							recentBookings.map((booking) => (
								<div
									key={booking.id}
									onClick={() => handleViewBooking(booking.id)}
									className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
								>
									<div className="flex-1">
										<h4 className="font-semibold text-gray-900">
											{booking.customer}
										</h4>
										<p className="text-sm text-gray-600">{booking.service}</p>
										<p className="text-xs text-gray-500 mt-1">
											{booking.date} • {booking.time}
										</p>
									</div>
									<div className="text-right">
										<p className="font-bold text-gray-900 mb-2">
											₨{booking.amount.toLocaleString()}
										</p>
										<StatusBadge status={booking.status} />
									</div>
								</div>
							))
						) : (
							<div className="text-center py-8 text-gray-500">
								No recent bookings
							</div>
						)}
					</div>
				</div>

				{/* Today's Schedule */}
				<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
					<div className="flex items-center justify-between mb-4">
						<h3 className="text-lg font-bold text-gray-900">
							Today's Schedule
						</h3>
						<a
							href="/schedule"
							className="text-sm text-lime-600 hover:text-lime-700 font-medium"
						>
							View All
						</a>
					</div>
					<div className="space-y-3">
						{todaySchedule.length > 0 ? (
							todaySchedule.map((schedule) => (
								<div
									key={schedule.id}
									onClick={() => handleViewSchedule(schedule.id)}
									className="flex items-start p-4 bg-gray-50 hover:bg-gray-100 rounded-lg border-l-4 border-lime-500 cursor-pointer transition-colors"
								>
									<Clock
										size={20}
										className="text-lime-600 mt-1 mr-3 shrink-0"
									/>
									<div className="flex-1">
										<h4 className="font-semibold text-gray-900">
											{schedule.customer}
										</h4>
										<p className="text-sm text-gray-700 mt-1">
											{schedule.service}
										</p>
										<p className="text-xs text-gray-600 mt-2 flex items-center">
											<Clock size={12} className="mr-1" /> {schedule.time}
										</p>
										<p className="text-xs text-gray-600 mt-1 flex items-center">
											<MapPin size={12} className="mr-1" /> {schedule.location}
										</p>
									</div>
									<button className="text-lime-600 hover:text-lime-700">
										<ChevronRight size={20} />
									</button>
								</div>
							))
						) : (
							<div className="text-center py-8 text-gray-500">
								No scheduled appointments today
							</div>
						)}
					</div>
				</div>
			</div>

			{/* Recent Reviews */}
			<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
				<div className="flex items-center justify-between mb-4">
					<h3 className="text-lg font-bold text-gray-900">Recent Reviews</h3>
					<a
						href="/reviews"
						className="text-sm text-lime-600 hover:text-lime-700 font-medium"
					>
						View All
					</a>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
					{recentReviews.length > 0 ? (
						recentReviews.map((review) => (
							<div key={review.id} className="p-4 bg-gray-50 rounded-lg">
								<div className="flex items-center justify-between mb-2">
									<h4 className="font-semibold text-gray-900">
										{review.customer}
									</h4>
									<div className="flex items-center">
										<Star
											size={16}
											className="text-yellow-500 fill-yellow-500"
										/>
										<span className="ml-1 text-sm font-bold">
											{review.rating}
										</span>
									</div>
								</div>
								<p className="text-sm text-gray-600 mb-2">{review.comment}</p>
								<p className="text-xs text-gray-500">{review.date}</p>
							</div>
						))
					) : (
						<div className="col-span-3 text-center py-8 text-gray-500">
							No reviews yet
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default Overview;
