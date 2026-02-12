"use client";

import React, { useState, useRef } from "react";
import { Upload, X, Image as ImageIcon, CheckCircle } from "lucide-react";

export default function ImageUploader({ onSelect, currentImage }) {
    const [dragActive, setDragActive] = useState(false);
    const [preview, setPreview] = useState(null);
    const [fileInfo, setFileInfo] = useState(null);
    const inputRef = useRef(null);

    const handleFile = (file) => {
        if (!file || !file.type.startsWith('image/')) {
            alert('Please select a valid image file');
            return;
        }

        // Check file size (10MB max)
        const maxSize = 10 * 1024 * 1024;
        if (file.size > maxSize) {
            alert('Image size must be less than 10MB');
            return;
        }

        // Create preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result);

            // Get image dimensions
            const img = new Image();
            img.onload = () => {
                setFileInfo({
                    name: file.name,
                    size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
                    dimensions: `${img.width} × ${img.height}px`,
                    type: file.type
                });
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);

        onSelect(file);
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const clearImage = () => {
        setPreview(null);
        setFileInfo(null);
        onSelect(null);
        if (inputRef.current) {
            inputRef.current.value = '';
        }
    };

    return (
        <div className="w-full">
            {!preview ? (
                <div
                    className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${dragActive
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-300 hover:border-gray-400 bg-gray-50'
                        }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={() => inputRef.current?.click()}
                >
                    <Upload className="mx-auto mb-4 text-gray-400" size={48} />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">
                        Upload your travel photo
                    </h3>
                    <p className="text-sm text-gray-500 mb-4">
                        Drag and drop or click to browse
                    </p>
                    <p className="text-xs text-gray-400">
                        Supports: JPG, PNG, GIF, WebP (Max 10MB)
                    </p>

                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleChange}
                        className="hidden"
                    />
                </div>
            ) : (
                <div className="relative">
                    {/* Preview Image */}
                    <div className="relative rounded-xl overflow-hidden border-2 border-gray-200 bg-gray-100">
                        <img
                            src={preview}
                            alt="Preview"
                            className="w-full h-auto max-h-[500px] object-contain"
                        />

                        {/* Remove Button */}
                        <button
                            onClick={clearImage}
                            className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 transition shadow-lg"
                            title="Remove image"
                        >
                            <X size={20} />
                        </button>

                        {/* Quality Badge */}
                        <div className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-lg">
                            <CheckCircle size={14} />
                            High Quality
                        </div>
                    </div>

                    {/* File Info */}
                    {fileInfo && (
                        <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="grid grid-cols-2 gap-2 text-sm">
                                <div>
                                    <span className="text-gray-500">File:</span>
                                    <p className="font-medium text-gray-900 truncate">{fileInfo.name}</p>
                                </div>
                                <div>
                                    <span className="text-gray-500">Size:</span>
                                    <p className="font-medium text-gray-900">{fileInfo.size}</p>
                                </div>
                                <div>
                                    <span className="text-gray-500">Dimensions:</span>
                                    <p className="font-medium text-gray-900">{fileInfo.dimensions}</p>
                                </div>
                                <div>
                                    <span className="text-gray-500">Format:</span>
                                    <p className="font-medium text-gray-900 uppercase">
                                        {fileInfo.type.split('/')[1]}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Change Image Button */}
                    <button
                        onClick={() => inputRef.current?.click()}
                        className="mt-3 w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition flex items-center justify-center gap-2"
                    >
                        <ImageIcon size={18} />
                        Change Photo
                    </button>

                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleChange}
                        className="hidden"
                    />
                </div>
            )}
        </div>
    );
}
