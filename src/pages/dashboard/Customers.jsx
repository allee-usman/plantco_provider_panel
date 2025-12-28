import React, { useState } from 'react';
import {
	Users,
	Search,
	Filter,
	Star,
	Calendar,
	DollarSign,
	Phone,
	Mail,
	MapPin,
	MessageCircle,
	Eye,
	MoreVertical,
	TrendingUp,
	Award,
	Heart,
	Clock,
	Package,
	ChevronRight,
	User,
	Edit2,
	Trash2,
	Plus,
	Download,
	RefreshCw,
	CheckCircle,
	XCircle,
	AlertCircle,
	History,
	BookOpen,
} from 'lucide-react';

const CustomersScreen = () => {
	const [searchTerm, setSearchTerm] = useState('');
	const [filterStatus, setFilterStatus] = useState('all');
	const [sortBy, setSortBy] = useState('recent');
	const [selectedCustomer, setSelectedCustomer] = useState(null);
	const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

	// Mock customers data
	const customers = [
		{
			id: 1,
			name: 'Sarah Johnson',
			email: 'sarah.j@example.com',
			phone: '+923001234567',
			avatar:
				'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
			location: {
				address: '123 Garden St, Lahore',
				city: 'Lahore',
				coordinates: { lat: 31.5204, lng: 74.3587 },
			},
			stats: {
				totalBookings: 15,
				completedBookings: 14,
				totalSpent: 18500,
				averageRating: 5.0,
				lastBooking: '2024-12-08',
				joinedDate: '2024-01-15',
			},
			status: 'active',
			type: 'premium',
			notes: 'Prefers organic products. Very detail-oriented.',
			favoriteServices: ['Garden Design', 'Lawn Mowing'],
			recentBookings: [
				{
					id: 1,
					service: 'Garden Design',
					date: '2024-12-08',
					amount: 2500,
					status: 'completed',
				},
				{
					id: 2,
					service: 'Lawn Mowing',
					date: '2024-11-20',
					amount: 1200,
					status: 'completed',
				},
				{
					id: 3,
					service: 'Tree Pruning',
					date: '2024-11-05',
					amount: 1800,
					status: 'completed',
				},
			],
		},
		{
			id: 2,
			name: 'Michael Chen',
			email: 'michael.c@example.com',
			phone: '+923009876543',
			avatar:
				'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
			location: {
				address: '456 Park Ave, Lahore',
				city: 'Lahore',
				coordinates: { lat: 31.5304, lng: 74.3687 },
			},
			stats: {
				totalBookings: 8,
				completedBookings: 8,
				totalSpent: 9600,
				averageRating: 5.0,
				lastBooking: '2024-12-07',
				joinedDate: '2024-03-22',
			},
			status: 'active',
			type: 'regular',
			notes: 'Always on time for appointments.',
			favoriteServices: ['Lawn Mowing', 'Fertilizing'],
			recentBookings: [
				{
					id: 4,
					service: 'Lawn Mowing',
					date: '2024-12-07',
					amount: 1200,
					status: 'completed',
				},
				{
					id: 5,
					service: 'Fertilizing',
					date: '2024-11-15',
					amount: 950,
					status: 'completed',
				},
			],
		},
		{
			id: 3,
			name: 'Emily Rodriguez',
			email: 'emily.r@example.com',
			phone: '+923007654321',
			avatar:
				'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
			location: {
				address: '789 Green Rd, Lahore',
				city: 'Lahore',
				coordinates: { lat: 31.5404, lng: 74.3787 },
			},
			stats: {
				totalBookings: 12,
				completedBookings: 11,
				totalSpent: 14400,
				averageRating: 4.5,
				lastBooking: '2024-12-06',
				joinedDate: '2024-02-10',
			},
			status: 'active',
			type: 'regular',
			notes: 'Interested in eco-friendly solutions.',
			favoriteServices: ['Tree Pruning', 'Garden Maintenance'],
			recentBookings: [
				{
					id: 6,
					service: 'Tree Pruning',
					date: '2024-12-06',
					amount: 1800,
					status: 'completed',
				},
				{
					id: 7,
					service: 'Garden Maintenance',
					date: '2024-11-18',
					amount: 1500,
					status: 'completed',
				},
			],
		},
		{
			id: 4,
			name: 'David Thompson',
			email: 'david.t@example.com',
			phone: '+923005551234',
			avatar:
				'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
			location: {
				address: '321 Flower Lane, Lahore',
				city: 'Lahore',
				coordinates: { lat: 31.5504, lng: 74.3887 },
			},
			stats: {
				totalBookings: 20,
				completedBookings: 19,
				totalSpent: 24000,
				averageRating: 5.0,
				lastBooking: '2024-12-05',
				joinedDate: '2023-11-05',
			},
			status: 'active',
			type: 'premium',
			notes: 'Long-term client. Monthly maintenance contract.',
			favoriteServices: ['Fertilizing', 'Lawn Care Package'],
			recentBookings: [
				{
					id: 8,
					service: 'Fertilizing',
					date: '2024-12-05',
					amount: 950,
					status: 'completed',
				},
				{
					id: 9,
					service: 'Lawn Care Package',
					date: '2024-11-25',
					amount: 3200,
					status: 'completed',
				},
			],
		},
		{
			id: 5,
			name: 'Lisa Anderson',
			email: 'lisa.a@example.com',
			phone: '+923003334567',
			avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
			location: {
				address: '888 Rose Ave, Lahore',
				city: 'Lahore',
				coordinates: { lat: 31.5704, lng: 74.4087 },
			},
			stats: {
				totalBookings: 6,
				completedBookings: 5,
				totalSpent: 7800,
				averageRating: 4.0,
				lastBooking: '2024-12-04',
				joinedDate: '2024-05-12',
			},
			status: 'active',
			type: 'regular',
			notes: 'New to gardening. Asks lots of questions.',
			favoriteServices: ['Garden Maintenance', 'Lawn Mowing'],
			recentBookings: [
				{
					id: 10,
					service: 'Garden Maintenance',
					date: '2024-12-04',
					amount: 1500,
					status: 'completed',
				},
				{
					id: 11,
					service: 'Lawn Mowing',
					date: '2024-11-10',
					amount: 1200,
					status: 'completed',
				},
			],
		},
		{
			id: 6,
			name: 'James Wilson',
			email: 'james.w@example.com',
			phone: '+923004445678',
			avatar:
				'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200',
			location: {
				address: '555 Main St, Lahore',
				city: 'Lahore',
				coordinates: { lat: 31.5604, lng: 74.3987 },
			},
			stats: {
				totalBookings: 3,
				completedBookings: 2,
				totalSpent: 4200,
				averageRating: 5.0,
				lastBooking: '2024-11-28',
				joinedDate: '2024-08-20',
			},
			status: 'inactive',
			type: 'regular',
			notes: 'Seasonal customer. Usually books in spring.',
			favoriteServices: ['Lawn Mowing'],
			recentBookings: [
				{
					id: 12,
					service: 'Lawn Mowing',
					date: '2024-11-28',
					amount: 1200,
					status: 'completed',
				},
			],
		},
	];

	const stats = {
		totalCustomers: customers.length,
		activeCustomers: customers.filter((c) => c.status === 'active').length,
		premiumCustomers: customers.filter((c) => c.type === 'premium').length,
		averageLifetimeValue: Math.round(
			customers.reduce((sum, c) => sum + c.stats.totalSpent, 0) /
				customers.length
		),
		totalRevenue: customers.reduce((sum, c) => sum + c.stats.totalSpent, 0),
		averageBookings: Math.round(
			customers.reduce((sum, c) => sum + c.stats.totalBookings, 0) /
				customers.length
		),
	};

	const StatCard = ({
		icon: Icon,
		label,
		value,
		subValue,
		color = 'blue',
		trend,
	}) => (
		<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
			<div className="flex items-start justify-between mb-4">
				<div className={`p-3 rounded-lg bg-${color}-50`}>
					<Icon size={24} className={`text-${color}-600`} />
				</div>
				{trend && (
					<div className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
						<TrendingUp size={14} />
						{trend}%
					</div>
				)}
			</div>
			<h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
			<p className="text-sm text-gray-600 font-medium">{label}</p>
			{subValue && <p className="text-xs text-gray-500 mt-1">{subValue}</p>}
		</div>
	);

	const CustomerCard = ({ customer }) => (
		<div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all overflow-hidden">
			{/* Header with Premium Badge */}
			{customer.type === 'premium' && (
				<div className="bg-linear-to-r from-yellow-400 to-yellow-500 px-4 py-2">
					<div className="flex items-center gap-2">
						<Award size={16} className="text-white" />
						<span className="text-sm font-bold text-white">
							Premium Customer
						</span>
					</div>
				</div>
			)}

			<div className="p-6">
				{/* Customer Info */}
				<div className="flex items-start gap-4 mb-4">
					<img
						src={customer.avatar}
						alt={customer.name}
						className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
					/>
					<div className="flex-1">
						<h3 className="text-lg font-bold text-gray-900 mb-1">
							{customer.name}
						</h3>
						<div className="flex items-center gap-1 mb-2">
							<Star size={14} className="text-yellow-500 fill-yellow-500" />
							<span className="text-sm font-semibold text-gray-900">
								{customer.stats.averageRating}
							</span>
							<span className="text-sm text-gray-500">
								• {customer.stats.totalBookings} bookings
							</span>
						</div>
						<div className="flex items-center gap-2 text-xs text-gray-600">
							<MapPin size={12} />
							<span>{customer.location.city}</span>
						</div>
					</div>
					<button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
						<MoreVertical size={18} className="text-gray-400" />
					</button>
				</div>

				{/* Stats */}
				<div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-200">
					<div>
						<p className="text-xs text-gray-600 mb-1">Total Spent</p>
						<p className="text-lg font-bold text-gray-900">
							₨{customer.stats.totalSpent.toLocaleString()}
						</p>
					</div>
					<div>
						<p className="text-xs text-gray-600 mb-1">Last Booking</p>
						<p className="text-sm font-semibold text-gray-900">
							{new Date(customer.stats.lastBooking).toLocaleDateString(
								'en-US',
								{ month: 'short', day: 'numeric' }
							)}
						</p>
					</div>
				</div>

				{/* Favorite Services */}
				<div className="mb-4">
					<p className="text-xs font-semibold text-gray-700 mb-2">
						Favorite Services
					</p>
					<div className="flex flex-wrap gap-2">
						{customer.favoriteServices.slice(0, 2).map((service, idx) => (
							<span
								key={idx}
								className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium"
							>
								{service}
							</span>
						))}
					</div>
				</div>

				{/* Actions */}
				<div className="flex gap-2">
					<button
						onClick={() => setSelectedCustomer(customer)}
						className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium text-sm"
					>
						<Eye size={16} />
						View Details
					</button>
					<button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
						<MessageCircle size={18} className="text-gray-600" />
					</button>
					<button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
						<Phone size={18} className="text-gray-600" />
					</button>
				</div>
			</div>
		</div>
	);

	const CustomerListItem = ({ customer }) => (
		<div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 hover:shadow-md transition-all">
			<div className="flex items-center gap-4">
				<img
					src={customer.avatar}
					alt={customer.name}
					className="w-14 h-14 rounded-full object-cover"
				/>

				<div className="flex-1 min-w-0">
					<div className="flex items-center gap-2 mb-1">
						<h4 className="font-bold text-gray-900 truncate">
							{customer.name}
						</h4>
						{customer.type === 'premium' && (
							<Award size={16} className="text-yellow-500" />
						)}
					</div>
					<p className="text-sm text-gray-600 truncate">{customer.email}</p>
				</div>

				<div className="flex items-center gap-6 text-center">
					<div>
						<p className="text-xs text-gray-600">Bookings</p>
						<p className="text-lg font-bold text-gray-900">
							{customer.stats.totalBookings}
						</p>
					</div>
					<div>
						<p className="text-xs text-gray-600">Spent</p>
						<p className="text-lg font-bold text-green-600">
							₨{customer.stats.totalSpent.toLocaleString()}
						</p>
					</div>
					<div>
						<p className="text-xs text-gray-600">Rating</p>
						<div className="flex items-center gap-1">
							<Star size={14} className="text-yellow-500 fill-yellow-500" />
							<span className="text-sm font-bold">
								{customer.stats.averageRating}
							</span>
						</div>
					</div>
				</div>

				<div className="flex items-center gap-2">
					<button
						onClick={() => setSelectedCustomer(customer)}
						className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium text-sm"
					>
						View Profile
					</button>
					<button className="p-2 hover:bg-gray-100 rounded-lg">
						<MessageCircle size={18} className="text-gray-600" />
					</button>
				</div>
			</div>
		</div>
	);

	const filteredCustomers = customers
		.filter((customer) => {
			const matchesSearch =
				customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
				customer.email.toLowerCase().includes(searchTerm.toLowerCase());
			const matchesFilter =
				filterStatus === 'all' ||
				customer.status === filterStatus ||
				(filterStatus === 'premium' && customer.type === 'premium');
			return matchesSearch && matchesFilter;
		})
		.sort((a, b) => {
			if (sortBy === 'recent')
				return new Date(b.stats.lastBooking) - new Date(a.stats.lastBooking);
			if (sortBy === 'spending') return b.stats.totalSpent - a.stats.totalSpent;
			if (sortBy === 'bookings')
				return b.stats.totalBookings - a.stats.totalBookings;
			if (sortBy === 'name') return a.name.localeCompare(b.name);
			return 0;
		});

	return (
		<div className="min-h-screen bg-gray-50 p-6">
			<div className="max-w-7xl mx-auto space-y-6">
				{/* Header */}
				<div className="flex items-center justify-between">
					<div>
						<h1 className="text-3xl font-bold text-gray-900">Customers</h1>
						<p className="text-gray-600 mt-1">
							Manage your customer relationships
						</p>
					</div>
					<div className="flex items-center gap-3">
						<button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
							<Download size={18} />
							Export
						</button>
						<button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium">
							<Plus size={18} />
							Add Customer
						</button>
					</div>
				</div>

				{/* Stats Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
					<StatCard
						icon={Users}
						label="Total Customers"
						value={stats.totalCustomers}
						subValue={`${stats.activeCustomers} active`}
						color="blue"
						trend={12}
					/>
					<StatCard
						icon={Award}
						label="Premium Customers"
						value={stats.premiumCustomers}
						subValue="VIP members"
						color="yellow"
					/>
					<StatCard
						icon={DollarSign}
						label="Avg Customer Value"
						value={`₨${stats.averageLifetimeValue.toLocaleString()}`}
						subValue="Lifetime value"
						color="green"
						trend={8}
					/>
					<StatCard
						icon={Calendar}
						label="Avg Bookings"
						value={stats.averageBookings}
						subValue="Per customer"
						color="purple"
					/>
				</div>

				{/* Filters & Search */}
				<div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
					<div className="flex flex-wrap items-center gap-4">
						<div className="flex-1 min-w-[250px]">
							<div className="relative">
								<Search
									size={18}
									className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
								/>
								<input
									type="text"
									placeholder="Search customers..."
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
									className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
								/>
							</div>
						</div>

						<select
							value={filterStatus}
							onChange={(e) => setFilterStatus(e.target.value)}
							className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
						>
							<option value="all">All Customers</option>
							<option value="active">Active Only</option>
							<option value="inactive">Inactive</option>
							<option value="premium">Premium Only</option>
						</select>

						<select
							value={sortBy}
							onChange={(e) => setSortBy(e.target.value)}
							className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
						>
							<option value="recent">Recently Active</option>
							<option value="spending">Highest Spending</option>
							<option value="bookings">Most Bookings</option>
							<option value="name">Name (A-Z)</option>
						</select>

						<div className="flex bg-gray-100 rounded-lg p-1">
							<button
								onClick={() => setViewMode('grid')}
								className={`px-3 py-2 rounded font-medium text-sm ${
									viewMode === 'grid' ? 'bg-white shadow-sm' : ''
								}`}
							>
								Grid
							</button>
							<button
								onClick={() => setViewMode('list')}
								className={`px-3 py-2 rounded font-medium text-sm ${
									viewMode === 'list' ? 'bg-white shadow-sm' : ''
								}`}
							>
								List
							</button>
						</div>

						<button className="p-2 hover:bg-gray-100 rounded-lg">
							<RefreshCw size={18} className="text-gray-600" />
						</button>
					</div>
				</div>

				{/* Customers Display */}
				<div className="space-y-4">
					<div className="flex items-center justify-between">
						<h2 className="text-xl font-bold text-gray-900">
							{filteredCustomers.length} Customers
						</h2>
					</div>

					{viewMode === 'grid' ? (
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
							{filteredCustomers.map((customer) => (
								<CustomerCard key={customer.id} customer={customer} />
							))}
						</div>
					) : (
						<div className="space-y-3">
							{filteredCustomers.map((customer) => (
								<CustomerListItem key={customer.id} customer={customer} />
							))}
						</div>
					)}
				</div>
			</div>

			{/* Customer Detail Modal */}
			{selectedCustomer && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
					<div className="bg-white rounded-xl max-w-4xl w-full my-8">
						<div className="p-6 border-b border-gray-200 flex items-center justify-between">
							<h3 className="text-xl font-bold text-gray-900">
								Customer Profile
							</h3>
							<button
								onClick={() => setSelectedCustomer(null)}
								className="p-2 hover:bg-gray-100 rounded-lg"
							>
								<XCircle size={20} />
							</button>
						</div>

						<div className="p-6 max-h-[70vh] overflow-y-auto">
							{/* Customer Header */}
							<div className="flex items-start gap-6 mb-6 pb-6 border-b border-gray-200">
								<img
									src={selectedCustomer.avatar}
									alt={selectedCustomer.name}
									className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
								/>
								<div className="flex-1">
									<div className="flex items-center gap-3 mb-2">
										<h2 className="text-2xl font-bold text-gray-900">
											{selectedCustomer.name}
										</h2>
										{selectedCustomer.type === 'premium' && (
											<span className="px-3 py-1 bg-linear-to-r from-yellow-400 to-yellow-500 text-white text-sm font-bold rounded-full flex items-center gap-1">
												<Award size={14} />
												Premium
											</span>
										)}
										<span
											className={`px-3 py-1 rounded-full text-sm font-medium ${
												selectedCustomer.status === 'active'
													? 'bg-green-100 text-green-800'
													: 'bg-gray-100 text-gray-800'
											}`}
										>
											{selectedCustomer.status === 'active'
												? 'Active'
												: 'Inactive'}
										</span>
									</div>

									<div className="grid grid-cols-2 gap-4 mb-3">
										<div className="flex items-center gap-2 text-gray-600">
											<Mail size={16} />
											<span className="text-sm">{selectedCustomer.email}</span>
										</div>
										<div className="flex items-center gap-2 text-gray-600">
											<Phone size={16} />
											<span className="text-sm">{selectedCustomer.phone}</span>
										</div>
										<div className="flex items-center gap-2 text-gray-600">
											<MapPin size={16} />
											<span className="text-sm">
												{selectedCustomer.location.address}
											</span>
										</div>
										<div className="flex items-center gap-2 text-gray-600">
											<Calendar size={16} />
											<span className="text-sm">
												Joined{' '}
												{new Date(
													selectedCustomer.stats.joinedDate
												).toLocaleDateString()}
											</span>
										</div>
									</div>

									<div className="flex items-center gap-2">
										<Star
											size={18}
											className="text-yellow-500 fill-yellow-500"
										/>
										<span className="font-bold text-gray-900">
											{selectedCustomer.stats.averageRating}
										</span>
										<span className="text-sm text-gray-600">
											Average Rating
										</span>
									</div>
								</div>
							</div>

							{/* Stats Grid */}
							<div className="grid grid-cols-4 gap-4 mb-6">
								<div className="text-center p-4 bg-blue-50 rounded-lg">
									<p className="text-2xl font-bold text-blue-600">
										{selectedCustomer.stats.totalBookings}
									</p>
									<p className="text-sm text-gray-600 mt-1">Total Bookings</p>
								</div>
								<div className="text-center p-4 bg-green-50 rounded-lg">
									<p className="text-2xl font-bold text-green-600">
										{selectedCustomer.stats.completedBookings}
									</p>
									<p className="text-sm text-gray-600 mt-1">Completed</p>
								</div>
								<div className="text-center p-4 bg-purple-50 rounded-lg">
									<p className="text-2xl font-bold text-purple-600">
										₨{selectedCustomer.stats.totalSpent.toLocaleString()}
									</p>
									<p className="text-sm text-gray-600 mt-1">Total Spent</p>
								</div>
								<div className="text-center p-4 bg-orange-50 rounded-lg">
									<p className="text-2xl font-bold text-orange-600">
										₨
										{Math.round(
											selectedCustomer.stats.totalSpent /
												selectedCustomer.stats.totalBookings
										)}
									</p>
									<p className="text-sm text-gray-600 mt-1">Avg Per Booking</p>
								</div>
							</div>

							{/* Favorite Services */}
							<div className="mb-6">
								<h4 className="font-bold text-gray-900 mb-3">
									Favorite Services
								</h4>
								<div className="flex flex-wrap gap-2">
									{selectedCustomer.favoriteServices.map((service, idx) => (
										<span
											key={idx}
											className="px-3 py-2 bg-green-100 text-green-800 rounded-lg font-medium"
										>
											{service}
										</span>
									))}
								</div>
							</div>

							{/* Notes */}
							{selectedCustomer.notes && (
								<div className="mb-6">
									<h4 className="font-bold text-gray-900 mb-3">Notes</h4>
									<div className="p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
										<p className="text-sm text-gray-700">
											{selectedCustomer.notes}
										</p>
									</div>
								</div>
							)}

							{/* Recent Bookings */}
							<div>
								<h4 className="font-bold text-gray-900 mb-3">
									Recent Bookings
								</h4>
								<div className="space-y-2">
									{selectedCustomer.recentBookings.map((booking) => (
										<div
											key={booking.id}
											className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
										>
											<div className="flex-1">
												<h5 className="font-semibold text-gray-900">
													{booking.service}
												</h5>
												<p className="text-sm text-gray-600 mt-1">
													{new Date(booking.date).toLocaleDateString('en-US', {
														month: 'long',
														day: 'numeric',
														year: 'numeric',
													})}
												</p>
											</div>
											<div className="text-right">
												<p className="font-bold text-gray-900">
													₨{booking.amount.toLocaleString()}
												</p>
												<span className="inline-block mt-1 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
													{booking.status}
												</span>
											</div>
										</div>
									))}
								</div>
							</div>
						</div>

						<div className="p-6 border-t border-gray-200 flex gap-3">
							<button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
								<MessageCircle size={18} />
								Send Message
							</button>
							<button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
								<Phone size={18} />
								Call Customer
							</button>
							<button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium">
								<Plus size={18} />
								New Booking
							</button>
							<button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
								<Edit2 size={18} className="text-gray-600" />
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default CustomersScreen;
