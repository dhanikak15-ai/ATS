/**
 * DetailDrawer Component
 * 
 * A sliding right-side panel for displaying full candidate or resume details.
 * Provides close button, scrollable content area, and smooth slide-in/out animation.
 * 
 * Props:
 * - isOpen: Controls drawer visibility
 * - onClose: Callback when drawer should close
 * - title: Header title
 * - children: Content to display inside drawer
 */

'use client';

import { useEffect } from 'react';

interface DetailDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function DetailDrawer({ isOpen, onClose, title, children }: DetailDrawerProps) {
  // Close drawer on Escape key press
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when drawer is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* Semi-transparent backdrop overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sliding drawer panel */}
      <div
        className={`fixed right-0 top-0 h-full w-full max-w-lg bg-slate-900 border-l border-gray-700 z-50 transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header with close button */}
        <div className="sticky top-0 bg-slate-900 border-b border-gray-700 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Close drawer"
          >
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Scrollable content area */}
        <div className="overflow-y-auto h-[calc(100%-64px)] px-6 py-4">{children}</div>
      </div>
    </>
  );
}
