// src/pages/dashboard/profile.jsx
import { useState, useEffect, useCallback } from 'react';
import { Mail, Phone, MapPin, Camera, Edit2, Save, Loader } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import StatusBadge from '../../components/StatusBadge';
import VerificationBadge from '../../components/profile/VerificationBadge';
import BasicInfoSection from '../../components/profile/BasicInfoSection';
import BusinessDetailsSection from '../../components/profile/BusinessDetailsSection';
import ServicesPricingSection from '../../components/profile/ServicesPricingSection';
import AvailabilitySection from '../../components/profile/AvailabilitySection';
import PortfolioSection from '../../components/profile/PortfolioSection';
import PortfolioModal from '../../components/profile/PortfolioModal';
import NavigationTabs from '../../components/profile/NavigationTabs';
import { profileService } from '../../services/profileService';
import { useNotification } from '../../hooks/useNotification';
import { updateUser } from '../../store/slices/authSlice';

const ServiceProviderProfile = () => {
	const dispatch = useDispatch();

	// Get user directly from Redux - no separate fetch needed!
	const user = useSelector((state) => state.auth.user);
	const authLoading = useSelector((state) => state.auth.loading);

	const { showNotification } = useNotification();

	// UI State
	const [isEditing, setIsEditing] = useState(false);
	const [activeSection, setActiveSection] = useState('basic');
	const [showPortfolioModal, setShowPortfolioModal] = useState(false);
	const [saving, setSaving] = useState(false);

	// Form data for editing
	const [formData, setFormData] = useState(null);

	// Portfolio Modal State
	const [newPortfolioItem, setNewPortfolioItem] = useState({
		title: '',
		description: '',
		images: [],
		serviceType: '',
		completedDate: '',
	});

	/**
	 * Initialize form data from Redux user
	 */
	useEffect(() => {
		if (user && user.serviceProviderProfile) {
			initializeFormData(user);
		}
	}, [user]);

	/**
	 * Initialize form data from user
	 */
	const initializeFormData = (userData) => {
		if (!userData || !userData.serviceProviderProfile) return;

		setFormData({
			// Basic Info
			name: userData.name,
			username: userData.username,
			email: userData.email,
			phoneNumber: userData.phoneNumber,

			// Business Details
			businessName: userData.serviceProviderProfile.businessName,
			bio: userData.serviceProviderProfile.bio,
			yearsInBusiness:
				userData.serviceProviderProfile.experience.yearsInBusiness,

			// Location
			address: {
				...userData.serviceProviderProfile.businessLocation.address,
			},

			// Service Area
			radius: userData.serviceProviderProfile.serviceArea.radius,
			unit: userData.serviceProviderProfile.serviceArea.unit,
			cities: [...userData.serviceProviderProfile.serviceArea.cities],

			// Pricing
			hourlyRate: userData.serviceProviderProfile.pricing.hourlyRate,
			travelFee: userData.serviceProviderProfile.pricing.travelFee,

			// Services
			serviceTypes: [...userData.serviceProviderProfile.serviceTypes],

			// Availability
			availability: { ...userData.serviceProviderProfile.availability },
		});
	};

	/**
	 * Generic form field update handler
	 */
	const handleFieldChange = useCallback((field, value) => {
		setFormData((prev) => ({
			...prev,
			[field]: value,
		}));
	}, []);

	/**
	 * Handle nested field updates
	 */
	const handleNestedFieldChange = useCallback((parent, field, value) => {
		setFormData((prev) => ({
			...prev,
			[parent]: {
				...prev[parent],
				[field]: value,
			},
		}));
	}, []);

	/**
	 * Toggle service type selection
	 */
	const toggleServiceType = useCallback(
		(type) => {
			if (!isEditing) return;

			setFormData((prev) => ({
				...prev,
				serviceTypes: prev.serviceTypes.includes(type)
					? prev.serviceTypes.filter((t) => t !== type)
					: [...prev.serviceTypes, type],
			}));
		},
		[isEditing]
	);

	/**
	 * Add city to service area
	 */
	const addCity = useCallback((city) => {
		if (!city.trim()) return;

		setFormData((prev) => ({
			...prev,
			cities: [...new Set([...prev.cities, city.trim()])],
		}));
	}, []);

	/**
	 * Remove city from service area
	 */
	const removeCity = useCallback((city) => {
		setFormData((prev) => ({
			...prev,
			cities: prev.cities.filter((c) => c !== city),
		}));
	}, []);

	/**
	 * Save profile changes
	 */
	const handleSave = async () => {
		if (!formData) return;

		setSaving(true);
		try {
			const payload = {
				name: formData.name,
				username: formData.username,
				phoneNumber: formData.phoneNumber,
				serviceProviderProfile: {
					businessName: formData.businessName,
					bio: formData.bio,
					experience: {
						yearsInBusiness: formData.yearsInBusiness,
					},
					businessLocation: {
						address: formData.address,
					},
					serviceArea: {
						radius: formData.radius,
						unit: formData.unit,
						cities: formData.cities,
					},
					pricing: {
						hourlyRate: formData.hourlyRate,
						travelFee: formData.travelFee,
					},
					serviceTypes: formData.serviceTypes,
					availability: formData.availability,
				},
			};

			// API call returns updated user
			const updatedUser = await profileService.updateProfile(payload);

			// Update Redux store with full updated user
			dispatch(updateUser(updatedUser));

			setIsEditing(false);
			showNotification('Profile updated successfully!', 'success');
		} catch (error) {
			console.error('Failed to update profile:', error);
			showNotification('Failed to update profile. Please try again.', 'error');
		} finally {
			setSaving(false);
		}
	};

	/**
	 * Cancel editing and revert changes
	 */
	const handleCancel = useCallback(() => {
		initializeFormData(user);
		setIsEditing(false);
	}, [user]);

	/**
	 * Add new portfolio item
	 */
	const handleAddPortfolioItem = async () => {
		if (!newPortfolioItem.title || !newPortfolioItem.serviceType) {
			showNotification('Please fill in required fields', 'error');
			return;
		}

		try {
			let imageUrls = [];
			if (newPortfolioItem.images.length > 0) {
				const response = await profileService.uploadPortfolioImages(
					newPortfolioItem.images
				);
				imageUrls = response.images || response;
			}

			const portfolioItem = {
				title: newPortfolioItem.title,
				description: newPortfolioItem.description,
				images: imageUrls,
				serviceType: newPortfolioItem.serviceType,
				completedDate: newPortfolioItem.completedDate,
			};

			const addedItem = await profileService.addPortfolioItem(portfolioItem);

			// Update Redux store
			dispatch(
				updateUser({
					serviceProviderProfile: {
						...user.serviceProviderProfile,
						portfolio: [...user.serviceProviderProfile.portfolio, addedItem],
					},
				})
			);

			setNewPortfolioItem({
				title: '',
				description: '',
				images: [],
				serviceType: '',
				completedDate: '',
			});
			setShowPortfolioModal(false);

			showNotification('Portfolio item added successfully!', 'success');
		} catch (error) {
			console.error('Failed to add portfolio item:', error);
			showNotification('Failed to add portfolio item', 'error');
		}
	};

	/**
	 * Delete portfolio item
	 */
	const handleDeletePortfolioItem = async (index) => {
		try {
			const itemId = user.serviceProviderProfile.portfolio[index].id;
			await profileService.deletePortfolioItem(itemId);

			const updatedPortfolio = user.serviceProviderProfile.portfolio.filter(
				(_, i) => i !== index
			);

			dispatch(
				updateUser({
					serviceProviderProfile: {
						...user.serviceProviderProfile,
						portfolio: updatedPortfolio,
					},
				})
			);

			showNotification('Portfolio item deleted', 'success');
		} catch (error) {
			console.error('Failed to delete portfolio item:', error);
			showNotification('Failed to delete portfolio item', 'error');
		}
	};

	/**
	 * Handle avatar upload
	 */
	const handleAvatarUpload = async (file) => {
		try {
			const avatarUrl = await profileService.uploadAvatar(file);

			dispatch(updateUser({ avatar: { url: avatarUrl } }));

			showNotification('Avatar updated successfully!', 'success');
		} catch (error) {
			console.error('Failed to upload avatar:', error);
			showNotification('Failed to upload avatar', 'error');
		}
	};

	// Loading state from auth
	if (authLoading) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<Loader size={48} className="animate-spin text-lime-600" />
			</div>
		);
	}

	// No user or not a service provider
	if (!user || !user.serviceProviderProfile || !formData) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<div className="text-center">
					<h2 className="text-2xl font-bold text-gray-900 mb-2">
						Profile not found
					</h2>
					<p className="text-gray-600">
						Unable to load profile data. Please try again later.
					</p>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gray-50 p-6">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
					<div className="flex items-start justify-between">
						<div className="flex items-start gap-6">
							{/* Avatar */}
							<div className="relative">
								<img
									src={user.avatar.url}
									alt={user.name}
									className="w-24 h-24 rounded-full object-cover border-2 border-gray-200 shadow-lg"
								/>
								<label
									htmlFor="avatar-upload"
									className="absolute bottom-0 right-1 p-1.5 bg-lime-600 rounded-full text-white hover:bg-lime-700 shadow-lg cursor-pointer"
								>
									<Camera size={16} />
									<input
										id="avatar-upload"
										type="file"
										accept="image/*"
										className="hidden"
										onChange={(e) => {
											if (e.target.files?.[0]) {
												handleAvatarUpload(e.target.files[0]);
											}
										}}
									/>
								</label>
							</div>

							{/* Basic Info */}
							<div className="flex-1">
								<div className="flex items-center gap-3 mb-2">
									<h1 className="text-3xl font-bold text-gray-900">
										{user.name || user.serviceProviderProfile.businessName}
									</h1>
									<VerificationBadge
										status={user.serviceProviderProfile.verificationStatus}
									/>
									<StatusBadge
										status={user.serviceProviderProfile.availability.status}
									/>
								</div>
								{user.name && (
									<p className="text-lg text-gray-700 font-medium mb-2">
										{user.serviceProviderProfile.businessName}
									</p>
								)}
								<p className="text-gray-600 mb-3">@{user.username}</p>

								<div className="flex items-center gap-4 text-sm text-gray-600">
									<div className="flex items-center gap-1">
										<Mail size={16} />
										<span>{user.email}</span>
									</div>
									<div className="flex items-center gap-1">
										<Phone size={16} />
										<span>{user.phoneNumber}</span>
									</div>
									<div className="flex items-center gap-1">
										<MapPin size={16} />
										<span>
											{user?.serviceProviderProfile?.businessLocation?.address
												?.city || 'N/A'}
										</span>
									</div>
								</div>

								{/* Profile Completion */}
								<div className="mt-4">
									<div className="flex items-center justify-between mb-1">
										<span className="text-sm font-medium text-gray-700">
											Profile Completion
										</span>
										<span className="text-sm font-bold text-lime-600">
											{user.profileCompletion.percentage}%
										</span>
									</div>
									<div className="w-full bg-gray-200 rounded-full h-2">
										<div
											className="bg-linear-to-r from-lime-500 to-emerald-600 h-2 rounded-full transition-all duration-300"
											style={{
												width: `${user.profileCompletion.percentage}%`,
											}}
										/>
									</div>
								</div>
							</div>
						</div>

						{/* Edit/Save Buttons */}
						<div className="flex gap-2">
							{isEditing && (
								<button
									onClick={handleCancel}
									disabled={saving}
									className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50"
								>
									Cancel
								</button>
							)}
							<button
								onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
								disabled={saving}
								className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 ${
									isEditing
										? 'bg-lime-600 text-white hover:bg-lime-700'
										: 'bg-gray-100 text-gray-700 hover:bg-gray-200'
								}`}
							>
								{saving ? (
									<>
										<Loader size={18} className="animate-spin" />
										Saving...
									</>
								) : isEditing ? (
									<>
										<Save size={18} />
										Save Changes
									</>
								) : (
									<>
										<Edit2 size={18} />
										Edit Profile
									</>
								)}
							</button>
						</div>
					</div>
				</div>

				{/* Navigation Tabs */}
				<NavigationTabs
					activeSection={activeSection}
					setActiveSection={setActiveSection}
				/>

				{/* Content Sections */}
				<div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
					{activeSection === 'basic' && (
						<BasicInfoSection
							formData={formData}
							isEditing={isEditing}
							onChange={handleFieldChange}
						/>
					)}

					{activeSection === 'business' && (
						<BusinessDetailsSection
							formData={formData}
							isEditing={isEditing}
							onChange={handleFieldChange}
							onNestedChange={handleNestedFieldChange}
							onAddCity={addCity}
							onRemoveCity={removeCity}
						/>
					)}

					{activeSection === 'services' && (
						<ServicesPricingSection
							formData={formData}
							isEditing={isEditing}
							onChange={handleFieldChange}
							onToggleService={toggleServiceType}
						/>
					)}

					{activeSection === 'availability' && (
						<AvailabilitySection
							formData={formData}
							isEditing={isEditing}
							onChange={handleFieldChange}
						/>
					)}

					{activeSection === 'portfolio' && (
						<PortfolioSection
							portfolio={user.serviceProviderProfile.portfolio}
							isEditing={isEditing}
							onOpenModal={() => setShowPortfolioModal(true)}
							onDeleteItem={handleDeletePortfolioItem}
						/>
					)}
				</div>
			</div>

			{/* Portfolio Modal */}
			{showPortfolioModal && (
				<PortfolioModal
					newPortfolioItem={newPortfolioItem}
					setNewPortfolioItem={setNewPortfolioItem}
					onClose={() => setShowPortfolioModal(false)}
					onSave={handleAddPortfolioItem}
				/>
			)}
		</div>
	);
};

export default ServiceProviderProfile;
