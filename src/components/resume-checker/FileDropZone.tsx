/**
 * FileDropZone Component
 * 
 * A beautifully styled drag-and-drop interface for file uploads.
 * Transitions to "Analyzing..." loading state when a file is dropped.
 * Provides visual feedback for drag-over state.
 * 
 * Props:
 * - onFileSelect: Callback with file data when dropped
 * - isAnalyzing: Show loading state
 */

'use client';

import { useState } from 'react';

interface FileDropZoneProps {
  onFileSelect?: (file: File) => void;
  isAnalyzing?: boolean;
}

export default function FileDropZone({ onFileSelect, isAnalyzing = false }: FileDropZoneProps) {
  // Track drag-over state for visual feedback
  const [isDragOver, setIsDragOver] = useState(false);

  // Handle drag over event
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  // Handle drag leave event
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  // Handle file drop event
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    // Extract file from drop event
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      // Only accept PDF and document files
      if (file.type === 'application/pdf' || file.type.includes('document')) {
        onFileSelect?.(file);
      }
    }
  };

  // Handle file input change (fallback for click upload)
  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      onFileSelect?.(files[0]);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative group rounded-xl border-2 border-dashed transition-all duration-300 ${
        isDragOver
          ? 'border-green-400 bg-green-950/20 scale-105'
          : 'border-gray-600 bg-slate-900/50 hover:border-green-400 hover:bg-slate-900'
      }`}
    >
      {/* Loading state overlay */}
      {isAnalyzing && (
        <div className="absolute inset-0 bg-slate-900/80 rounded-xl flex items-center justify-center backdrop-blur-sm z-10">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-green-600 border-t-green-300 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-green-300 font-semibold">Analyzing Resume...</p>
            <p className="text-gray-400 text-sm mt-1">This may take a moment</p>
          </div>
        </div>
      )}

      {/* Main drop zone content */}
      <label
        htmlFor="file-upload"
        className="block px-8 py-16 text-center cursor-pointer"
      >
        {/* Icon */}
        <div className="mb-4">
          <svg
            className="w-16 h-16 mx-auto text-gray-500 group-hover:text-green-400 transition-colors"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z"
            />
          </svg>
        </div>

        {/* Main text */}
        <h3 className="text-xl font-semibold text-white mb-2">
          Drop your resume here
        </h3>

        {/* Subtext */}
        <p className="text-gray-400 mb-4">
          or{' '}
          <span className="text-green-400 font-medium hover:underline">
            click to browse
          </span>
        </p>

        {/* Supported formats */}
        <p className="text-xs text-gray-500">
          Supports PDF, DOC, DOCX (Max 5MB)
        </p>

        {/* Hidden file input */}
        <input
          id="file-upload"
          type="file"
          onChange={handleFileInput}
          className="hidden"
          accept=".pdf,.doc,.docx"
          aria-label="Upload resume"
        />
      </label>
    </div>
  );
}
