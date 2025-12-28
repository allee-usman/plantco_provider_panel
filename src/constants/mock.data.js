// Mock bookings data
export const bookings = [
	{
		id: 1,
		customer: {
			name: 'John Doe',
			phone: '+923001234567',
			avatar:
				'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
		},
		service: 'Lawn Mowing',
		date: '2024-12-10',
		startTime: '10:00',
		endTime: '12:00',
		duration: 2,
		status: 'confirmed',
		location: {
			address: '123 Garden St, Lahore',
			coordinates: { lat: 31.5204, lng: 74.3587 },
		},
		amount: 1200,
		notes: 'Please focus on the backyard area',
		paymentStatus: 'pending',
	},
	{
		id: 2,
		customer: {
			name: 'Sarah Smith',
			phone: '+923009876543',
			avatar:
				'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
		},
		service: 'Garden Design',
		date: '2024-12-10',
		startTime: '14:00',
		endTime: '16:00',
		duration: 2,
		status: 'confirmed',
		location: {
			address: '456 Park Ave, Lahore',
			coordinates: { lat: 31.5304, lng: 74.3687 },
		},
		amount: 2500,
		notes: 'Initial consultation for new garden',
		paymentStatus: 'paid',
	},
	{
		id: 3,
		customer: {
			name: 'Mike Johnson',
			phone: '+923007654321',
			avatar:
				'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
		},
		service: 'Tree Pruning',
		date: '2024-12-11',
		startTime: '09:00',
		endTime: '11:00',
		duration: 2,
		status: 'pending',
		location: {
			address: '789 Green Rd, Lahore',
			coordinates: { lat: 31.5404, lng: 74.3787 },
		},
		amount: 1800,
		notes: 'Three large oak trees',
		paymentStatus: 'pending',
	},
	{
		id: 4,
		customer: {
			name: 'Emily Brown',
			phone: '+923005551234',
			avatar:
				'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
		},
		service: 'Fertilizing',
		date: '2024-12-11',
		startTime: '15:00',
		endTime: '17:00',
		duration: 2,
		status: 'confirmed',
		location: {
			address: '321 Flower Lane, Lahore',
			coordinates: { lat: 31.5504, lng: 74.3887 },
		},
		amount: 950,
		notes: 'Full lawn treatment needed',
		paymentStatus: 'paid',
	},
	{
		id: 5,
		customer: {
			name: 'David Wilson',
			phone: '+923004445678',
			avatar:
				'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
		},
		service: 'Lawn Care Package',
		date: '2024-12-12',
		startTime: '08:00',
		endTime: '10:00',
		duration: 2,
		status: 'confirmed',
		location: {
			address: '555 Main St, Lahore',
			coordinates: { lat: 31.5604, lng: 74.3987 },
		},
		amount: 3200,
		notes: 'Monthly maintenance package',
		paymentStatus: 'paid',
	},
	{
		id: 6,
		customer: {
			name: 'Lisa Anderson',
			phone: '+923003334567',
			avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
		},
		service: 'Garden Maintenance',
		date: '2024-12-12',
		startTime: '13:00',
		endTime: '15:00',
		duration: 2,
		status: 'in_progress',
		location: {
			address: '888 Rose Ave, Lahore',
			coordinates: { lat: 31.5704, lng: 74.4087 },
		},
		amount: 1500,
		notes: 'Regular weekly maintenance',
		paymentStatus: 'paid',
	},
];

export const recentBookings = [
	{
		id: 1,
		customer: 'John Doe',
		service: 'Lawn Mowing',
		date: '2024-12-10',
		time: '10:00 AM',
		status: 'confirmed',
		amount: 500,
	},
	{
		id: 2,
		customer: 'Sarah Smith',
		service: 'Garden Cleanup',
		date: '2024-12-10',
		time: '2:00 PM',
		status: 'pending',
		amount: 800,
	},
	{
		id: 3,
		customer: 'Mike Johnson',
		service: 'Tree Pruning',
		date: '2024-12-11',
		time: '9:00 AM',
		status: 'confirmed',
		amount: 1200,
	},
	{
		id: 4,
		customer: 'Emily Brown',
		service: 'Fertilizing',
		date: '2024-12-11',
		time: '3:00 PM',
		status: 'in_progress',
		amount: 600,
	},
];

export const stats = {
	totalBookings: 156,
	completedJobs: 142,
	activeBookings: 8,
	earnings: 45280,
	rating: 4.8,
	responseRate: 96,
	completionRate: 91,
	monthlyEarnings: 12450,
};

export const upcomingSchedule = [
	{
		id: 1,
		customer: 'David Wilson',
		service: 'Lawn Care',
		time: '10:00 AM - 12:00 PM',
		location: 'Main St, Lahore',
	},
	{
		id: 2,
		customer: 'Lisa Anderson',
		service: 'Plant Care',
		time: '2:00 PM - 4:00 PM',
		location: 'Park Avenue, Lahore',
	},
	{
		id: 3,
		customer: 'Tom Martinez',
		service: 'Garden Design',
		time: '5:00 PM - 7:00 PM',
		location: 'Garden Town, Lahore',
	},
];

export const earningsData = [
	{ month: 'Jul', amount: 8500 },
	{ month: 'Aug', amount: 9200 },
	{ month: 'Sep', amount: 10100 },
	{ month: 'Oct', amount: 11800 },
	{ month: 'Nov', amount: 10500 },
	{ month: 'Dec', amount: 12450 },
];

export const reviewss = [
	{
		id: 1,
		customer: 'Alice Cooper',
		rating: 5,
		comment: 'Excellent service! Very professional and thorough.',
		date: '2 days ago',
	},
	{
		id: 2,
		customer: 'Bob Dylan',
		rating: 4,
		comment: 'Good work, arrived on time. Would recommend.',
		date: '5 days ago',
	},
	{
		id: 3,
		customer: 'Carol King',
		rating: 5,
		comment: 'Amazing results! My garden looks fantastic.',
		date: '1 week ago',
	},
];

// Mock review data
export const reviewStats = {
	averageRating: 4.8,
	totalReviews: 156,
	ratingDistribution: {
		5: 112,
		4: 28,
		3: 10,
		2: 4,
		1: 2,
	},
	recentTrend: 12.5, // % increase
	responseRate: 94,
	averageResponseTime: 4, // hours
	recommendationRate: 96,
};
export const reviews = [
	{
		id: 1,
		customer: {
			name: 'Sarah Johnson',
			avatar:
				'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
			verified: true,
		},
		rating: 5,
		date: '2024-12-08',
		service: 'Garden Design',
		bookingDate: '2024-12-01',
		comment:
			'Absolutely fantastic service! Ahmed transformed my backyard into a beautiful garden paradise. His attention to detail and plant knowledge is exceptional. Highly recommend!',
		images: [
			'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=300',
			'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=300',
		],
		helpful: 12,
		replied: true,
		reply: {
			text: 'Thank you so much for the kind words, Sarah! It was a pleasure working on your garden. Feel free to reach out if you need any maintenance tips.',
			date: '2024-12-08',
		},
	},
	{
		id: 2,
		customer: {
			name: 'Michael Chen',
			avatar:
				'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
			verified: true,
		},
		rating: 5,
		date: '2024-12-07',
		service: 'Lawn Mowing',
		bookingDate: '2024-12-05',
		comment:
			'Very professional and punctual. Did an excellent job with the lawn. Will definitely book again!',
		images: [],
		helpful: 8,
		replied: true,
		reply: {
			text: 'Thanks Michael! Looking forward to serving you again.',
			date: '2024-12-07',
		},
	},
	{
		id: 3,
		customer: {
			name: 'Emily Rodriguez',
			avatar:
				'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
			verified: false,
		},
		rating: 4,
		date: '2024-12-06',
		service: 'Tree Pruning',
		bookingDate: '2024-12-03',
		comment:
			'Good service overall. The trees look much better now. Only minor issue was arriving 15 minutes late, but the quality of work made up for it.',
		images: [
			'https://images.unsplash.com/photo-1616861992659-c3b7c4b4b6d2?w=300',
		],
		helpful: 5,
		replied: false,
	},
	{
		id: 4,
		customer: {
			name: 'David Thompson',
			avatar:
				'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
			verified: true,
		},
		rating: 5,
		date: '2024-12-05',
		service: 'Fertilizing',
		bookingDate: '2024-11-28',
		comment:
			'Expert knowledge and great communication throughout. My plants are thriving after the treatment!',
		images: [],
		helpful: 15,
		replied: true,
		reply: {
			text: 'So glad to hear your plants are doing well! Remember to water regularly for best results.',
			date: '2024-12-05',
		},
	},
	{
		id: 5,
		customer: {
			name: 'Lisa Anderson',
			avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
			verified: true,
		},
		rating: 3,
		date: '2024-12-04',
		service: 'Lawn Care',
		bookingDate: '2024-11-30',
		comment:
			'Service was okay but expected more attention to the edges. The main lawn looks good though.',
		images: [],
		helpful: 3,
		replied: false,
	},
	{
		id: 6,
		customer: {
			name: 'James Wilson',
			avatar:
				'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100',
			verified: true,
		},
		rating: 5,
		date: '2024-12-03',
		service: 'Garden Maintenance',
		bookingDate: '2024-11-25',
		comment:
			'Outstanding work! Very satisfied with the garden maintenance. Everything is neat and well-organized.',
		images: [
			'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=300',
		],
		helpful: 9,
		replied: true,
		reply: {
			text: "Thank you James! Glad you're happy with the results.",
			date: '2024-12-03',
		},
	},
];

// Scheduler mock data
export const timeOffDays = [
	{ date: '2024-12-13', reason: 'Personal Day', type: 'full_day' },
	{ date: '2024-12-25', reason: 'Christmas', type: 'full_day' },
];

export const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const months = [
	'Jan',
	'Feb',
	'Mar',
	'Apr',
	'May',
	'Jun',
	'Jul',
	'Aug',
	'Sep',
	'Oct',
	'Nov',
	'Dec',
];

// Profile state
export const profileData = {
	// Basic Info
	name: 'Ahmed Ali',
	username: 'ahmed_gardener',
	email: 'ahmed.ali@example.com',
	phoneNumber: '+923001234567',
	avatar: {
		url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
	},

	// Business Info
	serviceProviderProfile: {
		businessName: 'Lime Gardens Pro',
		bio: 'Professional gardening service with over 10 years of experience in landscape design, lawn maintenance, and plant care. Committed to creating beautiful outdoor spaces.',

		businessLocation: {
			address: {
				street: '123 Garden Street',
				city: 'Lahore',
				state: 'Punjab',
				zipCode: '54000',
				country: 'Pakistan',
			},
			location: {
				coordinates: [74.3587, 31.5204], // [longitude, latitude]
			},
		},

		serviceTypes: [
			'lawn_mowing',
			'garden_design',
			'tree_pruning',
			'fertilizing',
		],
		verificationStatus: 'verified',

		serviceArea: {
			radius: 25,
			unit: 'km',
			cities: ['Lahore', 'Pattoki', 'Kasur'],
			states: ['Punjab'],
		},

		pricing: {
			hourlyRate: 800,
			travelFee: 200,
		},

		availability: {
			status: 'available',
			workingDays: [
				'monday',
				'tuesday',
				'wednesday',
				'thursday',
				'friday',
				'saturday',
			],
			workingHours: {
				start: '08:00',
				end: '18:00',
			},
		},

		experience: {
			yearsInBusiness: 10,
			specializations: ['lawn_mowing', 'garden_design', 'tree_pruning'],
		},

		stats: {
			totalJobs: 156,
			completedJobs: 142,
			averageRating: 4.8,
			totalReviews: 89,
			responseTime: 2, // hours
			completionRate: 91,
		},

		portfolio: [
			{
				title: 'Modern Garden Transformation',
				description:
					'Complete garden redesign with native plants and sustainable irrigation',
				images: [
					'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=500',
				],
				serviceType: 'garden_design',
				completedDate: '2024-11-15',
			},
			{
				title: 'Lawn Restoration Project',
				description:
					'Full lawn renovation including soil treatment and reseeding',
				images: [
					'https://images.unsplash.com/photo-1617349917825-c8f5ec0275dd?w=500',
				],
				serviceType: 'lawn_mowing',
				completedDate: '2024-10-22',
			},
		],
	},

	profileCompletion: {
		isComplete: true,
		percentage: 95,
	},
};

export const mockApiData = {
	name: 'Ahmed Ali',
	username: 'ahmed_gardener',
	email: 'ahmed.ali@example.com',
	phoneNumber: '+923001234567',
	avatar: {
		url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
	},
	profileCompletion: {
		isComplete: true,
		percentage: 95,
	},
	serviceProviderProfile: {
		businessName: 'Green Gardens Pro',
		bio: 'Professional gardening service with over 10 years of experience in landscape design, lawn maintenance, and plant care.',
		verificationStatus: 'verified',
		businessLocation: {
			address: {
				street: '123 Garden Street',
				city: 'Lahore',
				state: 'Punjab',
				zipCode: '54000',
				country: 'Pakistan',
			},
		},
		serviceTypes: [
			'lawn_mowing',
			'garden_design',
			'tree_pruning',
			'fertilizing',
		],
		serviceArea: {
			radius: 25,
			unit: 'km',
			cities: ['Lahore', 'Pattoki', 'Kasur'],
		},
		pricing: {
			hourlyRate: 800,
			travelFee: 200,
		},
		availability: {
			status: 'available',
			workingDays: [
				'monday',
				'tuesday',
				'wednesday',
				'thursday',
				'friday',
				'saturday',
			],
			workingHours: {
				start: '08:00',
				end: '18:00',
			},
		},
		experience: {
			yearsInBusiness: 10,
			specializations: ['lawn_mowing', 'garden_design', 'tree_pruning'],
		},
		stats: {
			totalJobs: 156,
			completedJobs: 142,
			averageRating: 4.8,
			totalReviews: 89,
			responseTime: 2,
		},
		portfolio: [
			{
				title: 'Modern Garden Transformation',
				description: 'Complete garden redesign with native plants',
				images: [
					'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=500',
				],
				serviceType: 'garden_design',
				completedDate: '2024-11-15',
			},
		],
	},
};
