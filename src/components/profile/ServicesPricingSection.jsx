// src/components/profile/ServicesPricingSection.jsx
import { X } from 'lucide-react';
import { SERVICE_TYPE_LABELS } from '../../constants/constants';

const ServicesPricingSection = ({
	formData,
	isEditing,
	onChange,
	onToggleService,
}) => {
	return (
		<div className="space-y-6">
			<h2 className="text-2xl font-bold text-gray-900 mb-6">
				Services & Pricing
			</h2>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Hourly Rate
					</label>
					<div className="relative">
						<span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
							₨
						</span>
						<input
							type="number"
							value={formData?.hourlyRate || 0}
							disabled={!isEditing}
							min="0"
							className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
							onChange={(e) =>
								onChange('hourlyRate', parseFloat(e.target.value) || 0)
							}
						/>
					</div>
				</div>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Travel Fee
					</label>
					<div className="relative">
						<span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
							₨
						</span>
						<input
							type="number"
							value={formData?.travelFee || 0}
							disabled={!isEditing}
							min="0"
							className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
							onChange={(e) =>
								onChange('travelFee', parseFloat(e.target.value) || 0)
							}
						/>
					</div>
				</div>
			</div>

			<div>
				<label className="block text-sm font-medium text-gray-700 mb-3">
					Service Types
				</label>
				<div className="grid grid-cols-2 md:grid-cols-3 gap-3">
					{Object.entries(SERVICE_TYPE_LABELS).map(([key, label]) => (
						<label
							key={key}
							className={`flex items-center gap-2 p-3 border-2 rounded-lg cursor-pointer transition-colors ${
								formData?.serviceTypes?.includes(key)
									? 'border-lime-500 bg-lime-50'
									: 'border-gray-200 hover:border-gray-300'
							} ${!isEditing ? 'pointer-events-none opacity-75' : ''}`}
						>
							<input
								type="checkbox"
								checked={formData?.serviceTypes?.includes(key) || false}
								disabled={!isEditing}
								onChange={() => onToggleService(key)}
								className="w-4 h-4 text-lime-600 rounded focus:ring-lime-500"
							/>
							<span className="text-sm font-medium text-gray-700">{label}</span>
						</label>
					))}
				</div>
			</div>
		</div>
	);
};

export default ServicesPricingSection;
