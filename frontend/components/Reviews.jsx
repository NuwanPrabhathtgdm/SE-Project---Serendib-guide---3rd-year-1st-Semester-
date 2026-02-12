"use client";

import { useState, useEffect } from "react";
import { fetchFromAPI } from "@/lib/api";
import { Star, User, Send } from "lucide-react";
import { useUser } from "@/context/UserContext";

export default function Reviews({ itemId, itemModel }) {
  const { user } = useUser();
  const [reviews, setReviews] = useState([]);
  const [newRating, setNewRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadReviews = async () => {
    try {
      const data = await fetchFromAPI(`reviews/${itemModel}/${itemId}`);
      setReviews(data || []);
    } catch (err) {
      console.error("Failed to load reviews:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (itemId) loadReviews();
  }, [itemId]);

  const submitReview = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please login to leave a review.");
    if (!comment.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch('http://localhost:5001/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          itemId,
          itemModel,
          rating: newRating,
          comment
        })
      });
      const data = await res.json();
      if (res.ok) {
        setComment("");
        setNewRating(5);
        loadReviews(); // Reload
      } else {
        alert(data.message || "Failed to post review");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="py-4 text-center">Loading reviews...</div>;

  return (
    <div className="bg-white rounded-xl shadow-sm border p-6 mt-8">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
        <Star className="text-yellow-500 fill-yellow-500" />
        Reviews ({reviews.length})
      </h3>

      {/* List */}
      <div className="space-y-6 mb-8 max-h-96 overflow-y-auto pr-2">
        {reviews.length === 0 ? (
          <p className="text-gray-500 italic text-center py-4">No reviews yet. Be the first!</p>
        ) : (
          reviews.map((r) => (
            <div key={r._id} className="border-b pb-4 last:border-0 last:pb-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                    <User size={16} className="text-gray-400" />
                  </div>
                  <span className="font-bold text-sm text-gray-900">{r.username || "User"}</span>
                </div>
                <div className="flex text-yellow-500 text-xs">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill={i < r.rating ? "currentColor" : "none"} className={i < r.rating ? "" : "text-gray-300"} />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 text-sm pl-10">{r.comment}</p>
              <span className="text-[10px] text-gray-400 pl-10 mt-1 block">{new Date(r.createdAt).toLocaleDateString()}</span>
            </div>
          ))
        )}
      </div>

      {/* Input */}
      {user ? (
        <form onSubmit={submitReview} className="bg-gray-50 p-4 rounded-xl">
          <h4 className="font-bold text-sm mb-3">Leave a Review</h4>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm text-gray-600">Rating:</span>
            <div className="flex gap-1" onMouseLeave={() => { }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setNewRating(star)}
                  className={`focus:outline-none transition ${star <= newRating ? "text-yellow-500 transform scale-110" : "text-gray-300 hover:text-yellow-400"}`}
                >
                  <Star size={20} fill={star <= newRating ? "currentColor" : "none"} />
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience..."
              className="flex-1 border rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-yellow-400 outline-none"
              required
            />
            <button
              type="submit"
              disabled={submitting}
              className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
            >
              {submitting ? <div className="animate-spin h-4 w-4 border-2 border-white rounded-full border-t-transparent" /> : <Send size={16} />}
            </button>
          </div>
        </form>
      ) : (
        <div className="text-center py-4 bg-gray-50 rounded-xl">
          <p className="text-sm text-gray-500">Please <a href="/login" className="text-blue-600 font-bold hover:underline">login</a> to leave a review.</p>
        </div>
      )}
    </div>
  );
}