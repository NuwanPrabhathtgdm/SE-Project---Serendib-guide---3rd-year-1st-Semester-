import React from "react";

export default function UploadGallery({ onSelect }) {
  // Only allow user to pick a file from their device
  return (
    <div className="mb-4">
      <input
        type="file"
        accept="image/*"
        onChange={e => {
          if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            onSelect(file);
          }
        }}
        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
      />
    </div>
  );
}
