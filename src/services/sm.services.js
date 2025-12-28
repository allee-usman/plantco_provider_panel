import { apiClient } from './apiClient';

/**
 * Fetch all services for the logged-in provider
 */
export const fetchServices = async () => {
	try {
		const res = await apiClient.get('/providers/service');
		return res.data.data;
	} catch (error) {
		console.error('Error fetching services:', error);
		throw error;
	}
};

/**
 * Create new service
 */
export const createService = async (data) => {
	try {
		const payload = {
			title: data.title,
			description: data.description,
			serviceType: data.serviceType,
			hourlyRate: data.hourlyRate,
			durationHours: data.durationHours,
			active: data.active,
			meta: {
				tags: Array.isArray(data.tags)
					? data.tags
					: data.tags
							?.split(',')
							.map((t) => t.trim())
							.filter(Boolean),
			},
		};

		const res = await apiClient.post('/providers/service', payload);
		return res.data.data;
	} catch (error) {
		console.error('Error creating service:', error);
		throw error;
	}
};

/**
 * Update existing service
 */
export const updateService = async (id, data) => {
	try {
		const payload = {
			...data,
			meta:
				data.tags !== undefined
					? {
							tags: Array.isArray(data.tags)
								? data.tags
								: data.tags
										?.split(',')
										.map((t) => t.trim())
										.filter(Boolean),
					  }
					: undefined,
		};

		const res = await apiClient.patch(`/providers/service/${id}`, payload);
		return res.data;
	} catch (error) {
		console.error('Error updating service:', error);
		throw error;
	}
};

/**
 * Delete service
 */
export const deleteService = async (id) => {
	try {
		const res = await apiClient.delete(`/providers/service/${id}`);
		return res.data;
	} catch (error) {
		console.error('Error deleting service:', error);
		throw error;
	}
};
