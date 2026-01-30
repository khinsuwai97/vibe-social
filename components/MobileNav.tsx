'use client';
import React from 'react';
import { Home, Search, Send, Mail, User } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { ViewType } from '../types';

interface MobileNavProps {
    activeView: ViewType;
    setActiveView: (view: ViewType) => void;
    setShowNewPost: (show: boolean) => void;
}

const MobileNav: React.FC<MobileNavProps> = ({ activeView, setActiveView, setShowNewPost }) => {
    const { messages } = useApp();
    const unreadMessages = messages.reduce((sum, m) => sum + m.unread, 0);

    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-card border-t border-white/10">
            <div className="flex items-center justify-around px-4 py-3">
                <button
                    onClick={() => setActiveView('feed')}
                    className={`p-2cursor-pointer  ${activeView === 'feed' ? 'text-purple-400' : 'text-gray-400'}`}
                >
                    <Home size={24} />
                </button>
                <button
                    onClick={() => setActiveView('explore')}
                    className={`p-2cursor-pointer  ${activeView === 'explore' ? 'text-purple-400' : 'text-gray-400'}`}
                >
                    <Search size={24} />
                </button>
                <button
                    onClick={() => setShowNewPost(true)}
                    className="cursor-pointer w-14 h-14 -mt-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/50"
                >
                    <Send size={24} />
                </button>
                <button
                    onClick={() => setActiveView('messages')}
                    className={`cursor-pointer p-2 relative ${activeView === 'messages' ? 'text-purple-400' : 'text-gray-400'}`}
                >
                    <Mail size={24} />
                    {unreadMessages > 0 && (
                        <span className="absolute top-0 right-0 w-5 h-5 notification-badge rounded-full text-xs flex items-center justify-center font-semibold">
                            {unreadMessages}
                        </span>
                    )}
                </button>
                <button
                    onClick={() => setActiveView('profile')}
                    className={`cursor-pointer p-2 ${activeView === 'profile' ? 'text-purple-400' : 'text-gray-400'}`}
                >
                    <User size={24} />
                </button>
            </div>
        </nav>
    );
};

export default MobileNav;