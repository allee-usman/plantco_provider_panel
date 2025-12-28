import { Award, Building, Calendar, DollarSign, User } from 'lucide-react';

const NavigationTabs = ({ activeSection, setActiveSection }) => (
	<div className="bg-white rounded-full shadow-sm p-1.5 border border-gray-100 mb-6">
		<div className="flex flex-1 items-center justify-between overflow-x-auto">
			{[
				{ id: 'basic', label: 'Basic Info', icon: User },
				{ id: 'business', label: 'Business Details', icon: Building },
				{ id: 'services', label: 'Services & Pricing', icon: DollarSign },
				{ id: 'availability', label: 'Availability', icon: Calendar },
				{ id: 'portfolio', label: 'Portfolio', icon: Award },
			].map((tab) => (
				<button
					key={tab.id}
					onClick={() => setActiveSection(tab.id)}
					className={`flex items-center gap-2 px-6 py-2.5 font-medium transition-colors whitespace-nowrap ${
						activeSection === tab.id
							? 'text-lime-700  bg-lime-100/50 rounded-full'
							: 'text-gray-600 hover:text-gray-900'
					}`}
				>
					<tab.icon size={18} />
					{tab.label}
				</button>
			))}
		</div>
	</div>
);

export default NavigationTabs;
