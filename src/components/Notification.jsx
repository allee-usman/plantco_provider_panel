import { AlertCircle, AlertTriangle, Check, Info } from 'lucide-react';

// Individual Notification Component
const Notification = ({ notification, onRemove }) => {
	const { id, message, type } = notification;

	const config = {
		success: {
			bg: 'bg-green-600',
			icon: Check,
		},
		error: {
			bg: 'bg-red-600',
			icon: AlertCircle,
		},
		warning: {
			bg: 'bg-orange-600',
			icon: AlertTriangle,
		},
		info: {
			bg: 'bg-blue-600',
			icon: Info,
		},
	};

	const style = config[type] || config.info;
	const Icon = style.icon;

	return (
		<div
			className={`${style.bg} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 min-w-[300px] animate-slide-in`}
		>
			<Icon size={20} />
			<span className="flex-1">{message}</span>
			<button
				onClick={() => onRemove(id)}
				className="ml-2 hover:bg-white/20 rounded p-1 transition-colors"
			>
				×
			</button>
		</div>
	);
};
export default Notification;
