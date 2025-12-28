// src/components/profile/PortfolioSection.jsx
import { Plus, Trash2, Calendar } from 'lucide-react';
import { SERVICE_TYPE_LABELS } from '../../constants/constants';

const PortfolioSection = ({
	portfolio,
	isEditing,
	onOpenModal,
	onDeleteItem,
}) => {
	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between mb-6">
				<h2 className="text-2xl font-bold text-gray-900">Portfolio</h2>
				{isEditing && (
					<button
						onClick={onOpenModal}
						className="flex items-center gap-2 px-4 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700 font-medium"
					>
						<Plus size={18} />
						Add Project
					</button>
				)}
			</div>

			{portfolio && portfolio.length > 0 ? (
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					{portfolio.map((item, idx) => (
						<div
							key={idx}
							className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
						>
							<div className="relative h-48">
								<img
									src={item.images?.[0] || '/placeholder-image.jpg'}
									alt={item.title}
									className="w-full h-full object-cover"
								/>
								{isEditing && (
									<button
										onClick={() => onDeleteItem(idx)}
										className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
									>
										<Trash2 size={16} />
									</button>
								)}
							</div>
							<div className="p-4">
								<div className="flex items-center justify-between mb-2">
									<h3 className="font-bold text-gray-900">{item.title}</h3>
									<span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">
										{SERVICE_TYPE_LABELS[item.serviceType] || item.serviceType}
									</span>
								</div>
								<p className="text-sm text-gray-600 mb-3">{item.description}</p>
								{item.completedDate && (
									<div className="flex items-center text-xs text-gray-500">
										<Calendar size={14} className="mr-1" />
										{new Date(item.completedDate).toLocaleDateString()}
									</div>
								)}
							</div>
						</div>
					))}
				</div>
			) : (
				<div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
					<p className="text-gray-500 mb-4">No portfolio items yet</p>
					{isEditing && (
						<button
							onClick={onOpenModal}
							className="px-4 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700 font-medium"
						>
							Add Your First Project
						</button>
					)}
				</div>
			)}
		</div>
	);
};

export default PortfolioSection;
