import React, { useState } from 'react';
import {
	BarChart3,
	TrendingUp,
	TrendingDown,
	DollarSign,
	Users,
	Calendar,
	Clock,
	Star,
	Award,
	Target,
	Activity,
	Eye,
	Download,
	Filter,
	ChevronDown,
	ArrowUpRight,
	ArrowDownRight,
	Package,
	CheckCircle,
	XCircle,
	RefreshCw,
	MapPin,
	Zap,
	PieChart,
	LineChart,
	BarChart,
	Info,
	AlignLeft,
} from 'lucide-react';

const AnalyticsScreen = () => {
	const [dateRange, setDateRange] = useState('30days'); // 7days, 30days, 90days, 1year
	const [selectedMetric, setSelectedMetric] = useState('revenue');

	// Mock analytics data
	const overview = {
		totalRevenue: 45280,
		revenueChange: 18.5,
		totalBookings: 156,
		bookingsChange: 12.3,
		completionRate: 91,
		completionChange: 2.1,
		averageRating: 4.8,
		ratingChange: 0.2,
		newCustomers: 23,
		customerChange: 15.0,
		responseTime: 2.3, // hours
		responseChange: -12.5,
	};

	const revenueByMonth = [
		{ month: 'Jan', revenue: 8500, bookings: 12, avgPerBooking: 708 },
		{ month: 'Feb', revenue: 9200, bookings: 14, avgPerBooking: 657 },
		{ month: 'Mar', revenue: 10100, bookings: 15, avgPerBooking: 673 },
		{ month: 'Apr', revenue: 11800, bookings: 18, avgPerBooking: 656 },
		{ month: 'May', revenue: 10500, bookings: 16, avgPerBooking: 656 },
		{ month: 'Jun', revenue: 11200, bookings: 17, avgPerBooking: 659 },
		{ month: 'Jul', revenue: 12800, bookings: 19, avgPerBooking: 674 },
		{ month: 'Aug', revenue: 13200, bookings: 20, avgPerBooking: 660 },
		{ month: 'Sep', revenue: 14100, bookings: 21, avgPerBooking: 671 },
		{ month: 'Oct', revenue: 15300, bookings: 23, avgPerBooking: 665 },
		{ month: 'Nov', revenue: 13800, bookings: 21, avgPerBooking: 657 },
		{ month: 'Dec', revenue: 12450, bookings: 18, avgPerBooking: 692 },
	];

	const servicePerformance = [
		{
			service: 'Garden Design',
			revenue: 38500,
			bookings: 42,
			avgRating: 4.9,
			growth: 22,
			color: 'bg-lime-500',
		},
		{
			service: 'Lawn Mowing',
			revenue: 28600,
			bookings: 38,
			avgRating: 4.7,
			growth: 15,
			color: 'bg-blue-500',
		},
		{
			service: 'Tree Pruning',
			revenue: 22400,
			bookings: 28,
			avgRating: 4.8,
			growth: 8,
			color: 'bg-purple-500',
		},
		{
			service: 'Fertilizing',
			revenue: 18480,
			bookings: 26,
			avgRating: 4.6,
			growth: -5,
			color: 'bg-yellow-500',
		},
		{
			service: 'Garden Maintenance',
			revenue: 15200,
			bookings: 22,
			avgRating: 4.9,
			growth: 18,
			color: 'bg-pink-500',
		},
	];

	const customerInsights = {
		totalCustomers: 89,
		newCustomers: 23,
		returningCustomers: 66,
		averageLifetimeValue: 15680,
		topCustomers: [
			{
				name: 'David Thompson',
				bookings: 20,
				spent: 24000,
				avatar:
					'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
			},
			{
				name: 'Sarah Johnson',
				bookings: 15,
				spent: 18500,
				avatar:
					'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
			},
			{
				name: 'Emily Rodriguez',
				bookings: 12,
				spent: 14400,
				avatar:
					'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
			},
		],
	};

	const geographicData = [
		{ area: 'Model Town', bookings: 45, revenue: 12500, percentage: 29 },
		{ area: 'Garden Town', bookings: 38, revenue: 10800, percentage: 24 },
		{ area: 'DHA', bookings: 32, revenue: 9200, percentage: 21 },
		{ area: 'Gulberg', bookings: 25, revenue: 7400, percentage: 16 },
		{ area: 'Others', bookings: 16, revenue: 5380, percentage: 10 },
	];

	const timeAnalysis = {
		peakDays: ['Thursday', 'Friday', 'Saturday'],
		peakHours: ['10:00 AM - 12:00 PM', '2:00 PM - 4:00 PM'],
		averageJobDuration: 2.5,
		busyMonths: ['October', 'November', 'December'],
	};

	const StatCard = ({
		icon: Icon,
		label,
		value,
		change,
		subValue,
		color = 'blue',
	}) => (
		<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
			<div className="flex items-start justify-between mb-4">
				<div className={`p-3 rounded-lg bg-${color}-50`}>
					<Icon size={24} className={`text-${color}-600`} />
				</div>
				{change !== undefined && (
					<div
						className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${
							change >= 0
								? 'bg-lime-50 text-lime-700'
								: 'bg-red-50 text-red-700'
						}`}
					>
						{change >= 0 ? (
							<TrendingUp size={14} />
						) : (
							<TrendingDown size={14} />
						)}
						{Math.abs(change)}%
					</div>
				)}
			</div>
			<h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
			<p className="text-sm text-gray-600 font-medium">{label}</p>
			{subValue && <p className="text-xs text-gray-500 mt-1">{subValue}</p>}
		</div>
	);

	const ProgressBar = ({ percentage, color = 'lime', height = 'h-2' }) => (
		<div
			className={`w-full bg-gray-200 rounded-full ${height} overflow-hidden`}
		>
			<div
				className={`bg-${color}-500 ${height} rounded-full transition-all duration-500`}
				style={{ width: `${percentage}%` }}
			/>
		</div>
	);

	return (
		<div className="min-h-screen bg-gray-50 p-6">
			<div className="max-w-7xl mx-auto space-y-6">
				{/* Header */}
				<div className="flex items-center justify-between">
					<div>
						<h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
						<p className="text-gray-600 mt-1">
							Track your business performance and insights
						</p>
					</div>
					<div className="flex items-center gap-3">
						<select
							value={dateRange}
							onChange={(e) => setDateRange(e.target.value)}
							className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 font-medium"
						>
							<option value="7days">Last 7 Days</option>
							<option value="30days">Last 30 Days</option>
							<option value="90days">Last 90 Days</option>
							<option value="1year">This Year</option>
						</select>
						<button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
							<Download size={18} />
							Export Report
						</button>
						<button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
							<RefreshCw size={18} />
						</button>
					</div>
				</div>

				{/* Overview Stats */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					<StatCard
						icon={DollarSign}
						label="Total Revenue"
						value={`₨${overview.totalRevenue.toLocaleString()}`}
						change={overview.revenueChange}
						subValue="Last 30 days"
						color="lime"
					/>
					<StatCard
						icon={Calendar}
						label="Total Bookings"
						value={overview.totalBookings}
						change={overview.bookingsChange}
						subValue="156 completed"
						color="blue"
					/>
					<StatCard
						icon={CheckCircle}
						label="Completion Rate"
						value={`${overview.completionRate}%`}
						change={overview.completionChange}
						subValue="Target: 95%"
						color="purple"
					/>
					<StatCard
						icon={Star}
						label="Average Rating"
						value={overview.averageRating}
						change={overview.ratingChange}
						subValue="From 89 reviews"
						color="yellow"
					/>
					<StatCard
						icon={Users}
						label="New Customers"
						value={overview.newCustomers}
						change={overview.customerChange}
						subValue="This month"
						color="pink"
					/>
					<StatCard
						icon={Clock}
						label="Response Time"
						value={`${overview.responseTime}h`}
						change={overview.responseChange}
						subValue="Average"
						color="orange"
					/>
				</div>

				{/* Revenue Trend Chart */}
				<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
					<div className="flex items-center justify-between mb-6">
						<div>
							<h2 className="text-xl font-bold text-gray-900">Revenue Trend</h2>
							<p className="text-sm text-gray-600 mt-1">
								Monthly revenue and booking performance
							</p>
						</div>
						<div className="flex gap-2">
							<button
								onClick={() => setSelectedMetric('revenue')}
								className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
									selectedMetric === 'revenue'
										? 'bg-lime-100 text-lime-800'
										: 'bg-gray-100 text-gray-600 hover:bg-gray-200'
								}`}
							>
								Revenue
							</button>
							<button
								onClick={() => setSelectedMetric('bookings')}
								className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
									selectedMetric === 'bookings'
										? 'bg-blue-100 text-blue-800'
										: 'bg-gray-100 text-gray-600 hover:bg-gray-200'
								}`}
							>
								Bookings
							</button>
						</div>
					</div>

					<div className="space-y-4">
						{revenueByMonth.map((item, idx) => {
							const maxRevenue = Math.max(
								...revenueByMonth.map((d) => d.revenue)
							);
							const maxBookings = Math.max(
								...revenueByMonth.map((d) => d.bookings)
							);
							const width =
								selectedMetric === 'revenue'
									? (item.revenue / maxRevenue) * 100
									: (item.bookings / maxBookings) * 100;

							return (
								<div key={idx} className="group">
									<div className="flex items-center justify-between mb-2">
										<span className="text-sm font-medium text-gray-700 w-12">
											{item.month}
										</span>
										<div className="flex-1 relative mx-4">
											<div className="w-full bg-gray-100 rounded-full h-10 overflow-hidden">
												<div
													className={`${
														selectedMetric === 'revenue'
															? 'bg-linear-to-r from-lime-500 to-emerald-600'
															: 'bg-linear-to-r from-blue-500 to-blue-600'
													} h-10 rounded-full transition-all duration-500 flex items-center justify-end px-4`}
													style={{ width: `${width}%` }}
												>
													<span className="text-white text-sm font-bold">
														{selectedMetric === 'revenue'
															? `₨${item.revenue.toLocaleString()}`
															: `${item.bookings} bookings`}
													</span>
												</div>
											</div>
										</div>
										<div className="text-right w-32">
											<p className="text-xs text-gray-600">
												Avg: ₨{item.avgPerBooking}
											</p>
										</div>
									</div>
								</div>
							);
						})}
					</div>
				</div>

				{/* Service Performance & Customer Insights */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
					{/* Service Performance */}
					<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
						<div className="flex items-center justify-between mb-6">
							<h2 className="text-xl font-bold text-gray-900">
								Service Performance
							</h2>
							<Package size={20} className="text-gray-400" />
						</div>

						<div className="space-y-4">
							{servicePerformance.map((service, idx) => (
								<div
									key={idx}
									className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
								>
									<div className="flex items-center justify-between mb-3">
										<div className="flex items-center gap-3">
											<div
												className={`w-3 h-3 rounded-full ${service.color}`}
											/>
											<h3 className="font-semibold text-gray-900">
												{service.service}
											</h3>
										</div>
										<div
											className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${
												service.growth >= 0
													? 'bg-lime-100 text-lime-700'
													: 'bg-red-100 text-red-700'
											}`}
										>
											{service.growth >= 0 ? (
												<ArrowUpRight size={12} />
											) : (
												<ArrowDownRight size={12} />
											)}
											{Math.abs(service.growth)}%
										</div>
									</div>

									<div className="grid grid-cols-3 gap-4 mb-2">
										<div>
											<p className="text-xs text-gray-600">Revenue</p>
											<p className="text-sm font-bold text-gray-900">
												₨{service.revenue.toLocaleString()}
											</p>
										</div>
										<div>
											<p className="text-xs text-gray-600">Bookings</p>
											<p className="text-sm font-bold text-gray-900">
												{service.bookings}
											</p>
										</div>
										<div>
											<p className="text-xs text-gray-600">Rating</p>
											<div className="flex items-center gap-1">
												<Star
													size={12}
													className="text-yellow-500 fill-yellow-500"
												/>
												<p className="text-sm font-bold text-gray-900">
													{service.avgRating}
												</p>
											</div>
										</div>
									</div>

									<ProgressBar
										percentage={(service.revenue / 40000) * 100}
										color="lime"
									/>
								</div>
							))}
						</div>
					</div>

					{/* Customer Insights */}
					<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
						<div className="flex items-center justify-between mb-6">
							<h2 className="text-xl font-bold text-gray-900">
								Customer Insights
							</h2>
							<Users size={20} className="text-gray-400" />
						</div>

						{/* Customer Stats */}
						<div className="grid grid-cols-2 gap-4 mb-6">
							<div className="p-4 bg-blue-50 rounded-lg">
								<p className="text-sm text-blue-600 font-medium mb-1">
									Total Customers
								</p>
								<p className="text-2xl font-bold text-blue-900">
									{customerInsights.totalCustomers}
								</p>
							</div>
							<div className="p-4 bg-lime-50 rounded-lg">
								<p className="text-sm text-lime-600 font-medium mb-1">
									New This Month
								</p>
								<p className="text-2xl font-bold text-lime-900">
									{customerInsights.newCustomers}
								</p>
							</div>
							<div className="p-4 bg-purple-50 rounded-lg">
								<p className="text-sm text-purple-600 font-medium mb-1">
									Returning
								</p>
								<p className="text-2xl font-bold text-purple-900">
									{customerInsights.returningCustomers}
								</p>
							</div>
							<div className="p-4 bg-orange-50 rounded-lg">
								<p className="text-sm text-orange-600 font-medium mb-1">
									Avg LTV
								</p>
								<p className="text-2xl font-bold text-orange-900">
									₨{(customerInsights.averageLifetimeValue / 1000).toFixed(1)}k
								</p>
							</div>
						</div>

						{/* Top Customers */}
						<div>
							<h3 className="font-bold text-gray-900 mb-3">Top Customers</h3>
							<div className="space-y-3">
								{customerInsights.topCustomers.map((customer, idx) => (
									<div
										key={idx}
										className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
									>
										<div className="flex items-center gap-3">
											<img
												src={customer.avatar}
												alt={customer.name}
												className="w-10 h-10 rounded-full object-cover"
											/>
											<div>
												<h4 className="font-semibold text-gray-900 text-sm">
													{customer.name}
												</h4>
												<p className="text-xs text-gray-600">
													{customer.bookings} bookings
												</p>
											</div>
										</div>
										<div className="text-right">
											<p className="font-bold text-lime-600">
												₨{customer.spent.toLocaleString()}
											</p>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>

				{/* Geographic Performance & Time Analysis */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
					{/* Geographic Distribution */}
					<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
						<div className="flex items-center justify-between mb-6">
							<h2 className="text-xl font-bold text-gray-900">
								Geographic Performance
							</h2>
							<MapPin size={20} className="text-gray-400" />
						</div>

						<div className="space-y-4">
							{geographicData.map((area, idx) => (
								<div key={idx}>
									<div className="flex items-center justify-between mb-2">
										<div className="flex items-center gap-2">
											<span className="text-sm font-semibold text-gray-900">
												{area.area}
											</span>
											<span className="text-xs text-gray-500">
												({area.bookings} bookings)
											</span>
										</div>
										<div className="flex items-center gap-3">
											<span className="text-sm font-bold text-gray-900">
												₨{area.revenue.toLocaleString()}
											</span>
											<span className="text-xs text-gray-600 w-12 text-right">
												{area.percentage}%
											</span>
										</div>
									</div>
									<ProgressBar percentage={area.percentage} color="blue" />
								</div>
							))}
						</div>

						<div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
							<div className="flex items-start gap-3">
								<Info size={18} className="text-blue-600 mt-0.5" />
								<div>
									<h4 className="font-semibold text-blue-900 text-sm mb-1">
										Market Insight
									</h4>
									<p className="text-xs text-blue-700">
										Model Town accounts for 29% of your business. Consider
										expanding to underserved areas.
									</p>
								</div>
							</div>
						</div>
					</div>

					{/* Time Analysis */}
					<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
						<div className="flex items-center justify-between mb-6">
							<h2 className="text-xl font-bold text-gray-900">Time Analysis</h2>
							<Clock size={20} className="text-gray-400" />
						</div>

						<div className="space-y-6">
							{/* Peak Days */}
							<div>
								<h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
									<Calendar size={16} className="text-lime-600" />
									Peak Days
								</h3>
								<div className="flex flex-wrap gap-2">
									{timeAnalysis.peakDays.map((day, idx) => (
										<span
											key={idx}
											className="px-3 py-2 bg-lime-100 text-lime-800 rounded-lg font-medium text-sm"
										>
											{day}
										</span>
									))}
								</div>
							</div>

							{/* Peak Hours */}
							<div>
								<h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
									<Clock size={16} className="text-blue-600" />
									Peak Hours
								</h3>
								<div className="space-y-2">
									{timeAnalysis.peakHours.map((hour, idx) => (
										<div
											key={idx}
											className="flex items-center justify-between p-3 bg-blue-50 rounded-lg"
										>
											<span className="text-sm font-medium text-blue-900">
												{hour}
											</span>
											<Zap size={16} className="text-blue-600" />
										</div>
									))}
								</div>
							</div>

							{/* Job Duration */}
							<div className="p-4 bg-purple-50 rounded-lg">
								<div className="flex items-center justify-between">
									<div>
										<p className="text-sm text-purple-600 font-medium mb-1">
											Avg Job Duration
										</p>
										<p className="text-2xl font-bold text-purple-900">
											{timeAnalysis.averageJobDuration} hours
										</p>
									</div>
									<Activity size={32} className="text-purple-600" />
								</div>
							</div>

							{/* Busy Months */}
							<div>
								<h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
									<TrendingUp size={16} className="text-orange-600" />
									Busiest Months
								</h3>
								<div className="flex flex-wrap gap-2">
									{timeAnalysis.busyMonths.map((month, idx) => (
										<span
											key={idx}
											className="px-3 py-2 bg-orange-100 text-orange-800 rounded-lg font-medium text-sm"
										>
											{month}
										</span>
									))}
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Key Performance Indicators */}
				<div className="bg-linear-to-br from-lime-500 to-emerald-600 rounded-xl p-6 text-white shadow-lg">
					<h2 className="text-2xl font-bold mb-6">
						Key Performance Indicators
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-4 gap-6">
						<div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
							<div className="flex items-center gap-2 mb-2">
								<Target size={20} />
								<h3 className="font-semibold">Revenue Goal</h3>
							</div>
							<p className="text-3xl font-bold mb-1">78%</p>
							<ProgressBar percentage={78} color="white" height="h-1.5" />
							<p className="text-xs mt-2 text-lime-100">₨35k / ₨45k target</p>
						</div>

						<div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
							<div className="flex items-center gap-2 mb-2">
								<Award size={20} />
								<h3 className="font-semibold">Quality Score</h3>
							</div>
							<p className="text-3xl font-bold mb-1">96%</p>
							<ProgressBar percentage={96} color="white" height="h-1.5" />
							<p className="text-xs mt-2 text-lime-100">
								Based on ratings & completion
							</p>
						</div>

						<div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
							<div className="flex items-center gap-2 mb-2">
								<Users size={20} />
								<h3 className="font-semibold">Retention Rate</h3>
							</div>
							<p className="text-3xl font-bold mb-1">74%</p>
							<ProgressBar percentage={74} color="white" height="h-1.5" />
							<p className="text-xs mt-2 text-lime-100">
								Customers return within 90 days
							</p>
						</div>

						<div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
							<div className="flex items-center gap-2 mb-2">
								<Zap size={20} />
								<h3 className="font-semibold">Efficiency</h3>
							</div>
							<p className="text-3xl font-bold mb-1">88%</p>
							<ProgressBar percentage={88} color="white" height="h-1.5" />
							<p className="text-xs mt-2 text-lime-100">
								Jobs completed on time
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default AnalyticsScreen;
