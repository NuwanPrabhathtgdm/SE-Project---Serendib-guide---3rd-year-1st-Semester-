import React, { useState } from "react";
import { Trash2, Send } from "lucide-react";

export default function CommentsModal({
  comments = [],
  onClose,
  onAddComment,
  onDeleteComment,
  currentUserId
}) {
  const [commentText, setCommentText] = useState("");

  const handleSubmit = () => {
    if (commentText.trim()) {
      onAddComment(commentText);
      setCommentText("");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl relative max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">Comments</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition text-2xl font-light w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
          >
            ×
          </button>
        </div>

        {/* Comments List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {comments.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-400 text-sm">No comments yet. Be the first to comment!</p>
            </div>
          ) : (
            comments.map((c) => (
              <div key={c._id} className="flex gap-3 group">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
                    {(c.user || "U").charAt(0).toUpperCase()}
                  </div>
                </div>

                {/* Comment Content */}
                <div className="flex-1 min-w-0">
                  <div className="bg-gray-50 rounded-2xl px-4 py-2.5">
                    <p className="font-semibold text-gray-900 text-sm mb-1">{c.user || "Anonymous"}</p>
                    <p className="text-gray-700 text-sm break-words">{c.text}</p>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 ml-4">
                    {c.date ? new Date(c.date).toLocaleString() : 'Just now'}
                  </p>
                </div>

                {/* Delete Button - only show for comment owner */}
                {currentUserId && c.userId === currentUserId && (
                  <button
                    onClick={() => onDeleteComment(c._id)}
                    className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-red-500 p-2"
                    title="Delete comment"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            ))
          )}
        </div>

        {/* Add Comment Form */}
        <div className="p-6 border-t bg-gray-50">
          <div className="flex gap-3">
            <input
              type="text"
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSubmit()}
              placeholder="Write a comment..."
              className="flex-1 bg-white border border-gray-300 rounded-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
            <button
              onClick={handleSubmit}
              disabled={!commentText.trim()}
              className="bg-blue-500 text-white p-2.5 rounded-full hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
