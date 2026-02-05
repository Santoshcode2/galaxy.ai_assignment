import React, { memo, useState, useRef } from 'react';
import { Handle, Position } from 'reactflow';

export default memo(({ data, isConnectable }: any) => {
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    // Trigger the hidden file input
    inputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Create a fake local URL to show the image immediately
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm w-64 overflow-hidden">
      {/* Header */}
      <div className="bg-slate-50 px-3 py-2 border-b border-slate-100 flex items-center gap-2">
        <span className="text-lg">📷</span>
        <span className="text-xs font-bold text-slate-700 uppercase">Upload Image</span>
      </div>

      {/* Body */}
      <div className="p-3">
        {/* Hidden Input */}
        <input 
          type="file" 
          ref={inputRef} 
          className="hidden" 
          accept="image/*"
          onChange={handleFileChange}
        />

        {preview ? (
          // 1. Show Preview if file selected
          <div className="relative group">
            <img 
              src={preview} 
              alt="Preview" 
              className="w-full h-32 object-cover rounded-lg border border-slate-200" 
            />
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setPreview(null);
              }}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"
            >
              ✕
            </button>
          </div>
        ) : (
          // 2. Show Upload Box if no file
          <div 
            onClick={handleClick}
            className="border-2 border-dashed border-slate-200 rounded-lg p-6 flex flex-col items-center justify-center text-slate-400 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <span className="text-2xl mb-1">☁️</span>
            <span className="text-xs font-medium">Click to Upload</span>
            <span className="text-[10px] text-slate-300 mt-1">JPG, PNG, WEBP</span>
          </div>
        )}
      </div>

      {/* Handles */}
      <Handle
        type="source"
        position={Position.Right}
        id="image-output"
        isConnectable={isConnectable}
        className="w-3 h-3 bg-blue-500 border-2 border-white"
      />
    </div>
  );
});