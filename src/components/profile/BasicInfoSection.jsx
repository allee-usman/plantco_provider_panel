import React from 'react';

const BasicInfoSection = ({ formData, isEditing, onChange }) => {
	return (
		<div className="space-y-6">
			<h2 className="text-2xl font-bold text-gray-900 mb-6">
				Basic Information
			</h2>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Full Name
					</label>
					<input
						type="text"
						value={formData?.name || ''}
						disabled={!isEditing}
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
						onChange={(e) => onChange('name', e.target.value)}
					/>
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Username
					</label>
					<input
						type="text"
						value={formData?.username || ''}
						disabled={!isEditing}
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
						onChange={(e) => onChange('username', e.target.value)}
					/>
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Email
					</label>
					<input
						type="email"
						value={formData?.email || ''}
						disabled={!isEditing}
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
						onChange={(e) => onChange('email', e.target.value)}
					/>
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Phone Number
					</label>
					<input
						type="tel"
						value={formData?.phoneNumber || ''}
						disabled={!isEditing}
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent disabled:bg-gray-50"
						onChange={(e) => onChange('phoneNumber', e.target.value)}
					/>
				</div>
			</div>
		</div>
	);
};

export default React.memo(BasicInfoSection);
