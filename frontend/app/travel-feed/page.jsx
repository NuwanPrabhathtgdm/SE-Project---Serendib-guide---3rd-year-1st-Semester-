"use client";

import { useState, useEffect } from "react";
import { fetchFromAPI } from "@/lib/api";
import withAuth from "@/components/withAuth";
import ImageUploader from "@/components/ImageUploader";
import CommentIcon from "@/components/CommentIcon";
import CommentsModal from "@/components/CommentsModal";

function TravelFeed() {
    const [posts, setPosts] = useState([]);
    const [newPost, setNewPost] = useState({ caption: "", image: "" });
    const [showComments, setShowComments] = useState(false);
    const [activeComments, setActiveComments] = useState([]);
    const [activePostId, setActivePostId] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {
        async function loadData() {
            try {
                const [postsData, userData] = await Promise.all([
                    fetchFromAPI("posts"),
                    fetchFromAPI("users/me")
                ]);

                if (postsData) {
                    // Map _id to id for frontend consistency
                    setPosts(postsData.map(post => ({
                        ...post,
                        id: post._id || post.id,
                        comments: Array.isArray(post.comments) ? post.comments : [],
                    })));
                } else {
                    alert("Failed to load posts. Please try again later.");
                }

                if (userData) setCurrentUser(userData);
            } catch (error) {
                console.error("Error loading data:", error);
                alert("An unexpected error occurred while loading data.");
            }
        }
        loadData();
    }, []);

    const handlePost = async () => {
        try {
            const formData = new FormData();
            formData.append('caption', newPost.caption);
            if (newPost.image) formData.append('image', newPost.image);

            const token = localStorage.getItem('token');
            // Use hardcoded URL to ensure port 5001 if env var is missing
            const res = await fetch('http://localhost:5001/api/posts', {
                method: 'POST',
                headers: {
                    ...(token ? { Authorization: `Bearer ${token}` } : {})
                },
                body: formData
            });

            const response = await res.json();

            if (res.ok) {
                setPosts([{ ...response, id: response._id || response.id, comments: response.comments || [] }, ...posts]);
                setNewPost({ caption: "", image: null });
                setShowGallery(false);
            } else {
                alert(response.message || "Failed to create a new post. Please try again.");
            }
        } catch (error) {
            console.error("Error creating post:", error);
            alert("An unexpected error occurred while creating the post.");
        }
    };

    const handleLike = async (id) => {
        try {
            const response = await fetchFromAPI(`posts/${id}/like`, { method: "PUT" });
            if (response) {
                setPosts(posts.map((post) => (post.id === id ? { ...post, likes: response !== undefined ? response : post.likes + 1 } : post)));
            } else {
                alert("Failed to like the post. Please try again.");
            }
        } catch (error) {
            console.error("Error liking post:", error);
        }
    };

    // Helper to get full image URL
    const getImageUrl = (path) => {
        if (!path) return "/images/placeholder.jpg";
        if (path.startsWith("http")) return path;
        // If path is absolute like /uploads/..., prepend backend URL
        if (path.startsWith("/")) return `http://localhost:5001${path}`;
        return `http://localhost:5001/${path}`;
    };

    const handleDeleteComment = async (commentId) => {
        if (!activePostId) return;

        try {
            const updatedComments = await fetchFromAPI(
                `posts/${activePostId}/comment/${commentId}`,
                { method: "DELETE" }
            );

            if (updatedComments && Array.isArray(updatedComments)) {
                setPosts(posts.map(post =>
                    post.id === activePostId ? { ...post, comments: updatedComments } : post
                ));
                setActiveComments(updatedComments);
            }
        } catch (error) {
            console.error("Error deleting comment:", error);
            alert("Failed to delete comment. Please try again.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-6">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Travel Feed</h1>

                <div className="mb-6 bg-white p-6 rounded-xl shadow-sm border">
                    <h2 className="text-xl font-bold mb-4 text-gray-900">Share Your Travel Moment</h2>

                    <input
                        type="text"
                        placeholder="What's on your mind? Share your experience..."
                        value={newPost.caption}
                        onChange={(e) => setNewPost({ ...newPost, caption: e.target.value })}
                        className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />

                    <ImageUploader
                        onSelect={(file) => setNewPost({ ...newPost, image: file })}
                        currentImage={newPost.image}
                    />

                    <div className="flex justify-end mt-4">
                        <button
                            onClick={handlePost}
                            disabled={!newPost.caption && !newPost.image}
                            className={`bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition shadow-sm ${(!newPost.caption && !newPost.image) ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            Post
                        </button>
                    </div>
                </div>

                <div className="space-y-6">
                    {posts.length === 0 ? (
                        <p className="text-center text-gray-500 py-10">No posts yet. Be the first to share!</p>
                    ) : (
                        posts.map((post) => (
                            <div key={post.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                                <div className="p-4 flex items-center gap-3 border-b border-gray-50">
                                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                                        {post.username ? post.username.charAt(0).toUpperCase() : "U"}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900">{post.username || "Traveler"}</h3>
                                        <p className="text-xs text-gray-500">{post.location || "Sri Lanka"}</p>
                                    </div>
                                </div>

                                {post.image && (
                                    <img
                                        src={getImageUrl(post.image)}
                                        alt={post.caption}
                                        className="w-full h-auto max-h-[500px] object-cover"
                                        onError={(e) => { e.target.src = "https://via.placeholder.com/500x300?text=Image+Not+Found"; }}
                                    />
                                )}

                                <div className="p-4">
                                    <p className="text-gray-800 mb-4">{post.caption}</p>

                                    <div className="flex items-center justify-between pt-2 border-t border-gray-50">
                                        <button
                                            onClick={() => handleLike(post.id)}
                                            className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition"
                                        >
                                            <span className={post.likes > 0 ? "text-red-500 font-bold" : ""}>♥</span>
                                            {post.likes} Likes
                                        </button>

                                        <button
                                            onClick={() => {
                                                setActiveComments(post.comments || []);
                                                setActivePostId(post.id);
                                                setShowComments(true);
                                            }}
                                            className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition"
                                        >
                                            <CommentIcon />
                                            {post.comments ? post.comments.length : 0} Comments
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {showComments && (
                    <CommentsModal
                        comments={activeComments}
                        onClose={() => setShowComments(false)}
                        onAddComment={async (text) => {
                            if (!activePostId) return;
                            try {
                                const res = await fetchFromAPI(`posts/${activePostId}/comment`, {
                                    method: "POST",
                                    body: JSON.stringify({ text }) // Backend should handle user from token
                                });
                                // API returns the updated comments array directly
                                if (Array.isArray(res)) {
                                    // Update local state immediately
                                    const updatedPosts = posts.map(post =>
                                        post.id === activePostId ? { ...post, comments: res } : post
                                    );
                                    setPosts(updatedPosts);
                                    setActiveComments(res);
                                }
                            } catch (error) {
                                console.error("Failed to add comment:", error);
                                alert("Failed to add comment.");
                            }
                        }}
                        onDeleteComment={handleDeleteComment}
                        currentUserId={currentUser?._id}
                    />
                )}
            </div>
        </div>
    );
}

export default withAuth(TravelFeed);