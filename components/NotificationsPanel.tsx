'use client';
import React from 'react';
import { useApp } from '../contexts/AppContext';

interface NotificationsPanelProps {
    show: boolean;
}

const NotificationsPanel: React.FC<NotificationsPanelProps> = ({ show }) => {
    const { notifications } = useApp();

    if (!show) return null;

    return (
        <div className="fixed top-16 right-4 w-80 max-w-[calc(100vw-2rem)] glass-card rounded-2xl shadow-2xl z-50 animate-fade-in max-h-96 overflow-y-auto scrollbar-hide">
            <div className="p-4 border-b border-white/10">
                <h3 className="font-display font-bold text-lg">Notifications</h3>
            </div>
            <div className="divide-y divide-white/10">
                {notifications.map(notif => (
                    <div
                        key={notif.id}
                        className={`p-4 hover:bg-white/5 transition-colors ${!notif.read ? 'bg-purple-500/10' : ''}`}
                    >
                        <div className="flex items-start gap-3">
                            <div className={`w-2 h-2 rounded-full mt-2 ${!notif.read ? 'bg-purple-400' : 'bg-gray-600'}`} />
                            <div className="flex-1">
                                <p className="text-sm">
                                    <span className="font-semibold">{notif.user}</span> {notif.content}
                                </p>
                                <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NotificationsPanel;