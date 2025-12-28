import React, { useState, useEffect } from 'react';
import { Trash2, Edit2, Plus, X, Search } from 'lucide-react';
import ServiceModal from '../../components/services/ServiceModal';
import {
	createService,
	deleteService,
	fetchServices,
	updateService,
} from '../../services/sm.services';
import { icons } from '../../constants/icons';

/**
 * ===========================
 * UTILITY FUNCTIONS
 * ===========================
 */

const formatServiceType = (type) => {
	return type
		.split('_')
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(' ');
};

/**
 * ===========================
 * MAIN COMPONENT
 * ===========================
 */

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

const ProviderServicesPanel = () => {
	const [services, setServices] = useState([]);
	const [loading, setLoading] = useState(true);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [modalMode, setModalMode] = useState('create');
	const [selectedService, setSelectedService] = useState(null);
	const [searchQuery, setSearchQuery] = useState('');
	const [filterType, setFilterType] = useState('all');

	// Load services on mount
	useEffect(() => {
		loadServices();
	}, []);

	const loadServices = async () => {
		setLoading(true);
		try {
			const data = await fetchServices();
			setServices(data);
		} catch (error) {
			console.error('Error loading services:', error);
			// TODO: Show error toast
		} finally {
			setLoading(false);
		}
	};

	const handleCreateService = async (data) => {
		try {
			const newService = await createService(data);
			// console.log('New service: ', newService);

			setServices((prev) => [newService, ...prev]);
			// TODO: Show success toast
		} catch (error) {
			console.error('Error creating service:', error);
			throw error;
		}
	};

	const handleUpdateService = async (data) => {
		if (!selectedService) return;

		try {
			await updateService(selectedService._id, data);
			await loadServices(); // Reload services to get updated data
			// TODO: Show success toast
		} catch (error) {
			console.error('Error updating service:', error);
			throw error;
		}
	};

	const handleDeleteService = async (id) => {
		if (!window.confirm('Are you sure you want to delete this service?')) {
			return;
		}

		try {
			await deleteService(id);
			setServices((prev) => prev.filter((service) => service._id !== id));
			// TODO: Show success toast
		} catch (error) {
			console.error('Error deleting service:', error);
			// TODO: Show error toast
		}
	};

	const openCreateModal = () => {
		setModalMode('create');
		setSelectedService(null);
		setIsModalOpen(true);
	};

	const openEditModal = (service) => {
		setModalMode('edit');
		setSelectedService(service);
		setIsModalOpen(true);
	};

	// Filter services based on search and filter
	const filteredServices = services.filter((service) => {
		const matchesSearch =
			service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
			service.description.toLowerCase().includes(searchQuery.toLowerCase());

		const matchesFilter =
			filterType === 'all' || service.serviceType === filterType;

		return matchesSearch && matchesFilter;
	});

	return (
		<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
			{/* Header */}
			<div className="flex items-center justify-between mb-6">
				<div>
					<h2 className="text-2xl font-bold text-gray-900">My Services</h2>
					<p className="text-sm text-gray-600 mt-1">
						Manage your service offerings
					</p>
				</div>
				<button
					onClick={openCreateModal}
					className="flex items-center gap-2 px-4 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700 transition-colors font-medium"
				>
					<img
						src={icons.addOutline}
						alt="Add"
						className="w-4 h-4 invert hue-rotate-180"
					/>
					Add Service
				</button>
			</div>

			{/* Filters */}
			<div className="flex flex-col sm:flex-row gap-4 mb-6">
				{/* Search */}
				<div className="flex-1 relative">
					<Search
						className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
						size={20}
					/>
					<input
						type="text"
						placeholder="Search services..."
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent"
					/>
				</div>

				{/* Filter by Type */}
				<select
					value={filterType}
					onChange={(e) => setFilterType(e.target.value)}
					className="px-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent"
				>
					<option value="all">All Types</option>
					{SERVICE_TYPES.map((type) => (
						<option key={type.value} value={type.value}>
							{type.label}
						</option>
					))}
				</select>
			</div>

			{/* Services Table */}
			{loading ? (
				<div className="flex justify-center items-center py-12">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-lime-600"></div>
				</div>
			) : filteredServices.length === 0 ? (
				<div className="text-center py-12">
					<p className="text-gray-500 text-lg">
						{searchQuery || filterType !== 'all'
							? 'No services found matching your criteria'
							: 'No services yet. Create your first service!'}
					</p>
				</div>
			) : (
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead>
							<tr className="border-b border-gray-200">
								<th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
									Service
								</th>
								<th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">
									Type
								</th>
								<th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">
									Rate
								</th>
								<th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">
									Duration
								</th>
								<th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">
									Status
								</th>
								<th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">
									Actions
								</th>
							</tr>
						</thead>
						<tbody>
							{filteredServices.map((service) => (
								<tr
									key={service._id}
									className="border-b rounded-lg border-gray-100 hover:bg-gray-50 transition-colors"
								>
									{/* Service Details */}
									<td className="py-4 px-4">
										<div className="flex items-center gap-3">
											<img
												src={service?.image?.url}
												alt={service?.image?.alt}
												className="w-10 h-10 rounded-full object-cover"
											/>

											<div className="flex-1">
												<p className="text-sm font-semibold text-gray-900">
													{service.title}
												</p>

												{service.description && (
													<p className="text-xs text-gray-500 mt-1 line-clamp-1">
														{service.description}
													</p>
												)}
											</div>
										</div>
									</td>

									<td className="py-4 px-4">
										<span className="inline-flex text-center items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
											{formatServiceType(service.serviceType)}
										</span>
									</td>
									<td className="py-4 text-center px-4 text-sm font-semibold text-gray-900">
										Rs {service.hourlyRate}/hr
									</td>
									<td className="py-4 text-center px-4 text-sm text-gray-700">
										{service.durationHours}h
									</td>
									<td className="py-4 px-4 text-center">
										<span
											className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
												service.active
													? 'bg-green-100 text-green-800'
													: 'bg-gray-100 text-gray-800'
											}`}
										>
											{service.active ? 'Active' : 'Inactive'}
										</span>
									</td>
									<td className="py-4 px-4 text-center">
										<div className="flex items-center gap-2">
											<button
												onClick={() => openEditModal(service)}
												className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
												title="Edit service"
											>
												<img
													src={icons.edit}
													alt="Edit"
													className="w-5 h-5"
													style={{
														filter:
															'invert(53%) sepia(93%) saturate(3858%) hue-rotate(203deg) brightness(101%) contrast(101%)',
													}}
												/>
											</button>
											<button
												onClick={() => handleDeleteService(service._id)}
												className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
												title="Delete service"
											>
												<Trash2 size={18} />
											</button>
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}

			{/* Service Modal */}
			<ServiceModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				onSubmit={
					modalMode === 'create' ? handleCreateService : handleUpdateService
				}
				service={selectedService}
				mode={modalMode}
			/>
		</div>
	);
};

export default ProviderServicesPanel;
