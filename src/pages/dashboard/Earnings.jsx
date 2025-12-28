import React, { useState } from 'react';
import {
	DollarSign,
	TrendingUp,
	TrendingDown,
	Calendar,
	Download,
	CreditCard,
	Clock,
	CheckCircle,
	XCircle,
	Filter,
	Search,
	ArrowUpRight,
	ArrowDownRight,
	Eye,
	FileText,
	Wallet,
	BarChart3,
	PieChart,
	Activity,
	RefreshCw,
} from 'lucide-react';
import StatCard from '../../components/StatCard';

const EarningsScreen = () => {
	const [selectedPeriod, setSelectedPeriod] = useState('this_month');
	const [selectedYear, setSelectedYear] = useState('2024');
	const [showTransactionDetails, setShowTransactionDetails] = useState(null);

	// Mock earnings data
	const earningsStats = {
		totalEarnings: 145280,
		thisMonth: 12450,
		pending: 3200,
		withdrawn: 142080,
		averagePerJob: 932,
		completedJobs: 156,
		thisMonthGrowth: 18.5,
		lastWithdrawal: {
			amount: 15000,
			date: '2024-12-05',
			status: 'completed',
		},
	};

	const monthlyData = [
		{ month: 'Jan', earnings: 8500, jobs: 12, growth: 5.2 },
		{ month: 'Feb', earnings: 9200, jobs: 14, growth: 8.2 },
		{ month: 'Mar', earnings: 10100, jobs: 15, growth: 9.8 },
		{ month: 'Apr', earnings: 11800, jobs: 18, growth: 16.8 },
		{ month: 'May', earnings: 10500, jobs: 16, growth: -11.0 },
		{ month: 'Jun', earnings: 11200, jobs: 17, growth: 6.7 },
		{ month: 'Jul', earnings: 12800, jobs: 19, growth: 14.3 },
		{ month: 'Aug', earnings: 13200, jobs: 20, growth: 3.1 },
		{ month: 'Sep', earnings: 14100, jobs: 21, growth: 6.8 },
		{ month: 'Oct', earnings: 15300, jobs: 23, growth: 8.5 },
		{ month: 'Nov', earnings: 13800, jobs: 21, growth: -9.8 },
		{ month: 'Dec', earnings: 12450, jobs: 18, growth: 18.5 },
	];

	const transactions = [
		{
			id: 1,
			type: 'earning',
			customer: 'John Doe',
			service: 'Lawn Mowing',
			amount: 1200,
			date: '2024-12-09',
			time: '10:30 AM',
			status: 'completed',
			paymentMethod: 'card',
		},
		{
			id: 2,
			type: 'earning',
			customer: 'Sarah Smith',
			service: 'Garden Design',
			amount: 2500,
			date: '2024-12-08',
			time: '2:15 PM',
			status: 'completed',
			paymentMethod: 'bank_transfer',
		},
		{
			id: 3,
			type: 'withdrawal',
			customer: 'Bank Transfer',
			service: 'Withdrawal to Bank Account',
			amount: -15000,
			date: '2024-12-05',
			time: '11:00 AM',
			status: 'completed',
			paymentMethod: 'bank',
		},
		{
			id: 4,
			type: 'earning',
			customer: 'Mike Johnson',
			service: 'Tree Pruning',
			amount: 1800,
			date: '2024-12-07',
			time: '9:00 AM',
			status: 'pending',
			paymentMethod: 'cash',
		},
		{
			id: 5,
			type: 'earning',
			customer: 'Emily Brown',
			service: 'Fertilizing',
			amount: 950,
			date: '2024-12-06',
			time: '3:45 PM',
			status: 'completed',
			paymentMethod: 'card',
		},
		{
			id: 6,
			type: 'earning',
			customer: 'David Wilson',
			service: 'Lawn Care Package',
			amount: 3200,
			date: '2024-12-04',
			time: '8:30 AM',
			status: 'completed',
			paymentMethod: 'bank_transfer',
		},
	];

	const earningsByService = [
		{
			service: 'Lawn Mowing',
			amount: 45200,
			percentage: 31,
			color: 'bg-lime-500',
		},
		{
			service: 'Garden Design',
			amount: 38500,
			percentage: 27,
			color: 'bg-blue-500',
		},
		{
			service: 'Tree Pruning',
			amount: 28600,
			percentage: 20,
			color: 'bg-purple-500',
		},
		{
			service: 'Fertilizing',
			amount: 18480,
			percentage: 13,
			color: 'bg-yellow-500',
		},
		{
			service: 'Other Services',
			amount: 14500,
			percentage: 9,
			color: 'bg-gray-500',
		},
	];

	const upcomingPayments = [
		{
			customer: 'Alice Cooper',
			amount: 1500,
			dueDate: '2024-12-15',
			service: 'Lawn Maintenance',
		},
		{
			customer: 'Bob Dylan',
			amount: 2200,
			dueDate: '2024-12-18',
			service: 'Garden Renovation',
		},
		{
			customer: 'Carol King',
			amount: 800,
			dueDate: '2024-12-20',
			service: 'Plant Care',
		},
	];

	const TransactionRow = ({ transaction }) => (
		<div
			className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors cursor-pointer rounded-lg"
			onClick={() => setShowTransactionDetails(transaction)}
		>
			<div className="flex items-center gap-4 flex-1">
				<div
					className={`p-3 rounded-lg ${
						transaction.type === 'earning'
							? transaction.status === 'completed'
								? 'bg-lime-50'
								: 'bg-yellow-50'
							: 'bg-red-50'
					}`}
				>
					{transaction.type === 'earning' ? (
						transaction.status === 'completed' ? (
							<CheckCircle size={20} className="text-lime-600" />
						) : (
							<Clock size={20} className="text-yellow-600" />
						)
					) : (
						<ArrowUpRight size={20} className="text-red-600" />
					)}
				</div>

				<div className="flex-1">
					<div className="flex items-center gap-2 mb-1">
						<h4 className="font-semibold text-gray-900">
							{transaction.customer}
						</h4>
						{transaction.paymentMethod === 'card' && (
							<span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">
								Card
							</span>
						)}
						{transaction.paymentMethod === 'bank_transfer' && (
							<span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded">
								Bank
							</span>
						)}
						{transaction.paymentMethod === 'cash' && (
							<span className="px-2 py-0.5 bg-lime-100 text-lime-700 text-xs rounded">
								Cash
							</span>
						)}
					</div>
					<p className="text-sm text-gray-600">{transaction.service}</p>
					<p className="text-xs text-gray-500 mt-1">
						{transaction.date} • {transaction.time}
					</p>
				</div>
			</div>

			<div className="text-right">
				<p
					className={`text-lg font-bold ${
						transaction.amount > 0 ? 'text-lime-600' : 'text-red-600'
					}`}
				>
					{transaction.amount > 0 ? '+' : ''}₨
					{Math.abs(transaction.amount).toLocaleString()}
				</p>
				<span
					className={`px-2 py-1 rounded text-xs font-medium ${
						transaction.status === 'completed'
							? 'bg-lime-100 text-lime-700'
							: 'bg-yellow-100 text-yellow-700'
					}`}
				>
					{transaction.status === 'completed' ? 'Completed' : 'Pending'}
				</span>
			</div>
		</div>
	);

	return (
		<div className="min-h-screen bg-gray-50 p-6">
			<div className="max-w-7xl mx-auto space-y-6">
				{/* Header */}
				<div className="flex items-center justify-between">
					<div>
						<h1 className="text-3xl font-bold text-gray-900">Earnings</h1>
						<p className="text-gray-600 mt-1">
							Track your income and manage withdrawals
						</p>
					</div>
					<div className="flex items-center gap-3">
						<button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full hover:bg-gray-50 font-medium">
							<Download size={18} />
							Export Report
						</button>
						<button className="flex items-center gap-2 px-4 py-2 bg-lime-600 text-white rounded-full hover:bg-lime-700 font-medium">
							<Wallet size={18} />
							Request Withdrawal
						</button>
					</div>
				</div>

				{/* Stats Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
					<StatCard
						icon={DollarSign}
						label="Total Earnings"
						value={`₨${earningsStats.totalEarnings.toLocaleString()}`}
						subValue="All time"
						color="lime"
					/>
					<StatCard
						icon={TrendingUp}
						label="This Month"
						value={`₨${earningsStats.thisMonth.toLocaleString()}`}
						trend="up"
						trendValue={earningsStats.thisMonthGrowth}
						color="blue"
					/>
					<StatCard
						icon={Clock}
						label="Pending Amount"
						value={`₨${earningsStats.pending.toLocaleString()}`}
						subValue="3 pending payments"
						color="yellow"
					/>
					<StatCard
						icon={CheckCircle}
						label="Average Per Job"
						value={`₨${earningsStats.averagePerJob.toLocaleString()}`}
						subValue={`${earningsStats.completedJobs} completed jobs`}
						color="purple"
					/>
				</div>

				{/* Charts Row */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
					{/* Monthly Earnings Chart */}
					<div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
						<div className="flex items-center justify-between mb-6">
							<div>
								<h2 className="text-xl font-bold text-gray-900">
									Monthly Earnings
								</h2>
								<p className="text-sm text-gray-600 mt-1">
									Track your monthly income trends
								</p>
							</div>
							<div className="flex items-center gap-2">
								<select
									value={selectedYear}
									onChange={(e) => setSelectedYear(e.target.value)}
									className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
								>
									<option value="2024">2024</option>
									<option value="2023">2023</option>
									<option value="2022">2022</option>
								</select>
								<button className="p-2 hover:bg-gray-100 rounded-lg">
									<RefreshCw size={18} className="text-gray-600" />
								</button>
							</div>
						</div>

						<div className="space-y-3">
							{monthlyData.map((item, idx) => {
								const maxEarning = Math.max(
									...monthlyData.map((d) => d.earnings)
								);
								const width = (item.earnings / maxEarning) * 100;

								return (
									<div key={idx} className="group">
										<div className="flex items-center justify-between mb-1">
											<span className="text-sm font-medium text-gray-700 w-12">
												{item.month}
											</span>
											<div className="flex items-center gap-3 flex-1">
												<div className="flex-1 relative">
													<div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
														<div
															className="bg-linear-to-r from-lime-500 to-emerald-600 h-4 rounded-full transition-all duration-500 flex items-center justify-end px-3"
															style={{ width: `${width}%` }}
														>
															<span className="text-white text-xs font-bold">
																Rs {item.earnings.toLocaleString()}
															</span>
														</div>
													</div>
												</div>
												<div className="flex items-center gap-2 w-24">
													<span className="text-xs text-gray-600">
														{item.jobs} jobs
													</span>
													<div
														className={`flex items-center gap-1 text-xs font-medium ${
															item.growth >= 0
																? 'text-lime-600'
																: 'text-red-600'
														}`}
													>
														{item.growth >= 0 ? (
															<ArrowUpRight size={12} />
														) : (
															<ArrowDownRight size={12} />
														)}
														{Math.abs(item.growth)}%
													</div>
												</div>
											</div>
										</div>
									</div>
								);
							})}
						</div>
					</div>

					{/* Earnings Breakdown */}
					<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
						<div className="flex items-center justify-between mb-6">
							<h2 className="text-xl font-bold text-gray-900">
								By Service Type
							</h2>
							<PieChart size={20} className="text-gray-400" />
						</div>

						<div className="space-y-4">
							{earningsByService.map((item, idx) => (
								<div key={idx}>
									<div className="flex items-center justify-between mb-2">
										<div className="flex items-center gap-2">
											<div className={`w-3 h-3 rounded-full ${item.color}`} />
											<span className="text-sm font-medium text-gray-700">
												{item.service}
											</span>
										</div>
										<span className="text-sm font-bold text-gray-900">
											₨{item.amount.toLocaleString()}
										</span>
									</div>
									<div className="flex items-center gap-2">
										<div className="flex-1 bg-gray-100 rounded-full h-2">
											<div
												className={`${item.color} h-2 rounded-full transition-all`}
												style={{ width: `${item.percentage}%` }}
											/>
										</div>
										<span className="text-xs text-gray-600 w-10 text-right">
											{item.percentage}%
										</span>
									</div>
								</div>
							))}
						</div>

						<div className="mt-6 pt-6 border-t border-gray-200">
							<div className="flex items-center justify-between">
								<span className="text-sm font-bold text-gray-900">Total</span>
								<span className="text-lg font-bold text-lime-600">
									₨{earningsStats.totalEarnings.toLocaleString()}
								</span>
							</div>
						</div>
					</div>
				</div>

				{/* Transactions & Upcoming Payments */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
					{/* Recent Transactions */}
					<div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
						<div className="p-6 border-b border-gray-200">
							<div className="flex items-center justify-between">
								<div>
									<h2 className="text-xl font-bold text-gray-900">
										Recent Transactions
									</h2>
									<p className="text-sm text-gray-600 mt-1">
										Your latest earnings and withdrawals
									</p>
								</div>
								<div className="flex items-center gap-2">
									<button className="p-2 hover:bg-gray-100 rounded-lg">
										<Filter size={18} className="text-gray-600" />
									</button>
									<button className="p-2 hover:bg-gray-100 rounded-lg">
										<Search size={18} className="text-gray-600" />
									</button>
								</div>
							</div>
						</div>

						<div className="p-4 space-y-2 max-h-[600px] overflow-y-auto">
							{transactions.map((transaction) => (
								<TransactionRow
									key={transaction.id}
									transaction={transaction}
								/>
							))}
						</div>

						<div className="p-4 border-t border-gray-200">
							<button className="w-full py-2 text-lime-600 font-medium hover:bg-lime-50 rounded-lg transition-colors">
								View All Transactions
							</button>
						</div>
					</div>

					{/* Upcoming Payments & Quick Actions */}
					<div className="space-y-6">
						{/* Upcoming Payments */}
						<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
							<div className="flex items-center justify-between mb-4">
								<h3 className="text-lg font-bold text-gray-900">
									Upcoming Payments
								</h3>
								<Calendar size={18} className="text-gray-400" />
							</div>

							<div className="space-y-3">
								{upcomingPayments.map((payment, idx) => (
									<div
										key={idx}
										className="p-3 bg-blue-50 rounded-lg border border-blue-100"
									>
										<div className="flex items-center justify-between mb-1">
											<h4 className="font-semibold text-gray-900 text-sm">
												{payment.customer}
											</h4>
											<span className="text-sm font-bold text-lime-600">
												₨{payment.amount.toLocaleString()}
											</span>
										</div>
										<p className="text-xs text-gray-600 mb-1">
											{payment.service}
										</p>
										<div className="flex items-center text-xs text-gray-500">
											<Calendar size={12} className="mr-1" />
											Due: {new Date(payment.dueDate).toLocaleDateString()}
										</div>
									</div>
								))}
							</div>
						</div>

						{/* Last Withdrawal */}
						<div className="bg-linear-to-br from-lime-500 to-emerald-600 rounded-xl p-6 text-white shadow-lg">
							<div className="flex items-center gap-2 mb-3">
								<CheckCircle size={20} />
								<h3 className="font-bold">Last Withdrawal</h3>
							</div>
							<p className="text-3xl font-bold mb-2">
								₨{earningsStats.lastWithdrawal.amount.toLocaleString()}
							</p>
							<p className="text-lime-100 text-sm">
								{new Date(earningsStats.lastWithdrawal.date).toLocaleDateString(
									'en-US',
									{
										month: 'long',
										day: 'numeric',
										year: 'numeric',
									}
								)}
							</p>
							<div className="mt-4 pt-4 border-t border-lime-400">
								<p className="text-sm text-lime-100">Available Balance</p>
								<p className="text-2xl font-bold mt-1">
									₨{earningsStats.pending.toLocaleString()}
								</p>
							</div>
						</div>

						{/* Quick Stats */}
						<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
							<h3 className="font-bold text-gray-900 mb-4">Quick Stats</h3>
							<div className="space-y-3">
								<div className="flex items-center justify-between">
									<span className="text-sm text-gray-600">Total Withdrawn</span>
									<span className="font-bold text-gray-900">
										₨{earningsStats.withdrawn.toLocaleString()}
									</span>
								</div>
								<div className="flex items-center justify-between">
									<span className="text-sm text-gray-600">Completion Rate</span>
									<span className="font-bold text-lime-600">91%</span>
								</div>
								<div className="flex items-center justify-between">
									<span className="text-sm text-gray-600">
										Avg Response Time
									</span>
									<span className="font-bold text-blue-600">2 hours</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Transaction Details Modal */}
			{showTransactionDetails && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
					<div className="bg-white rounded-xl max-w-md w-full">
						<div className="p-6 border-b border-gray-200 flex items-center justify-between">
							<h3 className="text-xl font-bold text-gray-900">
								Transaction Details
							</h3>
							<button
								onClick={() => setShowTransactionDetails(null)}
								className="p-2 hover:bg-gray-100 rounded-lg"
							>
								<XCircle size={20} />
							</button>
						</div>

						<div className="p-6 space-y-4">
							<div className="text-center py-4">
								<div
									className={`inline-flex p-4 rounded-full mb-3 ${
										showTransactionDetails.amount > 0
											? 'bg-lime-100'
											: 'bg-red-100'
									}`}
								>
									{showTransactionDetails.amount > 0 ? (
										<DollarSign size={32} className="text-lime-600" />
									) : (
										<ArrowUpRight size={32} className="text-red-600" />
									)}
								</div>
								<p
									className={`text-3xl font-bold ${
										showTransactionDetails.amount > 0
											? 'text-lime-600'
											: 'text-red-600'
									}`}
								>
									{showTransactionDetails.amount > 0 ? '+' : ''}₨
									{Math.abs(showTransactionDetails.amount).toLocaleString()}
								</p>
							</div>

							<div className="space-y-3 pt-4 border-t border-gray-200">
								<div className="flex justify-between">
									<span className="text-gray-600">Type</span>
									<span className="font-semibold capitalize">
										{showTransactionDetails.type}
									</span>
								</div>
								<div className="flex justify-between">
									<span className="text-gray-600">Customer</span>
									<span className="font-semibold">
										{showTransactionDetails.customer}
									</span>
								</div>
								<div className="flex justify-between">
									<span className="text-gray-600">Service</span>
									<span className="font-semibold">
										{showTransactionDetails.service}
									</span>
								</div>
								<div className="flex justify-between">
									<span className="text-gray-600">Date</span>
									<span className="font-semibold">
										{showTransactionDetails.date}
									</span>
								</div>
								<div className="flex justify-between">
									<span className="text-gray-600">Time</span>
									<span className="font-semibold">
										{showTransactionDetails.time}
									</span>
								</div>
								<div className="flex justify-between">
									<span className="text-gray-600">Payment Method</span>
									<span className="font-semibold capitalize">
										{showTransactionDetails.paymentMethod.replace('_', ' ')}
									</span>
								</div>
								<div className="flex justify-between">
									<span className="text-gray-600">Status</span>
									<span
										className={`px-2 py-1 rounded text-xs font-medium ${
											showTransactionDetails.status === 'completed'
												? 'bg-lime-100 text-lime-700'
												: 'bg-yellow-100 text-yellow-700'
										}`}
									>
										{showTransactionDetails.status === 'completed'
											? 'Completed'
											: 'Pending'}
									</span>
								</div>
							</div>
						</div>

						<div className="p-6 border-t border-gray-200 flex gap-3">
							<button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
								<FileText size={18} className="inline mr-2" />
								Download Receipt
							</button>
							<button
								onClick={() => setShowTransactionDetails(null)}
								className="flex-1 px-4 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700 font-medium"
							>
								Close
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default EarningsScreen;
