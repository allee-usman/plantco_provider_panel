import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicRoute';
import RoleBaseRoute from './RoleBaseRoute';

import SignupPage from '../pages/auth/Signup';
import LoginPage from '../pages/auth/LoginPage';
import VerifyPage from '../pages/auth/VerifyPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import CompleteProfilePage from '../pages/auth/CompleteProfilePage';

import DashboardLayout from '../pages/dashboard/DashboardLayout';
import Overview from '../pages/dashboard/Overview';
import Bookings from '../pages/dashboard/Bookings';
import ProviderServicesPanel from '../pages/dashboard/Services';
import EarningsScreen from '../pages/dashboard/Earnings';
import CustomersScreen from '../pages/dashboard/Customers';
import Profile from '../pages/dashboard/Profile';
import ReviewsScreen from '../pages/dashboard/Reviews';
import ScheduleScreen from '../pages/dashboard/Schedule';
import MessagesScreen from '../pages/dashboard/MessagesScreen';
import SettingsScreen from '../pages/dashboard/SettingsScreen';
import AnalyticsScreen from '../pages/dashboard/AnalyticsScreen';

import Unauthorized from '../pages/Unauthorized';

export default function AppRoutes() {
	return (
		<BrowserRouter>
			<Routes>
				{/* Public Auth Routes */}
				<Route element={<PublicRoute />}>
					<Route path="/" element={<Navigate to="/signup" />} />
					<Route path="/signup" element={<SignupPage />} />
					<Route path="/login" element={<LoginPage />} />
					<Route path="/verify" element={<VerifyPage />} />
					<Route path="/forgot" element={<ForgotPasswordPage />} />
					<Route path="/complete-profile" element={<CompleteProfilePage />} />
				</Route>

				{/* Protected Provider Dashboard */}
				<Route element={<ProtectedRoute />}>
					<Route element={<RoleBaseRoute allowedRole="service_provider" />}>
						<Route path="/dashboard" element={<DashboardLayout />}>
							<Route index element={<Navigate to="overview" replace />} />
							<Route path="overview" element={<Overview />} />
							<Route path="services" element={<ProviderServicesPanel />} />
							<Route path="bookings" element={<Bookings />} />
							<Route path="earnings" element={<EarningsScreen />} />
							<Route path="customers" element={<CustomersScreen />} />
							<Route path="profile" element={<Profile />} />
							<Route path="reviews" element={<ReviewsScreen />} />
							<Route path="schedule" element={<ScheduleScreen />} />
							<Route path="messages" element={<MessagesScreen />} />
							<Route path="settings" element={<SettingsScreen />} />
							<Route path="analytics" element={<AnalyticsScreen />} />
						</Route>
					</Route>
				</Route>

				{/* Unauthorized */}
				<Route path="/unauthorized" element={<Unauthorized />} />
			</Routes>
		</BrowserRouter>
	);
}
