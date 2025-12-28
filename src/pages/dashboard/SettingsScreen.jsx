import React, { useState } from 'react';
import {
	Settings,
	User,
	Bell,
	Lock,
	CreditCard,
	MapPin,
	Clock,
	Globe,
	Shield,
	Database,
	Eye,
	EyeOff,
	Save,
	X,
	Check,
	ChevronRight,
	Smartphone,
	Mail,
	Phone,
	Calendar,
	DollarSign,
	Trash2,
	LogOut,
	HelpCircle,
	FileText,
	AlertCircle,
	Info,
	Moon,
	Sun,
	Volume2,
	VolumeX,
	Wifi,
	WifiOff,
	ToggleLeft,
	ToggleRight,
	Camera,
	Edit2,
	Key,
	Zap,
	Package,
	Award,
} from 'lucide-react';

const SettingsScreen = () => {
	const [activeSection, setActiveSection] = useState('profile');
	const [showPasswordModal, setShowPasswordModal] = useState(false);
	const [showDeleteModal, setShowDeleteModal] = useState(false);

	// Settings state
	const [settings, setSettings] = useState({
		// Profile
		profile: {
			name: 'Ahmed Ali',
			email: 'ahmed.ali@example.com',
			phone: '+923001234567',
			businessName: 'Lime Gardens Pro',
			bio: 'Professional gardening service with over 10 years of experience.',
			avatar:
				'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
		},

		// Notifications
		notifications: {
			emailNotifications: true,
			smsNotifications: true,
			pushNotifications: true,
			bookingAlerts: true,
			messageAlerts: true,
			reviewAlerts: true,
			promotionalEmails: false,
			weeklyReport: true,
			soundEnabled: true,
		},

		// Privacy & Security
		privacy: {
			profileVisibility: 'public', // public, customers, private
			showPhone: true,
			showEmail: false,
			showLocation: true,
			twoFactorAuth: false,
			sessionTimeout: 30, // minutes
		},

		// Working Hours
		workingHours: {
			monday: { enabled: true, start: '08:00', end: '18:00' },
			tuesday: { enabled: true, start: '08:00', end: '18:00' },
			wednesday: { enabled: true, start: '08:00', end: '18:00' },
			thursday: { enabled: true, start: '08:00', end: '18:00' },
			friday: { enabled: true, start: '08:00', end: '18:00' },
			saturday: { enabled: true, start: '09:00', end: '16:00' },
			sunday: { enabled: false, start: '08:00', end: '18:00' },
		},

		// Preferences
		preferences: {
			theme: 'light', // light, dark, auto
			language: 'en',
			currency: 'PKR',
			timezone: 'Asia/Karachi',
			dateFormat: 'MM/DD/YYYY',
			autoAcceptBookings: false,
			maxBookingsPerDay: 5,
			minimumNotice: 24, // hours
		},

		// Payment
		payment: {
			bankName: 'Meezan Bank',
			accountNumber: '****1234',
			accountHolder: 'Ahmed Ali',
			taxId: 'TAX-123456',
			preferredMethod: 'bank_transfer', // bank_transfer, cash, online
		},
	});

	const [passwords, setPasswords] = useState({
		current: '',
		new: '',
		confirm: '',
	});

	const navigationItems = [
		{ id: 'profile', icon: User, label: 'Profile Settings' },
		{ id: 'notifications', icon: Bell, label: 'Notifications' },
		{ id: 'privacy', icon: Shield, label: 'Privacy & Security' },
		{ id: 'hours', icon: Clock, label: 'Working Hours' },
		{ id: 'preferences', icon: Settings, label: 'Preferences' },
		{ id: 'payment', icon: CreditCard, label: 'Payment & Billing' },
		{ id: 'help', icon: HelpCircle, label: 'Help & Support' },
	];

	const ToggleSwitch = ({ enabled, onChange }) => (
		<button
			onClick={() => onChange(!enabled)}
			className={`relative w-12 h-6 rounded-full transition-colors ${
				enabled ? 'bg-lime-600' : 'bg-gray-300'
			}`}
		>
			<div
				className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
					enabled ? 'translate-x-6' : 'translate-x-0.5'
				}`}
			/>
		</button>
	);

	const SettingRow = ({ icon: Icon, label, description, children }) => (
		<div className="flex items-start justify-between py-4 border-b border-gray-200">
			<div className="flex items-start gap-3 flex-1">
				{Icon && <Icon size={20} className="text-gray-600 mt-1" />}
				<div>
					<h4 className="font-semibold text-gray-900">{label}</h4>
					{description && (
						<p className="text-sm text-gray-600 mt-1">{description}</p>
					)}
				</div>
			</div>
			<div className="ml-4">{children}</div>
		</div>
	);

	const renderProfileSettings = () => (
		<div className="space-y-6">
			<div>
				<h2 className="text-2xl font-bold text-gray-900 mb-2">
					Profile Settings
				</h2>
				<p className="text-gray-600">
					Manage your personal and business information
				</p>
			</div>

			{/* Profile Photo */}
			<div className="flex items-center gap-6 p-6 bg-gray-50 rounded-xl">
				<div className="relative">
					<img
						src={settings.profile.avatar}
						alt="Profile"
						className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
					/>
					<button className="absolute bottom-0 right-0 p-2 bg-lime-600 text-white rounded-full hover:bg-lime-700 shadow-lg">
						<Camera size={16} />
					</button>
				</div>
				<div>
					<h3 className="font-bold text-gray-900 mb-1">Profile Photo</h3>
					<p className="text-sm text-gray-600 mb-3">
						JPG, PNG or GIF. Max size 2MB.
					</p>
					<div className="flex gap-2">
						<button className="px-4 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700 font-medium text-sm">
							Upload New
						</button>
						<button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium text-sm">
							Remove
						</button>
					</div>
				</div>
			</div>

			{/* Basic Info */}
			<div className="space-y-4">
				<h3 className="font-bold text-gray-900">Basic Information</h3>

				<div className="grid grid-cols-2 gap-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Full Name
						</label>
						<input
							type="text"
							value={settings.profile.name}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Business Name
						</label>
						<input
							type="text"
							value={settings.profile.businessName}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Email Address
						</label>
						<input
							type="email"
							value={settings.profile.email}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Phone Number
						</label>
						<input
							type="tel"
							value={settings.profile.phone}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
						/>
					</div>
				</div>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Bio
					</label>
					<textarea
						value={settings.profile.bio}
						rows={4}
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
					/>
					<p className="text-xs text-gray-500 mt-1">
						{settings.profile.bio.length}/400 characters
					</p>
				</div>
			</div>

			{/* Password Change */}
			<div className="p-6 bg-yellow-50 border border-yellow-200 rounded-xl">
				<div className="flex items-start gap-3">
					<Key size={20} className="text-yellow-600 mt-0.5" />
					<div className="flex-1">
						<h4 className="font-bold text-gray-900 mb-1">Password</h4>
						<p className="text-sm text-gray-600 mb-3">
							Last changed 30 days ago. We recommend changing your password
							regularly.
						</p>
						<button
							onClick={() => setShowPasswordModal(true)}
							className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 font-medium text-sm"
						>
							Change Password
						</button>
					</div>
				</div>
			</div>
		</div>
	);

	const renderNotifications = () => (
		<div className="space-y-6">
			<div>
				<h2 className="text-2xl font-bold text-gray-900 mb-2">Notifications</h2>
				<p className="text-gray-600">Manage how you receive notifications</p>
			</div>

			<div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-200">
				<SettingRow
					icon={Mail}
					label="Email Notifications"
					description="Receive notifications via email"
				>
					<ToggleSwitch
						enabled={settings.notifications.emailNotifications}
						onChange={(val) =>
							setSettings({
								...settings,
								notifications: {
									...settings.notifications,
									emailNotifications: val,
								},
							})
						}
					/>
				</SettingRow>

				<SettingRow
					icon={Smartphone}
					label="SMS Notifications"
					description="Receive text messages for important updates"
				>
					<ToggleSwitch
						enabled={settings.notifications.smsNotifications}
						onChange={(val) =>
							setSettings({
								...settings,
								notifications: {
									...settings.notifications,
									smsNotifications: val,
								},
							})
						}
					/>
				</SettingRow>

				<SettingRow
					icon={Bell}
					label="Push Notifications"
					description="Get push notifications on your device"
				>
					<ToggleSwitch
						enabled={settings.notifications.pushNotifications}
						onChange={(val) =>
							setSettings({
								...settings,
								notifications: {
									...settings.notifications,
									pushNotifications: val,
								},
							})
						}
					/>
				</SettingRow>

				<SettingRow
					icon={Calendar}
					label="Booking Alerts"
					description="Get notified about new bookings"
				>
					<ToggleSwitch
						enabled={settings.notifications.bookingAlerts}
						onChange={(val) =>
							setSettings({
								...settings,
								notifications: {
									...settings.notifications,
									bookingAlerts: val,
								},
							})
						}
					/>
				</SettingRow>

				<SettingRow
					icon={Bell}
					label="Message Alerts"
					description="Get notified when customers message you"
				>
					<ToggleSwitch
						enabled={settings.notifications.messageAlerts}
						onChange={(val) =>
							setSettings({
								...settings,
								notifications: {
									...settings.notifications,
									messageAlerts: val,
								},
							})
						}
					/>
				</SettingRow>

				<SettingRow
					icon={Award}
					label="Review Alerts"
					description="Get notified about new reviews"
				>
					<ToggleSwitch
						enabled={settings.notifications.reviewAlerts}
						onChange={(val) =>
							setSettings({
								...settings,
								notifications: { ...settings.notifications, reviewAlerts: val },
							})
						}
					/>
				</SettingRow>

				<SettingRow
					icon={Package}
					label="Promotional Emails"
					description="Receive updates about new features and offers"
				>
					<ToggleSwitch
						enabled={settings.notifications.promotionalEmails}
						onChange={(val) =>
							setSettings({
								...settings,
								notifications: {
									...settings.notifications,
									promotionalEmails: val,
								},
							})
						}
					/>
				</SettingRow>

				<SettingRow
					icon={FileText}
					label="Weekly Report"
					description="Receive weekly performance summary"
				>
					<ToggleSwitch
						enabled={settings.notifications.weeklyReport}
						onChange={(val) =>
							setSettings({
								...settings,
								notifications: { ...settings.notifications, weeklyReport: val },
							})
						}
					/>
				</SettingRow>

				<SettingRow
					icon={Volume2}
					label="Sound Effects"
					description="Play sounds for notifications"
				>
					<ToggleSwitch
						enabled={settings.notifications.soundEnabled}
						onChange={(val) =>
							setSettings({
								...settings,
								notifications: { ...settings.notifications, soundEnabled: val },
							})
						}
					/>
				</SettingRow>
			</div>
		</div>
	);

	const renderPrivacy = () => (
		<div className="space-y-6">
			<div>
				<h2 className="text-2xl font-bold text-gray-900 mb-2">
					Privacy & Security
				</h2>
				<p className="text-gray-600">
					Control your privacy and security settings
				</p>
			</div>

			{/* Profile Visibility */}
			<div>
				<h3 className="font-bold text-gray-900 mb-4">Profile Visibility</h3>
				<div className="space-y-3">
					<label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
						<input
							type="radio"
							name="visibility"
							checked={settings.privacy.profileVisibility === 'public'}
							onChange={() =>
								setSettings({
									...settings,
									privacy: { ...settings.privacy, profileVisibility: 'public' },
								})
							}
							className="w-4 h-4 text-lime-600"
						/>
						<div className="ml-3">
							<p className="font-semibold text-gray-900">Public</p>
							<p className="text-sm text-gray-600">
								Everyone can see your profile
							</p>
						</div>
					</label>
					<label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
						<input
							type="radio"
							name="visibility"
							checked={settings.privacy.profileVisibility === 'customers'}
							onChange={() =>
								setSettings({
									...settings,
									privacy: {
										...settings.privacy,
										profileVisibility: 'customers',
									},
								})
							}
							className="w-4 h-4 text-lime-600"
						/>
						<div className="ml-3">
							<p className="font-semibold text-gray-900">Customers Only</p>
							<p className="text-sm text-gray-600">
								Only your customers can see your profile
							</p>
						</div>
					</label>
					<label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
						<input
							type="radio"
							name="visibility"
							checked={settings.privacy.profileVisibility === 'private'}
							onChange={() =>
								setSettings({
									...settings,
									privacy: {
										...settings.privacy,
										profileVisibility: 'private',
									},
								})
							}
							className="w-4 h-4 text-lime-600"
						/>
						<div className="ml-3">
							<p className="font-semibold text-gray-900">Private</p>
							<p className="text-sm text-gray-600">
								Your profile is hidden from search
							</p>
						</div>
					</label>
				</div>
			</div>

			{/* Contact Visibility */}
			<div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-200">
				<SettingRow
					icon={Phone}
					label="Show Phone Number"
					description="Display your phone number on your profile"
				>
					<ToggleSwitch
						enabled={settings.privacy.showPhone}
						onChange={(val) =>
							setSettings({
								...settings,
								privacy: { ...settings.privacy, showPhone: val },
							})
						}
					/>
				</SettingRow>

				<SettingRow
					icon={Mail}
					label="Show Email Address"
					description="Display your email address on your profile"
				>
					<ToggleSwitch
						enabled={settings.privacy.showEmail}
						onChange={(val) =>
							setSettings({
								...settings,
								privacy: { ...settings.privacy, showEmail: val },
							})
						}
					/>
				</SettingRow>

				<SettingRow
					icon={MapPin}
					label="Show Location"
					description="Display your business location"
				>
					<ToggleSwitch
						enabled={settings.privacy.showLocation}
						onChange={(val) =>
							setSettings({
								...settings,
								privacy: { ...settings.privacy, showLocation: val },
							})
						}
					/>
				</SettingRow>
			</div>

			{/* Security */}
			<div>
				<h3 className="font-bold text-gray-900 mb-4">Security</h3>
				<div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-200">
					<SettingRow
						icon={Shield}
						label="Two-Factor Authentication"
						description="Add an extra layer of security to your account"
					>
						<ToggleSwitch
							enabled={settings.privacy.twoFactorAuth}
							onChange={(val) =>
								setSettings({
									...settings,
									privacy: { ...settings.privacy, twoFactorAuth: val },
								})
							}
						/>
					</SettingRow>

					<div className="p-4">
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Session Timeout
						</label>
						<select
							value={settings.privacy.sessionTimeout}
							onChange={(e) =>
								setSettings({
									...settings,
									privacy: {
										...settings.privacy,
										sessionTimeout: parseInt(e.target.value),
									},
								})
							}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
						>
							<option value="15">15 minutes</option>
							<option value="30">30 minutes</option>
							<option value="60">1 hour</option>
							<option value="120">2 hours</option>
							<option value="0">Never</option>
						</select>
					</div>
				</div>
			</div>
		</div>
	);

	const renderWorkingHours = () => {
		const days = [
			'monday',
			'tuesday',
			'wednesday',
			'thursday',
			'friday',
			'saturday',
			'sunday',
		];
		const dayLabels = {
			monday: 'Monday',
			tuesday: 'Tuesday',
			wednesday: 'Wednesday',
			thursday: 'Thursday',
			friday: 'Friday',
			saturday: 'Saturday',
			sunday: 'Sunday',
		};

		return (
			<div className="space-y-6">
				<div>
					<h2 className="text-2xl font-bold text-gray-900 mb-2">
						Working Hours
					</h2>
					<p className="text-gray-600">
						Set your availability for each day of the week
					</p>
				</div>

				<div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-200">
					{days.map((day) => (
						<div key={day} className="p-4">
							<div className="flex items-center justify-between mb-3">
								<div className="flex items-center gap-3">
									<input
										type="checkbox"
										checked={settings.workingHours[day].enabled}
										onChange={(e) =>
											setSettings({
												...settings,
												workingHours: {
													...settings.workingHours,
													[day]: {
														...settings.workingHours[day],
														enabled: e.target.checked,
													},
												},
											})
										}
										className="w-4 h-4 text-lime-600 rounded"
									/>
									<h4 className="font-semibold text-gray-900">
										{dayLabels[day]}
									</h4>
								</div>
								{!settings.workingHours[day].enabled && (
									<span className="text-sm text-gray-500">Closed</span>
								)}
							</div>

							{settings.workingHours[day].enabled && (
								<div className="grid grid-cols-2 gap-4 ml-7">
									<div>
										<label className="block text-xs text-gray-600 mb-1">
											Start Time
										</label>
										<input
											type="time"
											value={settings.workingHours[day].start}
											onChange={(e) =>
												setSettings({
													...settings,
													workingHours: {
														...settings.workingHours,
														[day]: {
															...settings.workingHours[day],
															start: e.target.value,
														},
													},
												})
											}
											className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
										/>
									</div>
									<div>
										<label className="block text-xs text-gray-600 mb-1">
											End Time
										</label>
										<input
											type="time"
											value={settings.workingHours[day].end}
											onChange={(e) =>
												setSettings({
													...settings,
													workingHours: {
														...settings.workingHours,
														[day]: {
															...settings.workingHours[day],
															end: e.target.value,
														},
													},
												})
											}
											className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
										/>
									</div>
								</div>
							)}
						</div>
					))}
				</div>

				<div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
					<div className="flex items-start gap-3">
						<Info size={20} className="text-blue-600 mt-0.5" />
						<div>
							<h4 className="font-semibold text-blue-900 mb-1">Quick Tip</h4>
							<p className="text-sm text-blue-700">
								Customers can only book during your working hours. Make sure to
								update your schedule for holidays and special occasions.
							</p>
						</div>
					</div>
				</div>
			</div>
		);
	};

	const renderPreferences = () => (
		<div className="space-y-6">
			<div>
				<h2 className="text-2xl font-bold text-gray-900 mb-2">Preferences</h2>
				<p className="text-gray-600">Customize your app experience</p>
			</div>

			{/* Appearance */}
			<div>
				<h3 className="font-bold text-gray-900 mb-4">Appearance</h3>
				<div className="grid grid-cols-3 gap-4">
					<button className="p-4 border-2 border-lime-600 rounded-xl bg-white">
						<Sun size={24} className="mx-auto mb-2 text-yellow-500" />
						<p className="text-sm font-semibold">Light</p>
					</button>
					<button className="p-4 border-2 border-gray-300 rounded-xl hover:border-gray-400">
						<Moon size={24} className="mx-auto mb-2 text-gray-600" />
						<p className="text-sm font-semibold">Dark</p>
					</button>
					<button className="p-4 border-2 border-gray-300 rounded-xl hover:border-gray-400">
						<Zap size={24} className="mx-auto mb-2 text-blue-600" />
						<p className="text-sm font-semibold">Auto</p>
					</button>
				</div>
			</div>

			{/* Regional Settings */}
			<div>
				<h3 className="font-bold text-gray-900 mb-4">Regional Settings</h3>
				<div className="grid grid-cols-2 gap-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Language
						</label>
						<select
							value={settings.preferences.language}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
						>
							<option value="en">English</option>
							<option value="ur">Urdu</option>
							<option value="ar">Arabic</option>
						</select>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Currency
						</label>
						<select
							value={settings.preferences.currency}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
						>
							<option value="PKR">PKR - Pakistani Rupee</option>
							<option value="USD">USD - US Dollar</option>
							<option value="EUR">EUR - Euro</option>
						</select>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Timezone
						</label>
						<select
							value={settings.preferences.timezone}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
						>
							<option value="Asia/Karachi">Asia/Karachi (PKT)</option>
							<option value="Asia/Dubai">Asia/Dubai (GST)</option>
							<option value="UTC">UTC</option>
						</select>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Date Format
						</label>
						<select
							value={settings.preferences.dateFormat}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
						>
							<option value="MM/DD/YYYY">MM/DD/YYYY</option>
							<option value="DD/MM/YYYY">DD/MM/YYYY</option>
							<option value="YYYY-MM-DD">YYYY-MM-DD</option>
						</select>
					</div>
				</div>
			</div>

			{/* Booking Preferences */}
			<div>
				<h3 className="font-bold text-gray-900 mb-4">Booking Preferences</h3>
				<div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-200">
					<SettingRow
						icon={Zap}
						label="Auto-Accept Bookings"
						description="Automatically accept booking requests"
					>
						<ToggleSwitch
							enabled={settings.preferences.autoAcceptBookings}
							onChange={(val) =>
								setSettings({
									...settings,
									preferences: {
										...settings.preferences,
										autoAcceptBookings: val,
									},
								})
							}
						/>
					</SettingRow>

					<div className="p-4">
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Maximum Bookings Per Day
						</label>
						<input
							type="number"
							min="1"
							max="20"
							value={settings.preferences.maxBookingsPerDay}
							onChange={(e) =>
								setSettings({
									...settings,
									preferences: {
										...settings.preferences,
										maxBookingsPerDay: parseInt(e.target.value),
									},
								})
							}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
						/>
					</div>

					<div className="p-4">
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Minimum Notice Period (hours)
						</label>
						<select
							value={settings.preferences.minimumNotice}
							onChange={(e) =>
								setSettings({
									...settings,
									preferences: {
										...settings.preferences,
										minimumNotice: parseInt(e.target.value),
									},
								})
							}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
						>
							<option value="0">Immediate</option>
							<option value="2">2 hours</option>
							<option value="4">4 hours</option>
							<option value="12">12 hours</option>
							<option value="24">24 hours</option>
							<option value="48">48 hours</option>
						</select>
					</div>
				</div>
			</div>
		</div>
	);

	const renderPayment = () => (
		<div className="space-y-6">
			<div>
				<h2 className="text-2xl font-bold text-gray-900 mb-2">
					Payment & Billing
				</h2>
				<p className="text-gray-600">
					Manage your payment methods and billing information
				</p>
			</div>

			{/* Bank Account */}
			<div className="p-6 bg-white border border-gray-200 rounded-xl">
				<div className="flex items-start justify-between mb-4">
					<div className="flex items-center gap-3">
						<div className="p-3 bg-lime-100 rounded-lg">
							<CreditCard size={24} className="text-lime-600" />
						</div>
						<div>
							<h3 className="font-bold text-gray-900">
								{settings.payment.bankName}
							</h3>
							<p className="text-sm text-gray-600">
								Account: {settings.payment.accountNumber}
							</p>
						</div>
					</div>
					<span className="px-3 py-1 bg-lime-100 text-lime-800 text-sm font-medium rounded-full">
						Primary
					</span>
				</div>
				<button className="flex items-center gap-2 text-lime-600 hover:text-lime-700 font-medium text-sm">
					<Edit2 size={16} />
					Edit Account Details
				</button>
			</div>

			{/* Payment Details */}
			<div>
				<h3 className="font-bold text-gray-900 mb-4">Payment Information</h3>
				<div className="grid grid-cols-2 gap-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Account Holder Name
						</label>
						<input
							type="text"
							value={settings.payment.accountHolder}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Tax ID / NTN
						</label>
						<input
							type="text"
							value={settings.payment.taxId}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
						/>
					</div>
				</div>
			</div>

			{/* Preferred Payment Method */}
			<div>
				<h3 className="font-bold text-gray-900 mb-4">
					Preferred Payment Method
				</h3>
				<div className="space-y-3">
					<label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50">
						<input
							type="radio"
							name="paymentMethod"
							checked={settings.payment.preferredMethod === 'bank_transfer'}
							className="w-4 h-4 text-lime-600"
						/>
						<div className="ml-3">
							<p className="font-semibold text-gray-900">Bank Transfer</p>
							<p className="text-sm text-gray-600">
								Direct deposit to your bank account
							</p>
						</div>
					</label>
					<label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50">
						<input
							type="radio"
							name="paymentMethod"
							checked={settings.payment.preferredMethod === 'cash'}
							className="w-4 h-4 text-lime-600"
						/>
						<div className="ml-3">
							<p className="font-semibold text-gray-900">Cash</p>
							<p className="text-sm text-gray-600">Collect payment in cash</p>
						</div>
					</label>
					<label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50">
						<input
							type="radio"
							name="paymentMethod"
							checked={settings.payment.preferredMethod === 'online'}
							className="w-4 h-4 text-lime-600"
						/>
						<div className="ml-3">
							<p className="font-semibold text-gray-900">Online Payment</p>
							<p className="text-sm text-gray-600">
								JazzCash, Easypaisa, or card payment
							</p>
						</div>
					</label>
				</div>
			</div>

			{/* Withdrawal History */}
			<div>
				<h3 className="font-bold text-gray-900 mb-4">Recent Withdrawals</h3>
				<div className="space-y-2">
					{[
						{ date: '2024-12-05', amount: 15000, status: 'completed' },
						{ date: '2024-11-20', amount: 12000, status: 'completed' },
						{ date: '2024-11-05', amount: 18000, status: 'completed' },
					].map((withdrawal, idx) => (
						<div
							key={idx}
							className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
						>
							<div>
								<p className="font-semibold text-gray-900">Withdrawal</p>
								<p className="text-sm text-gray-600">
									{new Date(withdrawal.date).toLocaleDateString()}
								</p>
							</div>
							<div className="text-right">
								<p className="font-bold text-gray-900">
									₨{withdrawal.amount.toLocaleString()}
								</p>
								<span className="text-xs text-lime-600 font-medium">
									Completed
								</span>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);

	const renderHelp = () => (
		<div className="space-y-6">
			<div>
				<h2 className="text-2xl font-bold text-gray-900 mb-2">
					Help & Support
				</h2>
				<p className="text-gray-600">Get help and manage your account</p>
			</div>

			{/* Quick Actions */}
			<div className="grid grid-cols-2 gap-4">
				<button className="p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-lime-500 transition-colors text-left">
					<HelpCircle size={32} className="text-lime-600 mb-3" />
					<h3 className="font-bold text-gray-900 mb-1">Help Center</h3>
					<p className="text-sm text-gray-600">Browse articles and guides</p>
				</button>
				<button className="p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-lime-500 transition-colors text-left">
					<Mail size={32} className="text-blue-600 mb-3" />
					<h3 className="font-bold text-gray-900 mb-1">Contact Support</h3>
					<p className="text-sm text-gray-600">Get help from our team</p>
				</button>
				<button className="p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-lime-500 transition-colors text-left">
					<FileText size={32} className="text-purple-600 mb-3" />
					<h3 className="font-bold text-gray-900 mb-1">Documentation</h3>
					<p className="text-sm text-gray-600">Read detailed guides</p>
				</button>
				<button className="p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-lime-500 transition-colors text-left">
					<AlertCircle size={32} className="text-orange-600 mb-3" />
					<h3 className="font-bold text-gray-900 mb-1">Report Issue</h3>
					<p className="text-sm text-gray-600">Report bugs or problems</p>
				</button>
			</div>

			{/* Account Actions */}
			<div>
				<h3 className="font-bold text-gray-900 mb-4">Account Actions</h3>
				<div className="space-y-3">
					<button className="w-full flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">
						<div className="flex items-center gap-3">
							<Database size={20} className="text-gray-600" />
							<div className="text-left">
								<p className="font-semibold text-gray-900">Download My Data</p>
								<p className="text-sm text-gray-600">
									Export all your account data
								</p>
							</div>
						</div>
						<ChevronRight size={20} className="text-gray-400" />
					</button>

					<button className="w-full flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">
						<div className="flex items-center gap-3">
							<LogOut size={20} className="text-gray-600" />
							<div className="text-left">
								<p className="font-semibold text-gray-900">Sign Out</p>
								<p className="text-sm text-gray-600">
									Sign out from all devices
								</p>
							</div>
						</div>
						<ChevronRight size={20} className="text-gray-400" />
					</button>

					<button
						onClick={() => setShowDeleteModal(true)}
						className="w-full flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100"
					>
						<div className="flex items-center gap-3">
							<Trash2 size={20} className="text-red-600" />
							<div className="text-left">
								<p className="font-semibold text-red-900">Delete Account</p>
								<p className="text-sm text-red-700">
									Permanently delete your account
								</p>
							</div>
						</div>
						<ChevronRight size={20} className="text-red-400" />
					</button>
				</div>
			</div>

			{/* App Info */}
			<div className="p-4 bg-gray-100 rounded-xl">
				<div className="flex items-center justify-between text-sm text-gray-600">
					<span>App Version</span>
					<span className="font-semibold">v2.1.0</span>
				</div>
				<div className="flex items-center justify-between text-sm text-gray-600 mt-2">
					<span>Last Updated</span>
					<span className="font-semibold">Dec 10, 2024</span>
				</div>
			</div>
		</div>
	);

	const renderContent = () => {
		switch (activeSection) {
			case 'profile':
				return renderProfileSettings();
			case 'notifications':
				return renderNotifications();
			case 'privacy':
				return renderPrivacy();
			case 'hours':
				return renderWorkingHours();
			case 'preferences':
				return renderPreferences();
			case 'payment':
				return renderPayment();
			case 'help':
				return renderHelp();
			default:
				return renderProfileSettings();
		}
	};

	return (
		<div className="min-h-screen bg-gray-50 flex">
			{/* Sidebar Navigation */}
			<div className="w-72 bg-white border-r border-gray-200 p-6">
				<h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>
				<nav className="space-y-2">
					{navigationItems.map((item) => (
						<button
							key={item.id}
							onClick={() => setActiveSection(item.id)}
							className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
								activeSection === item.id
									? 'bg-lime-50 text-lime-600 font-semibold'
									: 'text-gray-700 hover:bg-gray-50'
							}`}
						>
							<item.icon size={20} />
							<span>{item.label}</span>
						</button>
					))}
				</nav>
			</div>

			{/* Main Content Area */}
			<div className="flex-1 p-8 overflow-y-auto">
				<div className="max-w-4xl">
					{renderContent()}

					{/* Save Button */}
					{activeSection !== 'help' && (
						<div className="mt-8 flex items-center justify-end gap-3">
							<button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
								Cancel
							</button>
							<button className="px-6 py-3 bg-lime-600 text-white rounded-lg hover:bg-lime-700 font-medium flex items-center gap-2">
								<Save size={18} />
								Save Changes
							</button>
						</div>
					)}
				</div>
			</div>

			{/* Change Password Modal */}
			{showPasswordModal && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
					<div className="bg-white rounded-xl max-w-md w-full">
						<div className="p-6 border-b border-gray-200 flex items-center justify-between">
							<h3 className="text-xl font-bold text-gray-900">
								Change Password
							</h3>
							<button
								onClick={() => setShowPasswordModal(false)}
								className="p-2 hover:bg-gray-100 rounded-lg"
							>
								<X size={20} />
							</button>
						</div>

						<div className="p-6 space-y-4">
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Current Password
								</label>
								<input
									type="password"
									value={passwords.current}
									onChange={(e) =>
										setPasswords({ ...passwords, current: e.target.value })
									}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
								/>
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									New Password
								</label>
								<input
									type="password"
									value={passwords.new}
									onChange={(e) =>
										setPasswords({ ...passwords, new: e.target.value })
									}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
								/>
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Confirm New Password
								</label>
								<input
									type="password"
									value={passwords.confirm}
									onChange={(e) =>
										setPasswords({ ...passwords, confirm: e.target.value })
									}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
								/>
							</div>

							<div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
								<p className="text-xs text-blue-700">
									Password must be at least 8 characters with uppercase,
									lowercase, number, and special character.
								</p>
							</div>
						</div>

						<div className="p-6 border-t border-gray-200 flex gap-3">
							<button
								onClick={() => setShowPasswordModal(false)}
								className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
							>
								Cancel
							</button>
							<button className="flex-1 px-4 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700 font-medium">
								Update Password
							</button>
						</div>
					</div>
				</div>
			)}

			{/* Delete Account Modal */}
			{showDeleteModal && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
					<div className="bg-white rounded-xl max-w-md w-full">
						<div className="p-6 border-b border-gray-200">
							<div className="flex items-center gap-3 text-red-600">
								<AlertCircle size={24} />
								<h3 className="text-xl font-bold">Delete Account</h3>
							</div>
						</div>

						<div className="p-6">
							<p className="text-gray-700 mb-4">
								Are you sure you want to delete your account? This action cannot
								be undone and you will lose:
							</p>
							<ul className="space-y-2 mb-6">
								<li className="flex items-center gap-2 text-sm text-gray-600">
									<X size={16} className="text-red-500" />
									All your profile information
								</li>
								<li className="flex items-center gap-2 text-sm text-gray-600">
									<X size={16} className="text-red-500" />
									Your booking history
								</li>
								<li className="flex items-center gap-2 text-sm text-gray-600">
									<X size={16} className="text-red-500" />
									All customer relationships
								</li>
								<li className="flex items-center gap-2 text-sm text-gray-600">
									<X size={16} className="text-red-500" />
									Your reviews and ratings
								</li>
							</ul>

							<div className="p-4 bg-red-50 border border-red-200 rounded-lg">
								<p className="text-sm text-red-700 font-medium">
									Type "DELETE" to confirm
								</p>
								<input
									type="text"
									placeholder="Type DELETE"
									className="w-full mt-2 px-4 py-2 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500"
								/>
							</div>
						</div>

						<div className="p-6 border-t border-gray-200 flex gap-3">
							<button
								onClick={() => setShowDeleteModal(false)}
								className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
							>
								Cancel
							</button>
							<button className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium">
								Delete Account
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default SettingsScreen;
