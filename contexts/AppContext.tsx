'use client';
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Post, Notification, Message } from '../types';

interface AppContextType {
    currentUser: User;
    posts: Post[];
    setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
    addPost: (post: Post) => void;
    updatePost: (postId: number, updates: Partial<Post>) => void;
    notifications: Notification[];
    setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
    addNotification: (notification: Notification) => void;
    markNotificationAsRead: (notificationId: number) => void;
    messages: Message[];
    setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
    updateMessage: (messageId: number, updates: Partial<Message>) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const useApp = (): AppContextType => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within AppProvider');
    }
    return context;
};

interface AppProviderProps {
    children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
    const [currentUser] = useState<User>({
        id: 1,
        name: 'Alex Rivera',
        username: '@alexrivera',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
    });

    const [posts, setPosts] = useState<Post[]>([
        {
            id: 1,
            user: {
                id: 2,
                name: 'Sarah Chen',
                username: '@sarahchen',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
            },
            content: 'Just launched my new portfolio website! 🚀 Check it out and let me know what you think!',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
            likes: 234,
            comments: 45,
            shares: 12,
            liked: false,
            timestamp: '2h ago'
        },
        {
            id: 2,
            user: {
                id: 3,
                name: 'Marcus Johnson',
                username: '@marcusj',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus'
            },
            content: 'Beautiful sunset at the beach today 🌅',
            image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop',
            likes: 567,
            comments: 89,
            shares: 34,
            liked: true,
            timestamp: '5h ago'
        },
        {
            id: 3,
            user: {
                id: 4,
                name: 'Emma Wilson',
                username: '@emmaw',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma'
            },
            content: 'Coffee and code - the perfect combination ☕💻',
            image: null,
            likes: 892,
            comments: 123,
            shares: 56,
            liked: false,
            timestamp: '1d ago'
        }
    ]);

    const [notifications, setNotifications] = useState<Notification[]>([
        { id: 1, type: 'like', user: 'Sarah Chen', content: 'liked your post', time: '5m ago', read: false },
        { id: 2, type: 'comment', user: 'Marcus Johnson', content: 'commented on your post', time: '1h ago', read: false },
        { id: 3, type: 'follow', user: 'Emma Wilson', content: 'started following you', time: '2h ago', read: true }
    ]);

    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            user: {
                id: 2,
                name: 'Sarah Chen',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
                username: '@sarahchen'
            },
            lastMessage: 'Thanks for the feedback!',
            time: '10m ago',
            unread: 2
        },
        {
            id: 2,
            user: {
                id: 3,
                name: 'Marcus Johnson',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
                username: '@marcusj'
            },
            lastMessage: 'Let\'s catch up soon',
            time: '1h ago',
            unread: 0
        },
        {
            id: 3,
            user: {
                id: 4,
                name: 'Emma Wilson',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
                username: '@emmaw'
            },
            lastMessage: 'See you tomorrow!',
            time: '3h ago',
            unread: 1
        }
    ]);

    const addPost = (post: Post): void => {
        setPosts([post, ...posts]);
    };

    const updatePost = (postId: number, updates: Partial<Post>): void => {
        setPosts(posts.map(post => post.id === postId ? { ...post, ...updates } : post));
    };

    const addNotification = (notification: Notification): void => {
        setNotifications([notification, ...notifications]);
    };

    const markNotificationAsRead = (notificationId: number): void => {
        setNotifications(notifications.map(n => n.id === notificationId ? { ...n, read: true } : n));
    };

    const updateMessage = (messageId: number, updates: Partial<Message>): void => {
        setMessages(messages.map(m => m.id === messageId ? { ...m, ...updates } : m));
    };

    return (
        <AppContext.Provider value={{
            currentUser,
            posts,
            setPosts,
            addPost,
            updatePost,
            notifications,
            setNotifications,
            addNotification,
            markNotificationAsRead,
            messages,
            setMessages,
            updateMessage
        }}>
            {children}
        </AppContext.Provider>
    );
};