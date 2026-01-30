'use client';
import React, { useState, useRef, ChangeEvent } from 'react';
import { X, Image as ImageIcon } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface NewPostModalProps {
    show: boolean;
    onClose: () => void;
}

const NewPostModal: React.FC<NewPostModalProps> = ({ show, onClose }) => {
    const { currentUser, addPost } = useApp();
    const [content, setContent] = useState<string>('');
    const [image, setImage] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    if (!show) return null;

    const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCreatePost = () => {
        if (content.trim() || image) {
            const newPost = {
                id: Date.now(),
                user: currentUser,
                content,
                image,
                likes: 0,
                comments: 0,
                shares: 0,
                liked: false,
                timestamp: 'Just now'
            };
            addPost(newPost);
            setContent('');
            setImage(null);
            onClose();
        }
    };

    const handleClose = () => {
        setContent('');
        setImage(null);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end md:items-center justify-center p-4">
            <div className="w-full max-w-2xl glass-card rounded-t-3xl md:rounded-3xl overflow-hidden animate-slide-up">
                {/* Modal Header */}
                <div className="p-4 border-b border-white/10 flex items-center justify-between">
                    <h3 className="text-xl font-display font-bold">Create Post</h3>
                    <button
                        onClick={handleClose}
                        className="cursor-pointer p-2 hover:bg-white/10 rounded-full transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Modal Content */}
                <div className="p-6">
                    <div className="flex gap-3 mb-4">
                        <img
                            src={currentUser.avatar}
                            alt="You"
                            className="w-12 h-12 rounded-full"
                        />
                        <div className="flex-1">
                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                placeholder="What's on your mind?"
                                className="w-full bg-transparent resize-none focus:outline-none text-lg min-h-32"
                            />
                        </div>
                    </div>

                    {image && (
                        <div className="relative mb-4 rounded-xl overflow-hidden">
                            <img
                                src={image}
                                alt="Preview"
                                className="w-full max-h-96 object-cover"
                            />
                            <button
                                onClick={() => setImage(null)}
                                className="cursor-pointer absolute top-2 right-2 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                        />
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded-full hover:bg-white/5 transition-colors text-purple-400"
                        >
                            <ImageIcon size={20} />
                            <span>Add Photo</span>
                        </button>

                        <button
                            onClick={handleCreatePost}
                            disabled={!content.trim() && !image}
                            className="cursor-pointer px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Post
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewPostModal;