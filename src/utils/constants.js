export const SERVICE_TYPES = [
	'landscaping',
	'lawn_mowing',
	'garden_design',
	'tree_trimming',
	'plant_installation',
	'pest_control',
	'fertilization',
	'seasonal_cleanup',
	'plant_care',
	'consultation',
];

export const ROLES = {
	CUSTOMER: 'customer',
	VENDOR: 'vendor',
	SERVICE_PROVIDER: 'service_provider',
	ADMIN: 'admin',
};

export const WORKING_DAYS = [
	'monday',
	'tuesday',
	'wednesday',
	'thursday',
	'friday',
	'saturday',
	'sunday',
];

export const PASSWORD_RULES = [
	{
		label: 'At least 8 characters',
		test: (p) => p.length >= 8,
	},
	{
		label: 'Contains uppercase letter',
		test: (p) => /[A-Z]/.test(p),
	},
	{
		label: 'Contains lowercase letter',
		test: (p) => /[a-z]/.test(p),
	},
	{
		label: 'Contains number',
		test: (p) => /\d/.test(p),
	},
	{
		label: 'Contains special character',
		test: (p) => /[!@#$%^&*]/.test(p),
	},
];
