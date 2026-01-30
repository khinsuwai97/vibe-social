'use client';
import React from 'react';
import { Image as ImageIcon } from 'lucide-react';
import PostCard from './PostCard';
import { useApp } from '../contexts/AppContext';
import { useWebSocket } from '@/contexts/Websocketcontext'

import { Post } from '../types';

interface FeedProps {
    onCreatePost: () => void;
    onCommentClick: (post: Post) => void;
}

const Feed: React.FC<FeedProps> = ({ onCreatePost, onCommentClick }) => {
    const { currentUser, posts, updatePost } = useApp();
    const { emit } = useWebSocket();

    const handleLike = (postId: number) => {
        const post = posts.find(p => p.id === postId);
        if (post) {
            const newLiked = !post.liked;
            const newLikes = post.likes + (newLiked ? 1 : -1);
            updatePost(postId, { liked: newLiked, likes: newLikes });
            emit({ type: 'like', postId, liked: newLiked });
        }
    };

    const handleComment = (postId: number) => {
        const post = posts.find(p => p.id === postId);
        if (post) {
            onCommentClick(post);
        }
    };

    const handleShare = (postId: number) => {
        const post = posts.find(p => p.id === postId);
        if (post) {
            updatePost(postId, { shares: post.shares + 1 });
            alert('Post shared to your feed!');
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
            {/* Create Post Button - Desktop */}
            <button
                onClick={onCreatePost}
                className=" hidden md:flex w-full glass-card rounded-2xl p-4 items-center gap-4 hover:bg-white/5 transition-all hover-lift cursor-pointer"
            >
                <img
                    src={currentUser.avatar}
                    alt="You"
                    className="w-12 h-12 rounded-full"
                />
                <div className="flex-1 text-left text-gray-400">
                    What's on your mind, {currentUser.name.split(' ')[0]}?
                </div>
                <ImageIcon className="text-purple-400" size={24} />
            </button>

            {/* Posts */}
            {posts.map((post, index) => (
                <div key={post.id} style={{ animationDelay: `${index * 0.1}s` }}>
                    <PostCard
                        post={post}
                        onLike={handleLike}
                        onComment={handleComment}
                        onShare={handleShare}
                    />
                </div>
            ))}
        </div>
    );
};

export default Feed;