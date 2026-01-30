'use client';
import React from 'react';

const Explore: React.FC = () => {
    return (
        <div className="animate-fade-in">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-display font-bold mb-6 gradient-text">
                    Trending Now
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <div
                            key={i}
                            className="glass-card rounded-2xl p-4 hover-lift cursor-pointer"
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500" />
                                <span className="font-semibold">Trending Topic #{i}</span>
                            </div>
                            <p className="text-gray-400 text-sm">1.2K posts</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Explore;