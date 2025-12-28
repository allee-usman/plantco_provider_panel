import React, { useState } from 'react';
import {
	MessageCircle,
	Search,
	MoreVertical,
	Phone,
	Video,
	Send,
	Paperclip,
	Smile,
	Check,
	CheckCheck,
	Clock,
	Star,
	Calendar,
	MapPin,
	DollarSign,
	Archive,
	Trash2,
	Flag,
	User,
	X,
	ChevronLeft,
	Filter,
	AlertCircle,
	Info,
	FileText,
	Camera,
	Mic,
} from 'lucide-react';

const MessagesScreen = () => {
	const [selectedChat, setSelectedChat] = useState(null);
	const [messageInput, setMessageInput] = useState('');
	const [searchTerm, setSearchTerm] = useState('');
	const [filterType, setFilterType] = useState('all'); // all, unread, important

	// Mock conversations data
	const conversations = [
		{
			id: 1,
			customer: {
				name: 'Sarah Johnson',
				avatar:
					'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
				status: 'online',
			},
			lastMessage: {
				text: 'Thank you so much! The garden looks amazing!',
				time: '2 min ago',
				sender: 'customer',
				read: true,
			},
			unreadCount: 0,
			isPinned: false,
			isImportant: false,
			relatedBooking: {
				id: 1,
				service: 'Garden Design',
				date: '2024-12-10',
				amount: 2500,
			},
			messages: [
				{
					id: 1,
					text: 'Hi Ahmed! I wanted to book a garden design consultation.',
					sender: 'customer',
					time: '10:30 AM',
					date: '2024-12-09',
					read: true,
				},
				{
					id: 2,
					text: "Hello Sarah! I'd be happy to help. How about tomorrow at 2 PM?",
					sender: 'provider',
					time: '10:35 AM',
					date: '2024-12-09',
					read: true,
				},
				{
					id: 3,
					text: 'Perfect! That works for me.',
					sender: 'customer',
					time: '10:40 AM',
					date: '2024-12-09',
					read: true,
				},
				{
					id: 4,
					text: "Great! I've confirmed your booking. See you tomorrow!",
					sender: 'provider',
					time: '10:42 AM',
					date: '2024-12-09',
					read: true,
				},
				{
					id: 5,
					text: 'Thank you so much! The garden looks amazing!',
					sender: 'customer',
					time: '2:05 PM',
					date: '2024-12-10',
					read: true,
				},
			],
		},
		{
			id: 2,
			customer: {
				name: 'Michael Chen',
				avatar:
					'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
				status: 'offline',
			},
			lastMessage: {
				text: 'Can we reschedule to next week?',
				time: '15 min ago',
				sender: 'customer',
				read: false,
			},
			unreadCount: 2,
			isPinned: true,
			isImportant: true,
			relatedBooking: {
				id: 2,
				service: 'Lawn Mowing',
				date: '2024-12-11',
				amount: 1200,
			},
			messages: [
				{
					id: 1,
					text: 'Hi! I need to reschedule my appointment.',
					sender: 'customer',
					time: '1:20 PM',
					date: '2024-12-10',
					read: false,
				},
				{
					id: 2,
					text: 'Can we reschedule to next week?',
					sender: 'customer',
					time: '1:25 PM',
					date: '2024-12-10',
					read: false,
				},
			],
		},
		{
			id: 3,
			customer: {
				name: 'Emily Rodriguez',
				avatar:
					'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
				status: 'online',
			},
			lastMessage: {
				text: 'Sounds good! See you Thursday.',
				time: '1 hour ago',
				sender: 'customer',
				read: true,
			},
			unreadCount: 0,
			isPinned: false,
			isImportant: false,
			relatedBooking: {
				id: 3,
				service: 'Tree Pruning',
				date: '2024-12-12',
				amount: 1800,
			},
			messages: [
				{
					id: 1,
					text: 'Hello! What time works best for the tree pruning?',
					sender: 'customer',
					time: '11:00 AM',
					date: '2024-12-10',
					read: true,
				},
				{
					id: 2,
					text: 'Hi Emily! I have a slot available on Thursday at 9 AM.',
					sender: 'provider',
					time: '11:15 AM',
					date: '2024-12-10',
					read: true,
				},
				{
					id: 3,
					text: 'Sounds good! See you Thursday.',
					sender: 'customer',
					time: '11:20 AM',
					date: '2024-12-10',
					read: true,
				},
			],
		},
		{
			id: 4,
			customer: {
				name: 'David Thompson',
				avatar:
					'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
				status: 'offline',
			},
			lastMessage: {
				text: 'Thanks for the quick response!',
				time: '3 hours ago',
				sender: 'customer',
				read: true,
			},
			unreadCount: 0,
			isPinned: false,
			isImportant: false,
			relatedBooking: {
				id: 4,
				service: 'Fertilizing',
				date: '2024-12-13',
				amount: 950,
			},
			messages: [
				{
					id: 1,
					text: 'Hi! Quick question about the fertilizer you use.',
					sender: 'customer',
					time: '8:30 AM',
					date: '2024-12-10',
					read: true,
				},
				{
					id: 2,
					text: "We use organic, eco-friendly fertilizers. They're safe for pets and children.",
					sender: 'provider',
					time: '8:35 AM',
					date: '2024-12-10',
					read: true,
				},
				{
					id: 3,
					text: 'Thanks for the quick response!',
					sender: 'customer',
					time: '8:40 AM',
					date: '2024-12-10',
					read: true,
				},
			],
		},
		{
			id: 5,
			customer: {
				name: 'Lisa Anderson',
				avatar:
					'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
				status: 'online',
			},
			lastMessage: {
				text: "I'll send you the photos",
				time: 'Yesterday',
				sender: 'customer',
				read: true,
			},
			unreadCount: 0,
			isPinned: false,
			isImportant: false,
			relatedBooking: {
				id: 5,
				service: 'Garden Maintenance',
				date: '2024-12-14',
				amount: 1500,
			},
			messages: [
				{
					id: 1,
					text: 'Hi! Can you take a look at my current garden setup?',
					sender: 'customer',
					time: '2:00 PM',
					date: '2024-12-09',
					read: true,
				},
				{
					id: 2,
					text: 'Of course! Please send me some photos.',
					sender: 'provider',
					time: '2:10 PM',
					date: '2024-12-09',
					read: true,
				},
				{
					id: 3,
					text: "I'll send you the photos",
					sender: 'customer',
					time: '2:15 PM',
					date: '2024-12-09',
					read: true,
				},
			],
		},
	];

	const quickReplies = [
		"I'm available tomorrow",
		'What time works for you?',
		'Thank you for choosing our service',
		"I'll be there on time",
		'Let me check my schedule',
	];

	const ConversationItem = ({ conversation }) => {
		const isActive = selectedChat?.id === conversation.id;

		return (
			<button
				onClick={() => setSelectedChat(conversation)}
				className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 transition-colors relative ${
					isActive ? 'bg-lime-50 border-r-4 border-lime-600' : ''
				}`}
			>
				{/* Avatar with status */}
				<div className="relative flex-shrink-0">
					<img
						src={conversation.customer.avatar}
						alt={conversation.customer.name}
						className="w-12 h-12 rounded-full object-cover"
					/>
					<div
						className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
							conversation.customer.status === 'online'
								? 'bg-lime-500'
								: 'bg-gray-400'
						}`}
					/>
				</div>

				{/* Content */}
				<div className="flex-1 min-w-0">
					<div className="flex items-start justify-between mb-1">
						<div className="flex items-center gap-2">
							<h3 className="font-bold text-gray-900 truncate">
								{conversation.customer.name}
							</h3>
							{conversation.isImportant && (
								<Star
									size={14}
									className="text-yellow-500 fill-yellow-500 flex-shrink-0"
								/>
							)}
						</div>
						<span className="text-xs text-gray-500 flex-shrink-0 ml-2">
							{conversation.lastMessage.time}
						</span>
					</div>

					<div className="flex items-center justify-between">
						<p
							className={`text-sm truncate ${
								conversation.unreadCount > 0
									? 'font-semibold text-gray-900'
									: 'text-gray-600'
							}`}
						>
							{conversation.lastMessage.sender === 'provider' && (
								<span className="mr-1">
									{conversation.lastMessage.read ? (
										<CheckCheck size={14} className="inline text-blue-500" />
									) : (
										<Check size={14} className="inline text-gray-400" />
									)}
								</span>
							)}
							{conversation.lastMessage.text}
						</p>
						{conversation.unreadCount > 0 && (
							<span className="ml-2 w-5 h-5 bg-lime-600 text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
								{conversation.unreadCount}
							</span>
						)}
					</div>
				</div>
			</button>
		);
	};

	const MessageBubble = ({ message, isOwn }) => (
		<div className={`flex ${isOwn ? 'justify-end' : 'justify-start'} mb-4`}>
			<div className={`max-w-[70%] ${isOwn ? 'order-2' : 'order-1'}`}>
				<div
					className={`rounded-2xl px-4 py-2 ${
						isOwn
							? 'bg-lime-600 text-white rounded-br-none'
							: 'bg-gray-200 text-gray-900 rounded-bl-none'
					}`}
				>
					<p className="text-sm leading-relaxed">{message.text}</p>
				</div>
				<div
					className={`flex items-center gap-1 mt-1 text-xs text-gray-500 ${
						isOwn ? 'justify-end' : 'justify-start'
					}`}
				>
					<span>{message.time}</span>
					{isOwn &&
						(message.read ? (
							<CheckCheck size={14} className="text-blue-500" />
						) : (
							<Check size={14} className="text-gray-400" />
						))}
				</div>
			</div>
		</div>
	);

	const DateDivider = ({ date }) => (
		<div className="flex items-center justify-center my-6">
			<div className="px-4 py-1 bg-gray-200 rounded-full">
				<span className="text-xs font-medium text-gray-600">{date}</span>
			</div>
		</div>
	);

	const handleSendMessage = () => {
		if (messageInput.trim() && selectedChat) {
			// Add message logic here
			console.log('Sending message:', messageInput);
			setMessageInput('');
		}
	};

	const filteredConversations = conversations
		.filter((conv) => {
			const matchesSearch = conv.customer.name
				.toLowerCase()
				.includes(searchTerm.toLowerCase());
			const matchesFilter =
				filterType === 'all' ||
				(filterType === 'unread' && conv.unreadCount > 0) ||
				(filterType === 'important' && conv.isImportant);
			return matchesSearch && matchesFilter;
		})
		.sort((a, b) => {
			if (a.isPinned && !b.isPinned) return -1;
			if (!a.isPinned && b.isPinned) return 1;
			return 0;
		});

	const totalUnread = conversations.reduce(
		(sum, conv) => sum + conv.unreadCount,
		0
	);

	return (
		<div className="h-screen bg-gray-50 flex overflow-hidden">
			{/* Sidebar - Conversations List */}
			<div className="w-96 bg-white border-r border-gray-200 flex flex-col">
				{/* Sidebar Header */}
				<div className="p-4 border-b border-gray-200">
					<div className="flex items-center justify-between mb-4">
						<h1 className="text-2xl font-bold text-gray-900">Messages</h1>
						{totalUnread > 0 && (
							<span className="px-3 py-1 bg-lime-600 text-white text-sm font-bold rounded-full">
								{totalUnread} new
							</span>
						)}
					</div>

					{/* Search */}
					<div className="relative mb-3">
						<Search
							size={18}
							className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
						/>
						<input
							type="text"
							placeholder="Search conversations..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 text-sm"
						/>
					</div>

					{/* Filters */}
					<div className="flex gap-2">
						<button
							onClick={() => setFilterType('all')}
							className={`flex-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
								filterType === 'all'
									? 'bg-lime-100 text-lime-800'
									: 'bg-gray-100 text-gray-600 hover:bg-gray-200'
							}`}
						>
							All
						</button>
						<button
							onClick={() => setFilterType('unread')}
							className={`flex-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
								filterType === 'unread'
									? 'bg-lime-100 text-lime-800'
									: 'bg-gray-100 text-gray-600 hover:bg-gray-200'
							}`}
						>
							Unread
						</button>
						<button
							onClick={() => setFilterType('important')}
							className={`flex-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
								filterType === 'important'
									? 'bg-lime-100 text-lime-800'
									: 'bg-gray-100 text-gray-600 hover:bg-gray-200'
							}`}
						>
							Important
						</button>
					</div>
				</div>

				{/* Conversations List */}
				<div className="flex-1 overflow-y-auto">
					{filteredConversations.length > 0 ? (
						filteredConversations.map((conversation) => (
							<ConversationItem
								key={conversation.id}
								conversation={conversation}
							/>
						))
					) : (
						<div className="flex flex-col items-center justify-center h-full p-8 text-center">
							<MessageCircle size={48} className="text-gray-300 mb-3" />
							<p className="text-gray-600 font-medium">
								No conversations found
							</p>
							<p className="text-sm text-gray-500 mt-1">
								Try adjusting your filters
							</p>
						</div>
					)}
				</div>
			</div>

			{/* Main Chat Area */}
			{selectedChat ? (
				<div className="flex-1 flex flex-col bg-white">
					{/* Chat Header */}
					<div className="p-4 border-b border-gray-200 flex items-center justify-between">
						<div className="flex items-center gap-3">
							<div className="relative">
								<img
									src={selectedChat.customer.avatar}
									alt={selectedChat.customer.name}
									className="w-12 h-12 rounded-full object-cover"
								/>
								<div
									className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
										selectedChat.customer.status === 'online'
											? 'bg-lime-500'
											: 'bg-gray-400'
									}`}
								/>
							</div>
							<div>
								<h2 className="font-bold text-gray-900">
									{selectedChat.customer.name}
								</h2>
								<p className="text-sm text-gray-600">
									{selectedChat.customer.status === 'online'
										? 'Active now'
										: 'Offline'}
								</p>
							</div>
						</div>

						<div className="flex items-center gap-2">
							<button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
								<Phone size={20} className="text-gray-600" />
							</button>
							<button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
								<Video size={20} className="text-gray-600" />
							</button>
							<button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
								<Info size={20} className="text-gray-600" />
							</button>
						</div>
					</div>

					{/* Booking Info Banner */}
					{selectedChat.relatedBooking && (
						<div className="px-4 py-3 bg-blue-50 border-b border-blue-100">
							<div className="flex items-center justify-between">
								<div className="flex items-center gap-3">
									<Calendar size={18} className="text-blue-600" />
									<div>
										<p className="text-sm font-semibold text-gray-900">
											{selectedChat.relatedBooking.service}
										</p>
										<p className="text-xs text-gray-600">
											{new Date(
												selectedChat.relatedBooking.date
											).toLocaleDateString()}{' '}
											• ₨{selectedChat.relatedBooking.amount}
										</p>
									</div>
								</div>
								<button className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">
									View Booking
								</button>
							</div>
						</div>
					)}

					{/* Messages Area */}
					<div className="flex-1 overflow-y-auto p-4 bg-gray-50">
						<DateDivider date="December 9, 2024" />
						{selectedChat.messages.map((message) => (
							<MessageBubble
								key={message.id}
								message={message}
								isOwn={message.sender === 'provider'}
							/>
						))}
					</div>

					{/* Quick Replies */}
					<div className="px-4 py-2 border-t border-gray-200 bg-white">
						<div className="flex gap-2 overflow-x-auto pb-2">
							{quickReplies.map((reply, idx) => (
								<button
									key={idx}
									onClick={() => setMessageInput(reply)}
									className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 whitespace-nowrap transition-colors"
								>
									{reply}
								</button>
							))}
						</div>
					</div>

					{/* Message Input */}
					<div className="p-4 border-t border-gray-200 bg-white">
						<div className="flex items-end gap-2">
							<button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
								<Paperclip size={20} className="text-gray-600" />
							</button>
							<button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
								<Camera size={20} className="text-gray-600" />
							</button>

							<div className="flex-1 relative">
								<textarea
									value={messageInput}
									onChange={(e) => setMessageInput(e.target.value)}
									onKeyPress={(e) => {
										if (e.key === 'Enter' && !e.shiftKey) {
											e.preventDefault();
											handleSendMessage();
										}
									}}
									placeholder="Type a message..."
									rows={1}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 resize-none"
								/>
							</div>

							<button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
								<Smile size={20} className="text-gray-600" />
							</button>

							<button
								onClick={handleSendMessage}
								disabled={!messageInput.trim()}
								className={`p-3 rounded-lg transition-colors ${
									messageInput.trim()
										? 'bg-lime-600 hover:bg-lime-700 text-white'
										: 'bg-gray-200 text-gray-400 cursor-not-allowed'
								}`}
							>
								<Send size={20} />
							</button>
						</div>
					</div>
				</div>
			) : (
				<div className="flex-1 flex flex-col items-center justify-center bg-gray-50">
					<MessageCircle size={64} className="text-gray-300 mb-4" />
					<h3 className="text-xl font-bold text-gray-900 mb-2">
						Select a conversation
					</h3>
					<p className="text-gray-600">Choose a customer to start messaging</p>
				</div>
			)}
		</div>
	);
};

export default MessagesScreen;
