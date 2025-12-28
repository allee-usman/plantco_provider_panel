// src/pages/dashboard/DashboardLayout.jsx
import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
	Menu,
	X,
	Bell,
	UserCheck,
	LogOut,
	HelpCircle,
	ChevronDown,
} from 'lucide-react';
import logo from '../../assets/images/plantco-logo.png';
import { navigationItems } from '../../constants/constants';
import { useSelector } from 'react-redux';

export default function DashboardLayout() {
	const [sidebarOpen, setSidebarOpen] = useState(true);
	const [userMenuOpen, setUserMenuOpen] = useState(false);
	const location = useLocation();
	const navigate = useNavigate();
	const userMenuRef = useRef(null);

	const { user, loading } = useSelector((state) => state.auth);

	// Close user menu when clicking outside
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
				setUserMenuOpen(false);
			}
		};

		if (userMenuOpen) {
			document.addEventListener('mousedown', handleClickOutside);
		}

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [userMenuOpen]);

	const handleLogout = () => {
		setUserMenuOpen(false);
		// Remove auth data
		localStorage.removeItem('token');
		localStorage.removeItem('user');

		// Optional: clear sessionStorage
		sessionStorage.clear();

		// Redirect to login
		navigate('/login', { replace: true });
	};

	return (
		<div className="flex h-screen bg-gray-50 overflow-hidden">
			{/* Sidebar */}
			<aside
				className={`${
					sidebarOpen ? 'w-60' : 'w-20'
				} bg-white border-r border-gray-200 transition-all duration-300 flex flex-col`}
			>
				{/* Logo & Toggle */}
				<div className="h-16 border-b border-gray-200 flex items-center justify-between px-4 py-3.5">
					{sidebarOpen && (
						<a href="/dashboard" className="flex items-center">
							<img src={logo} alt="PlantCo Provider" className="h-8 w-auto" />
						</a>
					)}
					<button
						onClick={() => {
							setSidebarOpen(!sidebarOpen);
							setUserMenuOpen(false);
						}}
						className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
						title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
					>
						{sidebarOpen ? <X size={20} /> : <Menu size={20} />}
					</button>
				</div>

				{/* Navigation */}
				<nav className="flex-1 px-3 py-4 space-y-1">
					{navigationItems.map((item) => (
						<div key={item.id} className="relative group">
							<NavLink
								to={item.path}
								className={({ isActive }) =>
									`flex items-center gap-3 rounded-full transition-all duration-200
									${sidebarOpen ? 'px-4 py-2' : 'px-0 py-2 justify-center'}
									${
										isActive
											? 'bg-lime-50 text-lime-600 font-medium'
											: 'text-gray-700 hover:bg-gray-50'
									}`
								}
							>
								<div className="relative flex items-center justify-center w-5">
									<img src={item.icon} alt={item.label} className="h-5 w-5" />
									{item.badge && !sidebarOpen && (
										<span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
											{item.badge}
										</span>
									)}
								</div>

								{sidebarOpen && (
									<>
										<span className="flex-1">{item.label}</span>
										{item.badge && (
											<span className="bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5 min-w-5 text-center">
												{item.badge}
											</span>
										)}
									</>
								)}
							</NavLink>

							{/* Tooltip for collapsed sidebar */}
							{!sidebarOpen && (
								<div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none z-50">
									{item.label}
									{item.badge && (
										<span className="ml-2 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5">
											{item.badge}
										</span>
									)}
									{/* Tooltip arrow */}
									<div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
								</div>
							)}
						</div>
					))}
				</nav>

				{/* User Section */}
				<div className="cursor-pointer" ref={userMenuRef}>
					{/* Collapsed View - Avatar Only */}
					{!sidebarOpen && (
						<div className="relative p-3 flex justify-center group">
							<button
								onClick={() => setUserMenuOpen(!userMenuOpen)}
								className="cursor-pointer w-8 h-8 rounded-full overflow-hidden hover:ring-2 hover:ring-lime-500 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-lime-500"
							>
								<img
									src={user?.avatar?.url || '/default-avatar.png'}
									alt={user?.serviceProviderProfile?.businessName || 'User'}
									className="w-full h-full object-cover"
								/>
							</button>

							{/* Tooltip */}
							<div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none z-50">
								{user?.name || 'User'}
								<div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
							</div>

							{/* User Menu - Collapsed */}
							{userMenuOpen && (
								<div className="absolute left-full bottom-0 ml-2 w-64 bg-white border border-gray-200 rounded-xl shadow-xl z-50">
									{/* User Info */}
									<div className="px-4 py-3 border-b border-gray-200">
										<div className="flex items-center gap-3">
											<img
												src={user?.avatar?.url || '/default-avatar.png'}
												alt={user?.name || 'User'}
												className="w-10 h-10 rounded-full object-cover"
											/>
											<div className="flex-1 min-w-0">
												<p className="text-sm font-semibold text-gray-900 truncate">
													{user?.name || 'User'}
												</p>
												<p className="text-xs text-gray-500 truncate">
													@{user?.username || 'username'}
												</p>
											</div>
										</div>
									</div>

									{/* Menu Items */}
									<div className="py-2">
										<button
											onClick={() => {
												setUserMenuOpen(false);
												navigate('/profile');
											}}
											className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
										>
											<UserCheck size={16} className="text-gray-500" />
											<span>View Profile</span>
										</button>
										<button
											onClick={() => {
												setUserMenuOpen(false);
												navigate('/help');
											}}
											className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
										>
											<HelpCircle size={16} className="text-gray-500" />
											<span>Help & Support</span>
										</button>
									</div>

									{/* Logout */}
									<div className="border-t border-gray-200 py-2">
										<button
											onClick={handleLogout}
											className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
										>
											<LogOut size={16} />
											<span>Logout</span>
										</button>
									</div>
								</div>
							)}
						</div>
					)}

					{/* Expanded View - Full User Info */}
					{sidebarOpen && (
						<div className="relative">
							<button
								onClick={() => setUserMenuOpen(!userMenuOpen)}
								className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors"
							>
								<img
									src={user?.avatar?.url || '/default-avatar.png'}
									alt={user?.name || 'User'}
									className="w-10 h-10 rounded-full object-cover"
								/>
								<div className="flex-1 text-left min-w-0">
									<p className="text-sm font-semibold text-gray-900 truncate">
										{user?.name || 'User'}
									</p>
									<p className="text-xs text-gray-500 truncate">
										@{user?.username || 'username'}
									</p>
								</div>
								<ChevronDown
									size={16}
									className={`text-gray-400 transition-transform duration-200 ${
										userMenuOpen ? 'rotate-180' : ''
									}`}
								/>
							</button>

							{/* User Menu - Expanded */}
							{userMenuOpen && (
								<div className="absolute bottom-full left-4 right-4 mb-2 bg-white border border-gray-200 rounded-xl shadow-xl z-50">
									<div className="py-2">
										<button
											onClick={() => {
												setUserMenuOpen(false);
												navigate('/profile');
											}}
											className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
										>
											<UserCheck size={16} className="text-gray-500" />
											<span>View Profile</span>
										</button>
										<button
											onClick={() => {
												setUserMenuOpen(false);
												navigate('/help');
											}}
											className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
										>
											<HelpCircle size={16} className="text-gray-500" />
											<span>Help & Support</span>
										</button>
									</div>

									<div className="border-t border-gray-200 py-2">
										<button
											onClick={handleLogout}
											className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
										>
											<LogOut size={16} />
											<span>Logout</span>
										</button>
									</div>
								</div>
							)}
						</div>
					)}
				</div>
			</aside>

			{/* Main Content */}
			<div className="flex-1 flex flex-col overflow-hidden">
				{/* Header */}
				<header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between">
					<div>
						<h2 className="text-xl font-bold text-gray-900">
							{navigationItems.find((item) => item.path === location.pathname)
								?.label || 'Dashboard'}
						</h2>
						<p className="text-xs text-gray-500 mt-0.5">
							Welcome back,{' '}
							<span className="font-semibold">
								{user?.name || user?.username || 'User'}
							</span>
						</p>
					</div>

					<div className="flex items-center gap-3">
						{/* Notifications */}
						<button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors group">
							<Bell size={20} className="text-gray-700" />
							<span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>

							{/* Notification badge with count */}
							<span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
								3
							</span>
						</button>

						{/* Mobile: Avatar for small screens */}
						<div className="md:hidden">
							<img
								src={user?.avatar?.url || '/default-avatar.png'}
								alt={user?.name || 'User'}
								className="w-8 h-8 rounded-full object-cover ring-2 ring-gray-200"
							/>
						</div>
					</div>
				</header>

				{/* Dynamic Content */}
				<main className="flex-1 overflow-y-auto bg-gray-50">
					<div className="p-6">
						<Outlet />
					</div>
				</main>
			</div>
		</div>
	);
}
