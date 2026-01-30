'use client';
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { WebSocketEvent } from '../types';

// Simulated WebSocket for demo purposes
class MockWebSocket {
    private listeners: Array<(data: WebSocketEvent) => void> = [];

    on(callback: (data: WebSocketEvent) => void): void {
        this.listeners.push(callback);
    }

    emit(data: WebSocketEvent): void {
        this.listeners.forEach(cb => cb(data));
    }

    off(callback: (data: WebSocketEvent) => void): void {
        this.listeners = this.listeners.filter(cb => cb !== callback);
    }
}

const socket = new MockWebSocket();

interface WebSocketContextType {
    socket: MockWebSocket;
    isConnected: boolean;
    emit: (data: WebSocketEvent) => void;
    on: (callback: (data: WebSocketEvent) => void) => void;
    off: (callback: (data: WebSocketEvent) => void) => void;
}

const WebSocketContext = createContext<WebSocketContextType | null>(null);

export const useWebSocket = (): WebSocketContextType => {
    const context = useContext(WebSocketContext);
    if (!context) {
        throw new Error('useWebSocket must be used within WebSocketProvider');
    }
    return context;
};

interface WebSocketProviderProps {
    children: ReactNode;
}

export const WebSocketProvider: React.FC<WebSocketProviderProps> = ({ children }) => {
    const [isConnected, setIsConnected] = useState<boolean>(true);

    useEffect(() => {
        // Simulate connection
        setIsConnected(true);

        return () => {
            setIsConnected(false);
        };
    }, []);

    const emit = (data: WebSocketEvent): void => {
        socket.emit(data);
    };

    const on = (callback: (data: WebSocketEvent) => void): void => {
        socket.on(callback);
    };

    const off = (callback: (data: WebSocketEvent) => void): void => {
        socket.off(callback);
    };

    return (
        <WebSocketContext.Provider value={{ socket, isConnected, emit, on, off }}>
            {children}
        </WebSocketContext.Provider>
    );
};