'use client';
import React, { useState, useEffect } from 'react';
import { AppProvider } from '@/contexts/AppContext';
import { WebSocketProvider, useWebSocket } from '@/contexts/Websocketcontext';
import Header from './Header';
import MobileNav from './MobileNav';
import NotificationsPanel from './NotificationsPanel';
import Feed from './Feed';
import Explore from './Explore';
import Messages from './Messages';
import Profile from './Profile';
import NewPostModal from './NewPostModal';
import CommentModal from './CommentModal';
import { ViewType, Post, WebSocketEvent } from '../types';

function AppContent() {
    const [activeView, setActiveView] = useState<ViewType>('feed');
    const [showNewPost, setShowNewPost] = useState<boolean>(false);
    const [showNotifications, setShowNotifications] = useState<boolean>(false);
    const [selectedPost, setSelectedPost] = useState<Post | null>(null);
    const { on } = useWebSocket();

    useEffect(() => {
        // Listen for WebSocket events
        const handleSocketEvent = (data: WebSocketEvent) => {
            console.log('Socket event:', data);
        };

        on(handleSocketEvent);
    }, [on]);

    const handleCommentClick = (post: Post) => {
        setSelectedPost(post);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 text-white font-sans bg">
            <Header
                activeView={activeView}
                setActiveView={setActiveView}
                showNotifications={showNotifications}
                setShowNotifications={setShowNotifications}
            />

            <MobileNav
                activeView={activeView}
                setActiveView={setActiveView}
                setShowNewPost={setShowNewPost}
            />

            <NotificationsPanel show={showNotifications} />

            <main className="pt-20 pb-24 md:pb-8 max-w-7xl mx-auto px-4">
                {activeView === 'feed' && (
                    <Feed
                        onCreatePost={() => setShowNewPost(true)}
                        onCommentClick={handleCommentClick}
                    />
                )}

                {activeView === 'explore' && <Explore />}

                {activeView === 'messages' && <Messages />}

                {activeView === 'profile' && <Profile />}
            </main>

            <NewPostModal
                show={showNewPost}
                onClose={() => setShowNewPost(false)}
            />

            <CommentModal
                post={selectedPost}
                onClose={() => setSelectedPost(null)}
            />
        </div>
    );
}

export default function App() {
    return (
        <WebSocketProvider>
            <AppProvider>
                <AppContent />
            </AppProvider>
        </WebSocketProvider>
    );
}