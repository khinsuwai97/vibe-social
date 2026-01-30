'use client';
import React from 'react';
import { useApp } from '../contexts/AppContext';

const Profile: React.FC = () => {
    const { currentUser, posts } = useApp();

    return (
        <div className="animate-fade-in max-w-2xl mx-auto">
            <div className="glass-card rounded-2xl overflow-hidden">
                {/* Cover Photo */}
                <div className="h-48 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500" />

                {/* Profile Info */}
                <div className="p-6 -mt-16">
                    <img
                        src={currentUser.avatar}
                        alt={currentUser.name}
                        className="w-32 h-32 rounded-full border-4 border-slate-950 mb-4"
                    />
                    <h2 className="text-2xl font-display font-bold">{currentUser.name}</h2>
                    <p className="text-gray-400 mb-4">{currentUser.username}</p>
                    <p className="text-gray-300 mb-6">
                        Passionate developer 💻 | Coffee enthusiast ☕ | Building cool stuff on the internet 🚀
                    </p>

                    <div className="flex gap-6 mb-6 flex-wrap">
                        <div>
                            <span className="font-bold text-lg lg:text-2xl">1.2K</span>
                            <span className="text-gray-400 text-sm ml-1">Following</span>
                        </div>
                        <div>
                            <span className="font-bold text-lg lg:text-2xl">3.4K</span>
                            <span className="text-gray-400 text-sm ml-1">Followers</span>
                        </div>
                        <div>
                            <span className="font-bold text-lg lg:text-2xl">567</span>
                            <span className="text-gray-400 text-sm ml-1">Posts</span>
                        </div>
                    </div>

                    <button className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all">
                        Edit Profile
                    </button>
                </div>
            </div>

            {/* User Posts */}
            <div className="mt-6 space-y-4">
                <h3 className="text-xl font-display font-bold">Your Posts</h3>
                {posts.slice(0, 2).map(post => (
                    <div key={post.id} className="glass-card rounded-2xl p-4">
                        <p className="mb-2">{post.content}</p>
                        {post.image && (
                            <img
                                src={post.image}
                                alt="Post"
                                className="w-full rounded-xl"
                            />
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Profile;