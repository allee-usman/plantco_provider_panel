import React from 'react';

export const StatusBadge = ({ status }) => {
	const config = {
		confirmed: {
			bg: 'bg-emerald-100',
			text: 'text-emerald-800',
			label: 'Confirmed',
		},
		pending: {
			bg: 'bg-yellow-100',
			text: 'text-yellow-800',
			label: 'Pending',
		},
		in_progress: {
			bg: 'bg-blue-100',
			text: 'text-blue-800',
			label: 'In Progress',
		},
		completed: {
			bg: 'bg-gray-100',
			text: 'text-gray-800',
			label: 'Completed',
		},
		cancelled: { bg: 'bg-red-100', text: 'text-red-800', label: 'Cancelled' },
	};
	const style = config[status] || config.pending;
	return (
		<span
			className={`px-3 py-1 rounded-full text-xs font-medium ${style.bg} ${style.text}`}
		>
			{style.label}
		</span>
	);
};

export default StatusBadge;
