'use client';
import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { Post } from '../types';

interface CommentModalProps {
    post: Post | null;
    onClose: () => void;
}

const CommentModal: React.FC<CommentModalProps> = ({ post, onClose }) => {
    const { currentUser, updatePost } = useApp();
    const [commentText, setCommentText] = useState<string>('');

    if (!post) return null;

    const handleSubmitComment = () => {
        if (commentText.trim()) {
            updatePost(post.id, { comments: post.comments + 1 });
            setCommentText('');
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end md:items-center justify-center p-4">
            <div className="w-full max-w-2xl glass-card rounded-t-3xl md:rounded-3xl overflow-hidden animate-slide-up max-h-[80vh] flex flex-col">
                {/* Modal Header */}
                <div className="p-4 border-b border-white/10 flex items-center justify-between flex-shrink-0">
                    <h3 className="text-xl font-display font-bold">Comments</h3>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Post Preview */}
                <div className="p-6 border-b border-white/10 flex-shrink-0">
                    <div className="flex items-start gap-3">
                        <img
                            src={post.user.avatar}
                            alt={post.user.name}
                            className="w-10 h-10 rounded-full"
                        />
                        <div className="flex-1">
                            <h4 className="font-semibold">{post.user.name}</h4>
                            <p className="text-gray-300 mt-1">{post.content}</p>
                        </div>
                    </div>
                </div>

                {/* Comments List */}
                <div className="flex-1 overflow-y-auto scrollbar-hide p-6 space-y-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="flex gap-3">
                            <img
                                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=User${i}`}
                                alt="User"
                                className="w-10 h-10 rounded-full"
                            />
                            <div className="flex-1">
                                <div className="bg-white/5 rounded-2xl p-3">
                                    <h4 className="font-semibold text-sm">User {i}</h4>
                                    <p className="text-gray-300 text-sm mt-1">
                                        This is a sample comment on your post!
                                    </p>
                                </div>
                                <div className="flex gap-4 mt-2 text-xs text-gray-400">
                                    <button className="hover:text-pink-400 transition-colors">Like</button>
                                    <button className="hover:text-blue-400 transition-colors">Reply</button>
                                    <span>{i}h ago</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Comment Input */}
                <div className="p-4 border-t border-white/10 flex-shrink-0">
                    <div className="flex items-center gap-2">
                        <img
                            src={currentUser.avatar}
                            alt="You"
                            className="w-10 h-10 rounded-full"
                        />
                        <input
                            type="text"
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSubmitComment()}
                            placeholder="Write a comment..."
                            className="flex-1 bg-white/5 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                        <button
                            onClick={handleSubmitComment}
                            className="w-12 h-12 cursor-pointer rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                        >
                            <Send size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CommentModal;