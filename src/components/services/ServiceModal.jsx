import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

const SERVICE_TYPES = [
	{ value: 'landscaping', label: 'Landscaping' },
	{ value: 'lawn_mowing', label: 'Lawn Mowing' },
	{ value: 'garden_design', label: 'Garden Design' },
	{ value: 'tree_trimming', label: 'Tree Trimming' },
	{ value: 'plant_installation', label: 'Plant Installation' },
	{ value: 'pest_control', label: 'Pest Control' },
	{ value: 'fertilization', label: 'Fertilization' },
	{ value: 'seasonal_cleanup', label: 'Seasonal Cleanup' },
	{ value: 'plant_care', label: 'Plant Care' },
	{ value: 'consultation', label: 'Consultation' },
];

const ServiceModal = ({ isOpen, onClose, onSubmit, service, mode }) => {
	const [formData, setFormData] = useState({
		title: '',
		description: '',
		serviceType: '',
		hourlyRate: 0,
		durationHours: 1,
		active: true,
		tags: '',
	});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [errors, setErrors] = useState({});

	// Populate form when editing
	useEffect(() => {
		if (service && mode === 'edit') {
			setFormData({
				title: service.title,
				description: service.description,
				serviceType: service.serviceType,
				hourlyRate: service.hourlyRate,
				durationHours: service.durationHours,
				active: service.active,
				tags: service.meta.tags.join(', '),
			});
		} else {
			// Reset form for create mode
			setFormData({
				title: '',
				description: '',
				serviceType: '',
				hourlyRate: 0,
				durationHours: 1,
				active: true,
				tags: '',
			});
		}
		setErrors({});
	}, [service, mode, isOpen]);

	const validateForm = () => {
		const newErrors = {};

		if (!formData.title.trim()) {
			newErrors.title = 'Title is required';
		}
		if (!formData.serviceType) {
			newErrors.serviceType = 'Service type is required';
		}
		if (formData.hourlyRate <= 0) {
			newErrors.hourlyRate = 'Hourly rate must be greater than 0';
		}
		if (formData.durationHours <= 0) {
			newErrors.durationHours = 'Duration must be greater than 0';
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!validateForm()) {
			return;
		}

		setIsSubmitting(true);
		try {
			await onSubmit(formData);
			onClose();
		} catch (error) {
			console.error('Error submitting form:', error);
			// TODO: Show error toast
		} finally {
			setIsSubmitting(false);
		}
	};

	const handleChange = (e) => {
		const { name, value, type } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: type === 'number' ? parseFloat(value) || 0 : value,
		}));
		// Clear error when user starts typing
		if (errors[name]) {
			setErrors((prev) => ({ ...prev, [name]: undefined }));
		}
	};

	const handleCheckboxChange = (e) => {
		const { name, checked } = e.target;
		setFormData((prev) => ({ ...prev, [name]: checked }));
	};

	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-50 overflow-y-auto">
			<div className="flex min-h-screen items-center justify-center p-4">
				{/* Backdrop */}
				<div
					className="fixed inset-0 bg-black/40 bg-opacity-50 transition-opacity"
					onClick={onClose}
				/>

				{/* Modal */}
				<div className="relative bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
					{/* Header */}
					<div className="flex items-center justify-between p-6 border-b border-gray-200">
						<h2 className="text-2xl font-bold text-gray-900">
							{mode === 'create' ? 'Add New Service' : 'Edit Service'}
						</h2>
						<button
							onClick={onClose}
							className="text-gray-400 hover:text-gray-600 transition-colors"
						>
							<X size={24} />
						</button>
					</div>

					{/* Form */}
					<form onSubmit={handleSubmit} className="p-6 space-y-6">
						{/* Title */}
						<div>
							<label
								htmlFor="title"
								className="block text-sm font-semibold text-gray-700 mb-2"
							>
								Service Title *
							</label>
							<input
								type="text"
								id="title"
								name="title"
								value={formData.title}
								onChange={handleChange}
								className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
									errors.title ? 'border-red-500' : 'border-gray-300'
								}`}
								placeholder="e.g., Lawn Regular Maintenance"
							/>
							{errors.title && (
								<p className="mt-1 text-sm text-red-600">{errors.title}</p>
							)}
						</div>

						{/* Service Type */}
						<div>
							<label
								htmlFor="serviceType"
								className="block text-sm font-semibold text-gray-700 mb-2"
							>
								Service Type *
							</label>
							<select
								id="serviceType"
								name="serviceType"
								value={formData.serviceType}
								onChange={handleChange}
								className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
									errors.serviceType ? 'border-red-500' : 'border-gray-300'
								}`}
							>
								<option value="">Select a service type</option>
								{SERVICE_TYPES.map((type) => (
									<option key={type.value} value={type.value}>
										{type.label}
									</option>
								))}
							</select>
							{errors.serviceType && (
								<p className="mt-1 text-sm text-red-600">
									{errors.serviceType}
								</p>
							)}
						</div>

						{/* Description */}
						<div>
							<label
								htmlFor="description"
								className="block text-sm font-semibold text-gray-700 mb-2"
							>
								Description
							</label>
							<textarea
								id="description"
								name="description"
								value={formData.description}
								onChange={handleChange}
								rows={4}
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent"
								placeholder="Describe your service..."
							/>
						</div>

						{/* Hourly Rate and Duration */}
						<div className="grid grid-cols-2 gap-4">
							<div>
								<label
									htmlFor="hourlyRate"
									className="block text-sm font-semibold text-gray-700 mb-2"
								>
									Hourly Rate (PKR) *
								</label>
								<input
									type="number"
									id="hourlyRate"
									name="hourlyRate"
									value={formData.hourlyRate}
									onChange={handleChange}
									min="0"
									step="50"
									className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
										errors.hourlyRate ? 'border-red-500' : 'border-gray-300'
									}`}
									placeholder="500"
								/>
								{errors.hourlyRate && (
									<p className="mt-1 text-sm text-red-600">
										{errors.hourlyRate}
									</p>
								)}
							</div>

							<div>
								<label
									htmlFor="durationHours"
									className="block text-sm font-semibold text-gray-700 mb-2"
								>
									Duration (Hours) *
								</label>
								<input
									type="number"
									id="durationHours"
									name="durationHours"
									value={formData.durationHours}
									onChange={handleChange}
									min="0.5"
									step="0.5"
									className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
										errors.durationHours ? 'border-red-500' : 'border-gray-300'
									}`}
									placeholder="2"
								/>
								{errors.durationHours && (
									<p className="mt-1 text-sm text-red-600">
										{errors.durationHours}
									</p>
								)}
							</div>
						</div>

						{/* Tags */}
						<div>
							<label
								htmlFor="tags"
								className="block text-sm font-semibold text-gray-700 mb-2"
							>
								Tags (comma-separated)
							</label>
							<input
								type="text"
								id="tags"
								name="tags"
								value={formData.tags}
								onChange={handleChange}
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent"
								placeholder="lawn, maintenance, mowing"
							/>
							<p className="mt-1 text-xs text-gray-500">
								Separate multiple tags with commas
							</p>
						</div>

						{/* Active Status */}
						<div className="flex items-center">
							<input
								type="checkbox"
								id="active"
								name="active"
								checked={formData.active}
								onChange={handleCheckboxChange}
								className="w-4 h-4 text-lime-600 border-gray-300 rounded focus:ring-lime-500"
							/>
							<label
								htmlFor="active"
								className="ml-2 text-sm font-medium text-gray-700"
							>
								Service is active and available for booking
							</label>
						</div>

						{/* Action Buttons */}
						<div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
							<button
								type="button"
								onClick={onClose}
								className="px-6 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors font-medium"
								disabled={isSubmitting}
							>
								Cancel
							</button>
							<button
								type="submit"
								className="px-6 py-2 text-white bg-lime-600 rounded-lg hover:bg-lime-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
								disabled={isSubmitting}
							>
								{isSubmitting
									? 'Saving...'
									: mode === 'create'
									? 'Create Service'
									: 'Update Service'}
							</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
};
export default ServiceModal;
