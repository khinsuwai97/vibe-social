'use client';
import React, { useState } from 'react';
import { X, Send, Mail } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { Message, ChatMessage } from '../types';

const Messages: React.FC = () => {
    const { messages, updateMessage } = useApp();
    const [selectedChat, setSelectedChat] = useState<Message | null>(null);
    const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
    const [messageInput, setMessageInput] = useState<string>('');

    const openChat = (message: Message) => {
        setSelectedChat(message);
        setChatMessages([
            { id: 1, sender: 'them', text: 'Hey! How are you?', time: '2:30 PM' },
            { id: 2, sender: 'me', text: 'I\'m great! How about you?', time: '2:32 PM' },
            { id: 3, sender: 'them', text: message.lastMessage, time: message.time }
        ]);
        updateMessage(message.id, { unread: 0 });
    };

    const sendMessage = () => {
        if (messageInput.trim()) {
            setChatMessages([...chatMessages, {
                id: chatMessages.length + 1,
                sender: 'me',
                text: messageInput,
                time: 'Just now'
            }]);
            setMessageInput('');
        }
    };

    return (
        <div className="animate-fade-in max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-4 h-[calc(100vh-12rem)]">
                {/* Conversations List */}
                <div className={`glass-card rounded-2xl overflow-hidden ${selectedChat ? 'hidden md:block' : 'block'}`}>
                    <div className="p-4 border-b border-white/10">
                        <h2 className="text-xl font-display font-bold">Messages</h2>
                    </div>
                    <div className="divide-y divide-white/10 overflow-y-auto scrollbar-hide h-full">
                        {messages.map(msg => (
                            <button
                                key={msg.id}
                                onClick={() => openChat(msg)}
                                className="w-full p-4 hover:bg-white/5 transition-colors text-left flex items-center gap-3 cursor-pointer"
                            >
                                <div className="relative">
                                    <img
                                        src={msg.user.avatar}
                                        alt={msg.user.name}
                                        className="w-12 h-12 rounded-full"
                                    />
                                    {msg.unread > 0 && (
                                        <span className="absolute -top-1 -right-1 w-5 h-5 notification-badge rounded-full text-xs flex items-center justify-center font-semibold cursor-pointer">
                                            {msg.unread}
                                        </span>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold truncate">{msg.user.name}</h3>
                                    <p className="text-sm text-gray-400 truncate">{msg.lastMessage}</p>
                                </div>
                                <span className="text-xs text-gray-500">{msg.time}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Chat Window */}
                <div className={`md:col-span-2 glass-card rounded-2xl overflow-hidden flex flex-col ${selectedChat ? 'block' : 'hidden md:flex'}`}>
                    {selectedChat ? (
                        <>
                            {/* Chat Header */}
                            <div className="p-4 border-b border-white/10 flex items-center gap-3">
                                <button
                                    onClick={() => setSelectedChat(null)}
                                    className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                                >
                                    <X size={20} />
                                </button>
                                <img
                                    src={selectedChat.user.avatar}
                                    alt={selectedChat.user.name}
                                    className="w-10 h-10 rounded-full"
                                />
                                <h3 className="font-semibold flex-1">{selectedChat.user.name}</h3>
                            </div>

                            {/* Messages */}
                            <div className="flex-1 p-4 overflow-y-auto scrollbar-hide space-y-4">
                                {chatMessages.map(msg => (
                                    <div
                                        key={msg.id}
                                        className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div className={`max-w-xs px-4 py-2 rounded-2xl ${msg.sender === 'me'
                                            ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                                            : 'bg-white/10'
                                            }`}>
                                            <p>{msg.text}</p>
                                            <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Message Input */}
                            <div className="p-4 border-t border-white/10">
                                <div className="flex items-center gap-2">
                                    <input
                                        type="text"
                                        value={messageInput}
                                        onChange={(e) => setMessageInput(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                                        placeholder="Type a message..."
                                        className="flex-1 bg-white/5 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                    <button
                                        onClick={sendMessage}
                                        className="w-12 h-12 cursor-pointer rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                                    >
                                        <Send size={20} />
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-gray-400">
                            <div className="text-center">
                                <Mail size={48} className="mx-auto mb-4 opacity-50" />
                                <p>Select a conversation to start messaging</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Messages;