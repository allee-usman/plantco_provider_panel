// ============================================================
// FILE: src/components/profile/CompleteProfileForm.jsx
// FINAL VERSION – FULLY MATCHES serviceProviderProfile MODEL
// ============================================================

import React, { useState } from 'react';
import {
	Briefcase,
	Phone,
	Clock,
	AlertCircle,
	DollarSign,
	MapPin,
	CheckCircle,
} from 'lucide-react';
import { userApi } from '../../api/user.api';
import { SERVICE_TYPES, WORKING_DAYS } from '../../utils/constants';

export default function CompleteProfileForm({ user, token, onSuccess }) {
	const [formData, setFormData] = useState({
		businessName: 'AU Plant Care',
		phoneNumber: '03123456789',

		// Business Address (addressSchema)
		address: {
			city: 'Pattoki',
			province: 'Punjab',
			country: 'Pakistan',
			streetNum: '123 Main St',
		},

		// Coordinates (converted to location.coordinates later)
		coordinates: ['73.401', '31.014'],

		serviceTypes: ['landscaping', 'plant_installation', 'consultation'],

		serviceArea: {
			radius: 10,
			unit: 'km',
			cities: ['Pattoki'],
			states: ['Punjab'],
		},

		hourlyRate: '1200',

		workingDays: [
			'monday',
			'tuesday',
			'wednesday',
			'thursday',
			'friday',
			'saturday',
		],

		workingHours: {
			start: '09:00',
			end: '17:00',
		},

		availabilityStatus: 'available',
		travelFee: '0',
		experience: {
			yearsInBusiness: '',
			specializations: [],
		},
		paymentDetails: {
			payeeName: '',
		},
	});

	const [errors, setErrors] = useState([]);
	const [loading, setLoading] = useState(false);
	const [step, setStep] = useState(1);

	const handleSubmit = async () => {
		setLoading(true);
		setErrors([]);

		try {
			// 🔥 BUILD CLEAN PAYLOAD ACCORDING TO MODEL
			const payload = {
				businessName: formData.businessName,
				phoneNumber: formData.phoneNumber,

				// Correct businessLocation structure
				businessLocation: {
					address: formData.address,
					location: {
						type: 'Point',
						coordinates: [
							parseFloat(formData.coordinates[0]),
							parseFloat(formData.coordinates[1]),
						],
					},
				},

				serviceTypes: formData.serviceTypes,

				serviceArea: {
					radius: formData.serviceArea.radius,
					unit: formData.serviceArea.unit,
					cities: formData.serviceArea.cities,
					states: formData.serviceArea.states,
				},

				pricing: {
					hourlyRate: parseFloat(formData.hourlyRate),
					travelFee: parseFloat(formData.travelFee) || 0,
				},

				availability: {
					status: formData.availabilityStatus,
					workingDays: formData.workingDays,
					workingHours: formData.workingHours,
				},
				experience: {
					yearsInBusiness: parseInt(formData.experience.yearsInBusiness) || 0,
					specializations: formData.experience.specializations,
				},
				paymentDetails: {
					payeeName: formData.paymentDetails.payeeName,
				},
			};

			const result = await userApi.completeProfile(payload, token);

			if (result.success) {
				onSuccess();
			} else {
				setErrors(result.errors || [{ message: result.message }]);
			}
		} catch (error) {
			setErrors([{ message: 'Network error. Please try again.' }]);
		} finally {
			setLoading(false);
		}
	};

	// Toggle service types
	const toggleServiceType = (type) => {
		setFormData((prev) => ({
			...prev,
			serviceTypes: prev.serviceTypes.includes(type)
				? prev.serviceTypes.filter((t) => t !== type)
				: [...prev.serviceTypes, type],
		}));
	};

	// Toggle working days
	const toggleWorkingDay = (day) => {
		setFormData((prev) => ({
			...prev,
			workingDays: prev.workingDays.includes(day)
				? prev.workingDays.filter((d) => d !== day)
				: [...prev.workingDays, day],
		}));
	};

	const toggleSpecialization = (type) => {
		setFormData((prev) => ({
			...prev,
			experience: {
				...prev.experience,
				specializations: prev.experience.specializations.includes(type)
					? prev.experience.specializations.filter((t) => t !== type)
					: [...prev.experience.specializations, type],
			},
		}));
	};

	return (
		<div className="w-full max-w-2xl">
			<div className="bg-white rounded-2xl shadow-xl p-8">
				{/* Header */}
				<div className="text-center mb-8">
					<div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
						<Briefcase className="text-white w-8 h-8" />
					</div>
					<h1 className="text-3xl font-bold text-gray-800">
						Complete Your Profile
					</h1>
					<p className="text-gray-600 mt-2">Welcome, {user?.username}!</p>
				</div>

				{/* Progress Indicator */}
				<div className="flex items-center justify-center gap-2 mb-8">
					{[1, 2, 3, 4].map((s) => (
						<React.Fragment key={s}>
							<div
								className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
									step >= s
										? 'bg-green-500 text-white'
										: 'bg-gray-200 text-gray-500'
								}`}
							>
								{s}
							</div>
							{s < 3 && (
								<div
									className={`w-12 h-1 ${
										step > s ? 'bg-green-500' : 'bg-gray-200'
									}`}
								/>
							)}
						</React.Fragment>
					))}
				</div>

				{/* Errors */}
				{errors.length > 0 && (
					<div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
						{errors.map((error, idx) => (
							<div
								key={idx}
								className="flex items-start gap-2 text-red-700 text-sm"
							>
								<AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
								<span>{error.message}</span>
							</div>
						))}
					</div>
				)}

				{/* STEP 1 */}
				{step === 1 && (
					<div className="space-y-5">
						<h2 className="text-xl font-semibold text-gray-800 mb-4">
							Basic Information
						</h2>

						{/* BUSINESS NAME */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Business Name *
							</label>
							<div className="relative">
								<Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
								<input
									type="text"
									value={formData.businessName}
									onChange={(e) =>
										setFormData({
											...formData,
											businessName: e.target.value,
										})
									}
									className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg"
								/>
							</div>
						</div>

						{/* PHONE NUMBER */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Phone Number *
							</label>
							<div className="relative">
								<Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
								<input
									type="tel"
									value={formData.phoneNumber}
									onChange={(e) =>
										setFormData({ ...formData, phoneNumber: e.target.value })
									}
									className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg"
								/>
							</div>
						</div>

						{/* CITY / PROVINCE */}
						<div className="grid grid-cols-2 gap-4">
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									City *
								</label>
								<input
									type="text"
									value={formData.address.city}
									onChange={(e) =>
										setFormData({
											...formData,
											address: { ...formData.address, city: e.target.value },
										})
									}
									className="w-full px-4 py-3 border border-gray-300 rounded-lg"
								/>
							</div>

							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Province *
								</label>
								<input
									type="text"
									value={formData.address.province}
									onChange={(e) =>
										setFormData({
											...formData,
											address: {
												...formData.address,
												province: e.target.value,
											},
										})
									}
									className="w-full px-4 py-3 border border-gray-300 rounded-lg"
								/>
							</div>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Country *
							</label>
							<input
								type="text"
								value={formData.address.country}
								onChange={(e) =>
									setFormData({
										...formData,
										address: { ...formData.address, country: e.target.value },
									})
								}
								className="w-full px-4 py-3 border border-gray-300 rounded-lg"
							/>
						</div>

						{/* STREET */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Street Address
							</label>
							<input
								type="text"
								value={formData.address.streetNum}
								onChange={(e) =>
									setFormData({
										...formData,
										address: { ...formData.address, streetNum: e.target.value },
									})
								}
								className="w-full px-4 py-3 border border-gray-300 rounded-lg"
							/>
						</div>

						{/* LONG / LAT */}
						<div className="grid grid-cols-2 gap-4">
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Longitude *
								</label>
								<input
									type="number"
									step="any"
									value={formData.coordinates[0]}
									onChange={(e) =>
										setFormData({
											...formData,
											coordinates: [e.target.value, formData.coordinates[1]],
										})
									}
									className="w-full px-4 py-3 border border-gray-300 rounded-lg"
								/>
							</div>

							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Latitude *
								</label>
								<input
									type="number"
									step="any"
									value={formData.coordinates[1]}
									onChange={(e) =>
										setFormData({
											...formData,
											coordinates: [formData.coordinates[0], e.target.value],
										})
									}
									className="w-full px-4 py-3 border border-gray-300 rounded-lg"
								/>
							</div>
						</div>
					</div>
				)}

				{/* STEP 2 */}
				{step === 2 && (
					<div className="space-y-5">
						<h2 className="text-xl font-semibold text-gray-800 mb-4">
							Service Details
						</h2>

						{/* SERVICE TYPES */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-3">
								Service Types *
							</label>
							<div className="grid grid-cols-2 gap-3">
								{SERVICE_TYPES.map((type) => (
									<button
										key={type}
										type="button"
										onClick={() => toggleServiceType(type)}
										className={`p-3 rounded-lg border-2 text-left ${
											formData.serviceTypes.includes(type)
												? 'border-green-500 bg-green-50'
												: 'border-gray-200'
										}`}
									>
										<div className="flex items-center gap-2">
											{formData.serviceTypes.includes(type) && (
												<CheckCircle className="text-green-500 w-5 h-5" />
											)}
											<span className="capitalize">
												{type.replace(/_/g, ' ')}
											</span>
										</div>
									</button>
								))}
							</div>
						</div>

						{/* HOURLY RATE */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Hourly Rate (PKR) *
							</label>
							<input
								type="number"
								value={formData.hourlyRate}
								min="0"
								onChange={(e) =>
									setFormData({ ...formData, hourlyRate: e.target.value })
								}
								className="w-full px-4 py-3 border border-gray-300 rounded-lg"
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Travel Fee (PKR)
							</label>
							<input
								type="number"
								value={formData.travelFee}
								min="0"
								onChange={(e) =>
									setFormData({ ...formData, travelFee: e.target.value })
								}
								className="w-full px-4 py-3 border border-gray-300 rounded-lg"
							/>
						</div>

						{/* SERVICE RADIUS */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Service Radius *
							</label>
							<div className="flex gap-3">
								<input
									type="number"
									min="1"
									max="500"
									value={formData.serviceArea.radius}
									onChange={(e) =>
										setFormData({
											...formData,
											serviceArea: {
												...formData.serviceArea,
												radius: Number(e.target.value),
											},
										})
									}
									className="flex-1 px-4 py-3 border border-gray-300 rounded-lg"
								/>
								<select
									value={formData.serviceArea.unit}
									onChange={(e) =>
										setFormData({
											...formData,
											serviceArea: {
												...formData.serviceArea,
												unit: e.target.value,
											},
										})
									}
									className="px-4 py-3 border border-gray-300 rounded-lg"
								>
									<option value="km">km</option>
									<option value="miles">miles</option>
								</select>
							</div>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Cities Served (comma separated)
							</label>
							<input
								type="text"
								value={formData.serviceArea.cities.join(', ')}
								onChange={(e) => {
									const cities = e.target.value
										.split(',')
										.map((c) => c.trim())
										.filter((c) => c.length > 0);
									setFormData({
										...formData,
										serviceArea: { ...formData.serviceArea, cities },
									});
								}}
								className="w-full px-4 py-3 border border-gray-300 rounded-lg"
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								States Served (comma separated)
							</label>
							<input
								type="text"
								value={formData.serviceArea.states.join(', ')}
								onChange={(e) => {
									const states = e.target.value
										.split(',')
										.map((s) => s.trim())
										.filter((s) => s.length > 0);
									setFormData({
										...formData,
										serviceArea: { ...formData.serviceArea, states },
									});
								}}
								className="w-full px-4 py-3 border border-gray-300 rounded-lg"
							/>
						</div>
					</div>
				)}

				{/* STEP 3 */}
				{step === 3 && (
					<div className="space-y-5">
						<h2 className="text-xl font-semibold text-gray-800 mb-4">
							Availability
						</h2>

						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Availability Status *
							</label>
							<select
								value={formData.availabilityStatus}
								onChange={(e) =>
									setFormData({
										...formData,
										availabilityStatus: e.target.value,
									})
								}
								className="w-full px-4 py-3 border border-gray-300 rounded-lg"
							>
								<option value="available">Available</option>
								<option value="on_leave">On Leave</option>
								<option value="busy">Busy</option>
							</select>
						</div>

						{/* WORKING DAYS */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-3">
								Working Days *
							</label>
							<div className="grid grid-cols-4 gap-2">
								{WORKING_DAYS.map((day) => (
									<button
										key={day}
										type="button"
										onClick={() => toggleWorkingDay(day)}
										className={`p-3 rounded-lg border-2 text-sm capitalize ${
											formData.workingDays.includes(day)
												? 'border-green-500 bg-green-50'
												: 'border-gray-200'
										}`}
									>
										{day}
									</button>
								))}
							</div>
						</div>

						{/* WORKING HOURS */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Working Hours *
							</label>

							<div className="grid grid-cols-2 gap-4">
								<div>
									<span className="text-sm text-gray-600">Start</span>
									<input
										type="time"
										value={formData.workingHours.start}
										onChange={(e) =>
											setFormData({
												...formData,
												workingHours: {
													...formData.workingHours,
													start: e.target.value,
												},
											})
										}
										className="w-full px-4 py-3 border border-gray-300 rounded-lg"
									/>
								</div>

								<div>
									<span className="text-sm text-gray-600">End</span>
									<input
										type="time"
										value={formData.workingHours.end}
										onChange={(e) =>
											setFormData({
												...formData,
												workingHours: {
													...formData.workingHours,
													end: e.target.value,
												},
											})
										}
										className="w-full px-4 py-3 border border-gray-300 rounded-lg"
									/>
								</div>
							</div>
						</div>
					</div>
				)}

				{step === 4 && (
					<div className="space-y-5">
						<h2 className="text-xl font-semibold text-gray-800 mb-4">
							Experience & Payment
						</h2>
						{/* YEARS IN BUSINESS */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Years in Business
							</label>
							<input
								type="number"
								min="0"
								value={formData.experience.yearsInBusiness}
								onChange={(e) =>
									setFormData({
										...formData,
										experience: {
											...formData.experience,
											yearsInBusiness: e.target.value,
										},
									})
								}
								className="w-full px-4 py-3 border border-gray-300 rounded-lg"
							/>
						</div>
						{/* SPECIALIZATIONS */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-3">
								Specializations
							</label>
							<div className="grid grid-cols-2 gap-3">
								{SERVICE_TYPES.map((type) => (
									<button
										key={type}
										type="button"
										onClick={() => toggleSpecialization(type)}
										className={`p-3 rounded-lg border-2 text-left ${
											formData.experience.specializations.includes(type)
												? 'border-green-500 bg-green-50'
												: 'border-gray-200'
										}`}
									>
										<div className="flex items-center gap-2">
											{formData.experience.specializations.includes(type) && (
												<CheckCircle className="text-green-500 w-5 h-5" />
											)}
											<span className="capitalize">
												{type.replace(/_/g, ' ')}
											</span>
										</div>
									</button>
								))}
							</div>
						</div>
						{/* PAYEE NAME */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Payee Name for Payments
							</label>
							<input
								type="text"
								value={formData.paymentDetails.payeeName}
								onChange={(e) =>
									setFormData({
										...formData,
										paymentDetails: {
											...formData.paymentDetails,
											payeeName: e.target.value,
										},
									})
								}
								className="w-full px-4 py-3 border border-gray-300 rounded-lg"
							/>
						</div>
					</div>
				)}

				{/* ACTION BUTTONS */}
				<div className="mt-8 flex justify-between">
					{step > 1 && (
						<button
							onClick={() => setStep(step - 1)}
							className="px-6 py-3 border border-gray-300 rounded-lg"
						>
							Back
						</button>
					)}

					{step < 4 && (
						<button
							onClick={() => setStep(step + 1)}
							className="px-6 py-3 bg-green-500 text-white rounded-lg"
						>
							Next
						</button>
					)}

					{step === 4 && (
						<button
							onClick={handleSubmit}
							disabled={loading}
							className="px-6 py-3 bg-green-600 text-white rounded-lg"
						>
							{loading ? 'Saving...' : 'Complete Profile'}
						</button>
					)}
				</div>
			</div>
		</div>
	);
}
