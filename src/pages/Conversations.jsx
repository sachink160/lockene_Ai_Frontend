import React, { useState } from 'react';
import { Search, MessageSquare, User, Phone, MoreVertical, Send } from 'lucide-react';
import Badge from '../components/Badge';

const MOCK_CONVERSATIONS = [
    { id: 1, user: 'Sarah Connor', lastMessage: 'I need to reschedule my appointment.', time: '10:30 AM', unread: 2, type: 'sms' },
    { id: 2, user: 'John Doe', lastMessage: 'Thanks for the info!', time: 'Yesterday', unread: 0, type: 'email' },
    { id: 3, user: 'Jane Smith', lastMessage: 'Can you send me the pricing?', time: 'Yesterday', unread: 0, type: 'whatsapp' },
    { id: 4, user: 'Kyle Reese', lastMessage: 'System is down.', time: '2 days ago', unread: 0, type: 'sms' },
];

const MOCK_MESSAGES = [
    { id: 1, sender: 'user', text: 'Hi, I have a question about my subscription.', time: '10:00 AM' },
    { id: 2, sender: 'agent', text: 'Hello Sarah! I\'d be happy to help. What seems to be the issue?', time: '10:01 AM' },
    { id: 3, sender: 'user', text: 'I need to upgrade to the Enterprise plan but I can\'t find the option.', time: '10:05 AM' },
    { id: 4, sender: 'agent', text: 'I can help you with that. Let me pull up your account details.', time: '10:06 AM' },
    { id: 5, sender: 'user', text: 'Great, thanks.', time: '10:07 AM' },
];

const Conversations = () => {
    const [selectedId, setSelectedId] = useState(1);
    const [messageInput, setMessageInput] = useState('');

    return (
        <div className="flex h-[calc(100vh-8rem)] gap-6">
            {/* Sidebar List */}
            <div className="w-1/3 flex flex-col card overflow-hidden">
                <div className="p-4 border-b border-light" style={{ borderColor: 'var(--border-light)' }}>
                    <h2 className="text-lg font-bold mb-4">Inbox</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
                        <input
                            type="text"
                            placeholder="Search messages..."
                            className="w-full bg-white/5 border border-light rounded-lg pl-9 pr-4 py-2 text-sm text-main focus:outline-none focus:border-primary transition-colors"
                            style={{ borderColor: 'var(--border-light)' }}
                        />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {MOCK_CONVERSATIONS.map((conv) => (
                        <div
                            key={conv.id}
                            onClick={() => setSelectedId(conv.id)}
                            className={`p-4 border-b border-light cursor-pointer hover:bg-white/5 transition-colors ${selectedId === conv.id ? 'bg-white/5 border-l-2 border-l-primary' : ''}`}
                            style={{ borderColor: 'var(--border-light)', borderLeftColor: selectedId === conv.id ? 'var(--primary)' : 'transparent' }}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <h3 className={`font-medium ${selectedId === conv.id ? 'text-primary' : 'text-main'}`}>{conv.user}</h3>
                                <span className="text-xs text-muted">{conv.time}</span>
                            </div>
                            <p className="text-sm text-dim truncate mb-2">{conv.lastMessage}</p>
                            <div className="flex justify-between items-center">
                                <Badge variant="default">{conv.type}</Badge>
                                {conv.unread > 0 && (
                                    <span className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-white">
                                        {conv.unread}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 card flex flex-col overflow-hidden">
                {/* Header */}
                <div className="p-4 border-b border-light flex justify-between items-center" style={{ borderColor: 'var(--border-light)' }}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                            SC
                        </div>
                        <div>
                            <h2 className="font-bold text-main">Sarah Connor</h2>
                            <p className="text-xs text-muted flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                Online
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button className="p-2 hover:bg-white/10 rounded-lg text-muted hover:text-main transition-colors">
                            <Phone size={20} />
                        </button>
                        <button className="p-2 hover:bg-white/10 rounded-lg text-muted hover:text-main transition-colors">
                            <User size={20} />
                        </button>
                        <button className="p-2 hover:bg-white/10 rounded-lg text-muted hover:text-main transition-colors">
                            <MoreVertical size={20} />
                        </button>
                    </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {MOCK_MESSAGES.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
                            <div
                                className={`max-w-[70%] p-3 rounded-2xl ${msg.sender === 'user'
                                        ? 'bg-white/10 rounded-tl-none'
                                        : 'bg-primary text-white rounded-tr-none'
                                    }`}
                            >
                                <p className="text-sm">{msg.text}</p>
                                <p className={`text-[10px] mt-1 ${msg.sender === 'user' ? 'text-muted' : 'text-white/70'}`}>
                                    {msg.time}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Input */}
                <div className="p-4 border-t border-light" style={{ borderColor: 'var(--border-light)' }}>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Type a message..."
                            className="flex-1 bg-white/5 border border-light rounded-lg px-4 py-2 text-main focus:outline-none focus:border-primary transition-colors"
                            style={{ borderColor: 'var(--border-light)' }}
                            value={messageInput}
                            onChange={(e) => setMessageInput(e.target.value)}
                        />
                        <button className="btn-primary p-2 rounded-lg flex items-center justify-center w-10 h-10">
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Conversations;
