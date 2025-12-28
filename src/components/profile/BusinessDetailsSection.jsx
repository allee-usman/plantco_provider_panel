// src/components/profile/BusinessDetailsSection.jsx
import { X } from 'lucide-react';

const BusinessDetailsSection = ({
	formData,
	isEditing,
	onChange,
	onNestedChange,
	onAddCity,
	onRemoveCity,
}) => {
	return (
		<div className="space-y-6">
			<h2 className="text-2xl font-bold text-gray-900 mb-6">
				Business Details
			</h2>

			<div>
				<label className="block text-sm font-medium text-gray-700 mb-2">
					Business Name
				</label>
				<input
					type="text"
					value={formData?.businessName || ''}
					disabled={!isEditing}
					className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
					onChange={(e) => onChange('businessName', e.target.value)}
				/>
			</div>

			<div>
				<label className="block text-sm font-medium text-gray-700 mb-2">
					Bio
				</label>
				<textarea
					value={formData?.bio || ''}
					disabled={!isEditing}
					rows={4}
					maxLength={400}
					className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
					onChange={(e) => onChange('bio', e.target.value)}
				/>
				<p className="text-xs text-gray-500 mt-1">
					{formData?.bio?.length || 0}/400 characters
				</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Years in Business
					</label>
					<input
						type="number"
						value={formData?.yearsInBusiness || 0}
						disabled={!isEditing}
						min="0"
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
						onChange={(e) =>
							onChange('yearsInBusiness', parseInt(e.target.value) || 0)
						}
					/>
				</div>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Service Radius
					</label>
					<div className="flex gap-2">
						<input
							type="number"
							value={formData?.radius || 25}
							disabled={!isEditing}
							min="1"
							className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
							onChange={(e) =>
								onChange('radius', parseInt(e.target.value) || 25)
							}
						/>
						<select
							value={formData?.unit || 'km'}
							disabled={!isEditing}
							className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
							onChange={(e) => onChange('unit', e.target.value)}
						>
							<option value="km">KM</option>
							<option value="miles">Miles</option>
						</select>
					</div>
				</div>
			</div>

			<div>
				<label className="block text-sm font-medium text-gray-700 mb-2">
					Business Address
				</label>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<input
						type="text"
						placeholder="Street"
						value={formData?.address?.street || ''}
						disabled={!isEditing}
						className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
						onChange={(e) =>
							onNestedChange('address', 'street', e.target.value)
						}
					/>
					<input
						type="text"
						placeholder="City"
						value={formData?.address?.city || ''}
						disabled={!isEditing}
						className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
						onChange={(e) => onNestedChange('address', 'city', e.target.value)}
					/>
					<input
						type="text"
						placeholder="Province/State"
						value={formData?.address?.province || ''}
						disabled={!isEditing}
						className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
						onChange={(e) =>
							onNestedChange('address', 'province', e.target.value)
						}
					/>
					<input
						type="text"
						placeholder="Postal Code"
						value={formData?.address?.postalCode || ''}
						disabled={!isEditing}
						className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
						onChange={(e) =>
							onNestedChange('address', 'postalCode', e.target.value)
						}
					/>
				</div>
			</div>

			<div>
				<label className="block text-sm font-medium text-gray-700 mb-2">
					Service Cities
				</label>
				<div className="flex flex-wrap gap-2 mb-3">
					{formData?.cities?.map((city, idx) => (
						<span
							key={idx}
							className="px-3 py-1 bg-lime-100 text-lime-800 rounded-full text-sm font-medium flex items-center gap-2"
						>
							{city}
							{isEditing && (
								<button
									onClick={() => onRemoveCity(city)}
									className="hover:text-lime-900"
									type="button"
								>
									<X size={14} />
								</button>
							)}
						</span>
					))}
				</div>
				{isEditing && (
					<div className="flex gap-2">
						<input
							type="text"
							placeholder="Enter city name"
							className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent"
							onKeyPress={(e) => {
								if (e.key === 'Enter') {
									e.preventDefault();
									onAddCity(e.target.value);
									e.target.value = '';
								}
							}}
						/>
						<button
							onClick={(e) => {
								const input = e.target.previousElementSibling;
								onAddCity(input.value);
								input.value = '';
							}}
							className="px-4 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700 font-medium whitespace-nowrap"
							type="button"
						>
							Add City
						</button>
					</div>
				)}
			</div>
		</div>
	);
};

export default BusinessDetailsSection;
