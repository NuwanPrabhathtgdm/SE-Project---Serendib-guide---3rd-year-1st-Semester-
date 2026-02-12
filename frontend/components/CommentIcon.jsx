import React from "react";

export default function CommentIcon({ onClick }) {
  return (
    <button onClick={onClick} className="ml-2 text-gray-500 hover:text-blue-500" title="Show Comments">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4-4.03 7-9 7a9.77 9.77 0 01-4-.8l-4 1 1-4A7.97 7.97 0 013 12c0-4 4.03-7 9-7s9 3 9 7z" />
      </svg>
    </button>
  );
}
