'use client';
import React from 'react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal } from 'lucide-react';
import { Post } from '../types';

interface PostCardProps {
    post: Post;
    onLike: (postId: number) => void;
    onComment: (postId: number) => void;
    onShare: (postId: number) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onLike, onComment, onShare }) => {
    return (
        <div className="glass-card rounded-2xl overflow-hidden hover-lift">
            {/* Post Header */}
            <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img
                        src={post.user.avatar}
                        alt={post.user.name}
                        className="w-12 h-12 rounded-full border-2 border-purple-500/30"
                    />
                    <div>
                        <h3 className="font-semibold">{post.user.name}</h3>
                        <p className="text-sm text-gray-400">
                            {post.user.username} · {post.timestamp}
                        </p>
                    </div>
                </div>
                <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                    <MoreHorizontal size={20} />
                </button>
            </div>

            {/* Post Content */}
            <div className="px-4 pb-3">
                <p className="text-gray-100 leading-relaxed">{post.content}</p>
            </div>

            {/* Post Image */}
            {post.image && (
                <img
                    src={post.image}
                    alt="Post"
                    className="w-full max-h-96 object-cover"
                />
            )}

            {/* Post Actions */}
            <div className="p-4 flex items-center justify-between border-t border-white/10">
                <button
                    onClick={() => onLike(post.id)}
                    className={`cursor-pointer flex items-center gap-2 px-4 py-2 rounded-full transition-all hover:bg-pink-500/10 ${post.liked ? 'text-pink-500' : 'text-gray-400'
                        }`}
                >
                    <Heart size={20} fill={post.liked ? 'currentColor' : 'none'} />
                    <span className="font-semibold">{post.likes}</span>
                </button>
                <button
                    onClick={() => onComment(post.id)}
                    className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded-full text-gray-400 hover:bg-blue-500/10 hover:text-blue-400 transition-all"
                >
                    <MessageCircle size={20} />
                    <span className="font-semibold">{post.comments}</span>
                </button>
                <button
                    onClick={() => onShare(post.id)}
                    className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded-full text-gray-400 hover:bg-green-500/10 hover:text-green-400 transition-all"
                >
                    <Share2 size={20} />
                    <span className="font-semibold">{post.shares}</span>
                </button>
                <button className="cursor-pointer p-2 rounded-full text-gray-400 hover:bg-purple-500/10 hover:text-purple-400 transition-all">
                    <Bookmark size={20} />
                </button>
            </div>
        </div>
    );
};

export default PostCard;