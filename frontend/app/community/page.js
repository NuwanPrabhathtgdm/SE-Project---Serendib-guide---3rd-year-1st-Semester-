"use client";

import { useState, useEffect } from "react";
import { fetchFromAPI } from "@/lib/api";
import Link from "next/link";
import { Heart, MessageCircle, Share2, MapPin, Camera } from "lucide-react";
import withAuth from "@/components/withAuth";
import CommentsModal from "@/components/CommentsModal";

function CommunityPage() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCommentsModal, setShowCommentsModal] = useState(false);
    const [activePost, setActivePost] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {
        async function loadData() {
            try {
                const [postsData, userData] = await Promise.all([
                    fetchFromAPI('posts'),
                    fetchFromAPI('users/me')
                ]);
                if (postsData) setPosts(postsData);
                if (userData) setCurrentUser(userData);
            } catch (error) {
                console.error("Failed to load data:", error);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    const handleLike = async (id) => {
        const res = await fetchFromAPI(`posts/${id}/like`, { method: 'PUT' });
        // Backend returns the new like count (number)
        if (typeof res === 'number') {
            setPosts(posts.map(p => (p.id === id || p._id === id) ? { ...p, likes: res } : p));
        }
    };

    const openCommentsModal = (post) => {
        setActivePost(post);
        setShowCommentsModal(true);
    };

    const handleAddComment = async (text) => {
        if (!activePost) return;

        const res = await fetchFromAPI(`posts/${activePost._id || activePost.id}/comment`, {
            method: 'POST',
            body: JSON.stringify({ text })
        });

        // Backend returns the updated comments array
        if (res && Array.isArray(res)) {
            setPosts(posts.map(p =>
                (p.id === activePost.id || p._id === activePost._id)
                    ? { ...p, comments: res }
                    : p
            ));
            setActivePost({ ...activePost, comments: res });
        }
    };

    const handleDeleteComment = async (commentId) => {
        if (!activePost) return;

        try {
            const res = await fetchFromAPI(
                `posts/${activePost._id || activePost.id}/comment/${commentId}`,
                { method: 'DELETE' }
            );

            // Backend returns the updated comments array
            if (res && Array.isArray(res)) {
                setPosts(posts.map(p =>
                    (p.id === activePost.id || p._id === activePost._id)
                        ? { ...p, comments: res }
                        : p
                ));
                setActivePost({ ...activePost, comments: res });
            }
        } catch (error) {
            console.error("Failed to delete comment:", error);
            alert("Failed to delete comment. Please try again.");
        }
    };

    const getImageUrl = (path) => {
        if (!path) return "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500";
        if (path.startsWith("http")) return path;
        if (path.startsWith("/")) return `http://localhost:5001${path}`;
        return `http://localhost:5001/${path}`;
    };

    if (loading) return <div className="text-center py-20 text-gray-500">Loading travel moments...</div>;

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">
            <div className="max-w-2xl mx-auto space-y-6">

                {/* Header Section */}
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">Travel Feed</h1>
                    <Link href="/dashboard/tourist">
                        <button className="bg-emerald-600 text-white px-4 py-2 rounded-full font-medium hover:bg-emerald-700 transition flex items-center gap-2">
                            <Camera size={18} /> Share Moment
                        </button>
                    </Link>
                </div>

                {/* Posts Feed */}
                {posts.map((post) => (
                    <div key={post.id || post._id} className="bg-white rounded-xl shadow-sm border overflow-hidden">
                        {/* User Header */}
                        <div className="p-4 flex items-center gap-3">
                            <img
                                src={post.userAvatar || `https://ui-avatars.com/api/?name=${post.username || 'User'}&background=random`}
                                className="w-10 h-10 rounded-full bg-gray-200 object-cover"
                                alt="User"
                            />
                            <div>
                                <h3 className="font-semibold text-gray-900">{post.username || "Traveler"}</h3>
                                {post.location && (
                                    <p className="text-xs text-gray-500 flex items-center gap-1">
                                        <MapPin size={12} /> {post.location}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Post Image */}
                        <div className="bg-gray-100">
                            <img
                                src={getImageUrl(post.image)}
                                alt={post.caption}
                                className="w-full h-auto object-cover max-h-[500px]"
                                onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1596727147705-51a2fa80b5b3?w=500&auto=format&fit=crop&q=60"; }}
                            />
                        </div>

                        {/* Interactions & Content */}
                        <div className="p-4">
                            <div className="flex items-center gap-6 mb-3">
                                <button
                                    onClick={() => handleLike(post.id || post._id)}
                                    className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition group"
                                >
                                    <Heart size={24} className="group-hover:fill-current" />
                                    <span className="text-sm font-medium">{post.likes || 0}</span>
                                </button>
                                <button
                                    onClick={() => openCommentsModal(post)}
                                    className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition group"
                                >
                                    <MessageCircle size={24} />
                                    <span className="text-sm font-medium">
                                        {post.comments ? (Array.isArray(post.comments) ? post.comments.length : post.comments) : 0}
                                    </span>
                                </button>
                                <button className="flex items-center gap-2 text-gray-600 hover:text-green-500 transition ml-auto">
                                    <Share2 size={24} />
                                </button>
                            </div>

                            <p className="text-gray-800">
                                <span className="font-semibold mr-2">{post.username || "Traveler"}</span>
                                {post.caption}
                            </p>

                            {post.comments && post.comments.length > 0 && (
                                <button
                                    onClick={() => openCommentsModal(post)}
                                    className="text-gray-400 text-sm mt-2 hover:text-gray-600"
                                >
                                    View all {Array.isArray(post.comments) ? post.comments.length : post.comments} comments
                                </button>
                            )}
                        </div>
                    </div>
                ))}

                {posts.length === 0 && (
                    <div className="text-center py-10 text-gray-500">
                        No posts yet. Be the first to share!
                    </div>
                )}
            </div>

            {/* Comments Modal */}
            {showCommentsModal && activePost && (
                <CommentsModal
                    comments={activePost.comments || []}
                    onClose={() => setShowCommentsModal(false)}
                    onAddComment={handleAddComment}
                    onDeleteComment={handleDeleteComment}
                    currentUserId={currentUser?._id}
                />
            )}
        </div>
    );
}

export default withAuth(CommunityPage);
