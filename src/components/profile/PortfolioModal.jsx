// src/components/profile/PortfolioModal.jsx
import { X, Upload } from 'lucide-react';
import { SERVICE_TYPE_LABELS } from '../../constants/constants';

const PortfolioModal = ({
	newPortfolioItem,
	setNewPortfolioItem,
	onClose,
	onSave,
}) => {
	return (
		<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
			<div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
				<div className="p-6 border-b border-gray-200 flex items-center justify-between">
					<h3 className="text-xl font-bold text-gray-900">
						Add Portfolio Project
					</h3>
					<button
						onClick={onClose}
						className="p-2 hover:bg-gray-100 rounded-lg"
					>
						<X size={20} />
					</button>
				</div>

				<div className="p-6 space-y-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Project Title *
						</label>
						<input
							type="text"
							value={newPortfolioItem.title}
							onChange={(e) =>
								setNewPortfolioItem({
									...newPortfolioItem,
									title: e.target.value,
								})
							}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
							placeholder="e.g., Modern Garden Transformation"
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Description
						</label>
						<textarea
							value={newPortfolioItem.description}
							onChange={(e) =>
								setNewPortfolioItem({
									...newPortfolioItem,
									description: e.target.value,
								})
							}
							rows={3}
							maxLength={500}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
							placeholder="Describe the project..."
						/>
						<p className="text-xs text-gray-500 mt-1">
							{newPortfolioItem.description.length}/500 characters
						</p>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Service Type *
						</label>
						<select
							value={newPortfolioItem.serviceType}
							onChange={(e) =>
								setNewPortfolioItem({
									...newPortfolioItem,
									serviceType: e.target.value,
								})
							}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
						>
							<option value="">Select a service type</option>
							{Object.entries(SERVICE_TYPE_LABELS).map(([key, label]) => (
								<option key={key} value={key}>
									{label}
								</option>
							))}
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Completion Date
						</label>
						<input
							type="date"
							value={newPortfolioItem.completedDate}
							onChange={(e) =>
								setNewPortfolioItem({
									...newPortfolioItem,
									completedDate: e.target.value,
								})
							}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Images
						</label>
						<label className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-lime-500 cursor-pointer block">
							<input
								type="file"
								multiple
								accept="image/*"
								className="hidden"
								onChange={(e) => {
									const files = Array.from(e.target.files);
									setNewPortfolioItem({
										...newPortfolioItem,
										images: files,
									});
								}}
							/>
							<Upload size={48} className="mx-auto text-gray-400 mb-2" />
							<p className="text-sm text-gray-600">
								{newPortfolioItem.images.length > 0
									? `${newPortfolioItem.images.length} file(s) selected`
									: 'Click to upload images'}
							</p>
							<p className="text-xs text-gray-500 mt-1">Maximum 10 images</p>
						</label>
					</div>
				</div>

				<div className="p-6 border-t border-gray-200 flex justify-end gap-3">
					<button
						onClick={onClose}
						className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
					>
						Cancel
					</button>
					<button
						onClick={onSave}
						className="px-4 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700 font-medium"
					>
						Add Project
					</button>
				</div>
			</div>
		</div>
	);
};

export default PortfolioModal;
