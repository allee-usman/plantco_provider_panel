import { icons } from './icons';
export const navigationItems = [
	{
		id: 'overview',
		icon: icons.dashboard,
		label: 'Dashboard',
		path: '/dashboard/overview',
	},
	{
		id: 'services',
		icon: icons.checklistOutline,
		label: 'Services',
		path: '/dashboard/services',
	},
	{
		id: 'bookings',
		icon: icons.calendar,
		label: 'Bookings',
		path: '/dashboard/bookings',
	},
	{
		id: 'schedule',
		icon: icons.clockOutline,
		label: 'Schedule',
		path: '/dashboard/schedule',
	},
	{
		id: 'earnings',
		icon: icons.rupee,
		label: 'Earnings',
		path: '/dashboard/earnings',
	},
	{
		id: 'reviews',
		icon: icons.reviewOutline,
		label: 'Reviews',
		path: '/dashboard/reviews',
	},
	{
		id: 'customers',
		icon: icons.customerOutline,
		label: 'Customers',
		path: '/dashboard/customers',
	},
	{
		id: 'messages',
		icon: icons.messageOutline,
		label: 'Messages',
		badge: 5,
		path: '/dashboard/messages',
	},
	{
		id: 'analytics',
		icon: icons.analytics,
		label: 'Analytics',
		path: '/dashboard/analytics',
	},
	{
		id: 'profile',
		icon: icons.userOutline,
		label: 'Profile',
		path: '/dashboard/profile',
	},
	{
		id: 'settings',
		icon: icons.setting,
		label: 'Settings',
		path: '/dashboard/settings',
	},
];

export const FEATURES = [
	'Easy booking management',
	'Secure payment processing',
	'Customer review system',
	'Real-time analytics',
];

export const SERVICE_TYPE_LABELS = {
	landscaping: 'Landscaping',
	lawn_mowing: 'Lawn Mowing',
	garden_design: 'Garden Design',
	tree_trimming: 'Tree Trimming',
	plant_installation: 'Plant Installation',
	pest_control: 'Pest Control',
	fertilization: 'Fertilization',
	seasonal_cleanup: 'Seasonal Cleanup',
	plant_care: 'Plant Care',
	consultation: 'Consultation',
};
