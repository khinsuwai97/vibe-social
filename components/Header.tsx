'use client';
import React from 'react';
import { Bell, Home, TrendingUp, Mail, User } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { ViewType } from '../types';

interface HeaderProps {
    activeView: ViewType;
    setActiveView: (view: ViewType) => void;
    showNotifications: boolean;
    setShowNotifications: (show: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({
    activeView,
    setActiveView,
    showNotifications,
    setShowNotifications
}) => {
    const { currentUser, notifications, messages } = useApp();

    const unreadNotifications = notifications.filter(n => !n.read).length;
    const unreadMessages = messages.reduce((sum, m) => sum + m.unread, 0);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                <h1 className="text-2xl font-display font-bold gradient-text">Vibe</h1>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <button
                        onClick={() => setActiveView('feed')}
                        className={`cursor-pointer flex items-center gap-2 transition-colors ${activeView === 'feed' ? 'text-purple-400' : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        <Home size={20} />
                        <span className="font-medium">Home</span>
                    </button>
                    <button
                        onClick={() => setActiveView('explore')}
                        className={`cursor-pointer flex items-center gap-2 transition-colors ${activeView === 'explore' ? 'text-purple-400' : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        <TrendingUp size={20} />
                        <span className="font-medium">Explore</span>
                    </button>
                    <button
                        onClick={() => setActiveView('messages')}
                        className={`cursor-pointer flex items-center gap-2 transition-colors relative ${activeView === 'messages' ? 'text-purple-400' : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        <Mail size={20} />
                        <span className="font-medium">Messages</span>
                        {unreadMessages > 0 && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 notification-badge rounded-full text-xs flex items-center justify-center font-semibold">
                                {unreadMessages}
                            </span>
                        )}
                    </button>
                </nav>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className="relative p-2 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                    >
                        <Bell size={20} />
                        {unreadNotifications > 0 && (
                            <span className="absolute top-0 right-0 w-5 h-5 notification-badge rounded-full text-xs flex items-center justify-center font-semibold cursor-pointer">
                                {unreadNotifications}
                            </span>
                        )}
                    </button>
                    <button
                        onClick={() => setActiveView('profile')}
                        className="w-10 h-10 rounded-full border-2 border-purple-500 overflow-hidden hover:border-purple-400 transition-colors cursor-pointer"
                    >
                        <img src={currentUser.avatar} alt="Profile" className="w-full h-full" />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;