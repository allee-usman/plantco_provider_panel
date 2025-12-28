import { icons } from '../../constants/icons';
const VerificationBadge = ({ status }) => {
	const config = {
		verified: {
			bg: 'bg-lime-50',
			text: 'text-lime-700',
			icon: icons.verifiedBadge,
			label: 'Verified',
		},
		pending: {
			bg: 'bg-yellow-50',
			text: 'text-yellow-700',
			icon: icons.verifiedBadge,
			label: 'Pending',
		},
		rejected: {
			bg: 'bg-red-50',
			text: 'text-red-700',
			icon: icons.verifiedBadge,
			label: 'Rejected',
		},
	};
	const style = config[status] || config.pending;
	const Icon = style.icon;
	return (
		<div className={`flex items-center gap-2 rounded-lg`}>
			<img
				src={icons.verifiedBadge}
				alt="Verification Icon"
				className="w-4 h-4"
			/>
			{/* <span className={`text-sm font-medium ${style.text}`}>{style.label}</span> */}
		</div>
	);
};
export default VerificationBadge;
