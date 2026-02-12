import React from "react";

export default function Gallery({ images, onSelect }) {
  return (
    <div className="grid grid-cols-3 gap-2 mb-4">
      {images.map((img, idx) => (
        <img
          key={idx}
          src={img}
          alt="Gallery"
          className="w-full h-32 object-cover rounded cursor-pointer border hover:border-blue-500"
          onClick={() => onSelect(img)}
        />
      ))}
    </div>
  );
}
