/**
 * BulletPointOptimizer Component
 * 
 * Interactive dual-pane editor for resume bullet point optimization.
 * Demonstrates the X-Y-Z formula: "Accomplished [X] as measured by [Y], by doing [Z]"
 * Provides real-time optimization suggestions and improvement scoring.
 * 
 * Props:
 * - bulletPoints: Array of BulletPoint objects
 */

'use client';

import { useState } from 'react';
import type { BulletPoint, XYZOptimization } from '@/types';

interface BulletPointOptimizerProps {
  bulletPoints: BulletPoint[];
}

export default function BulletPointOptimizer({
  bulletPoints,
}: BulletPointOptimizerProps) {
  // State: Track currently selected/editing bullet point
  const [selectedBullet, setSelectedBullet] = useState<BulletPoint | null>(
    bulletPoints.length > 0 ? bulletPoints[0] : null
  );

  // State: Track custom input for demo optimization
  const [customInput, setCustomInput] = useState('');

  /**
   * Simulated optimization function - in production, this would call an API
   * or AI service to generate optimized bullet points using X-Y-Z formula.
   */
  const optimizeBulletPoint = (original: string): XYZOptimization | null => {
    if (!original.trim()) return null;

    // This is a mock implementation. In production, use:
    // - OpenAI API for intelligent optimization
    // - Custom NLP pipeline
    // - ML model trained on LinkedIn/successful resumes

    const optimizations: Record<string, XYZOptimization> = {
      'responsible for writing backend code': {
        original: 'Responsible for writing backend code',
        x: 'Architected and maintained backend services',
        y: 'serving 2M+ daily active users',
        z: 'using Node.js, PostgreSQL, and Redis',
        fullStatement:
          'Architected and maintained backend services serving 2M+ daily active users, using Node.js, PostgreSQL, and Redis',
        improvementScore: 8,
      },
      'worked on react components': {
        original: 'Worked on React components',
        x: 'Built 30+ reusable React components',
        y: 'improving development velocity by 35% across 5 teams',
        z: 'implementing a comprehensive design system',
        fullStatement:
          'Built 30+ reusable React components improving development velocity by 35% across 5 teams by implementing a comprehensive design system',
        improvementScore: 7,
      },
      'helped with testing': {
        original: 'Helped with testing',
        x: 'Designed and implemented comprehensive test suite',
        y: 'increasing code coverage from 42% to 89% and preventing 50+ production bugs',
        z: 'leveraging Jest and React Testing Library',
        fullStatement:
          'Designed and implemented comprehensive test suite increasing code coverage from 42% to 89% and preventing 50+ production bugs using Jest and React Testing Library',
        improvementScore: 9,
      },
    };

    return optimizations[original.toLowerCase()] || generateMockOptimization(original);
  };

  /**
   * Generate a mock optimization for custom inputs.
   * In production, this would use AI/ML.
   */
  const generateMockOptimization = (original: string): XYZOptimization => ({
    original,
    x: 'Delivered high-impact results',
    y: 'with measurable improvements',
    z: 'through strategic implementation',
    fullStatement: `Delivered high-impact results with measurable improvements through strategic implementation`,
    improvementScore: 6,
  });

  return (
    <div className="space-y-6">
      {/* Instructions Banner */}
      <div className="bg-slate-800 border border-gray-700 rounded-lg p-4 space-y-2">
        <h4 className="font-semibold text-white text-sm">X-Y-Z Formula Guide</h4>
        <p className="text-xs text-gray-300">
          Transform weak bullet points into powerful achievements using the X-Y-Z structure:
        </p>
        <p className="text-xs text-green-300 font-mono">
          "Accomplished [X] as measured by [Y], by doing [Z]"
        </p>
      </div>

      {/* Two-pane layout: Left input, Right optimization */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT PANE: Bullet Point List */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Your Bullet Points</h3>

          {/* Existing bullet points */}
          <div className="space-y-2">
            {bulletPoints.map((bullet) => (
              <div
                key={bullet.id}
                onClick={() => setSelectedBullet(bullet)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedBullet?.id === bullet.id
                    ? 'border-green-500 bg-slate-800'
                    : 'border-gray-700 bg-slate-900 hover:border-green-400'
                }`}
              >
                <p className="text-sm text-gray-200">{bullet.original}</p>
                {bullet.score && (
                  <p className="text-xs text-green-400 mt-2">
                    Current Impact: {bullet.score}/10
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Custom input area */}
          <div className="mt-6 pt-6 border-t border-gray-700 space-y-3">
            <h4 className="font-semibold text-white text-sm">
              Optimize Your Own
            </h4>
            <textarea
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Paste a weak bullet point here..."
              className="w-full bg-slate-900 border border-gray-700 rounded-lg p-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none h-24"
            />
            <button
              onClick={() => {
                if (customInput.trim()) {
                  // Simulate selection of custom input
                  setSelectedBullet({
                    id: 'custom-' + Date.now(),
                    original: customInput,
                    optimized: undefined,
                    formula: 'xyz',
                    score: 0,
                  });
                }
              }}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Optimize This Point
            </button>
          </div>
        </div>

        {/* RIGHT PANE: Optimization Display */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Optimization</h3>

          {selectedBullet ? (
            <div className="space-y-4">
              {/* Original */}
              <div className="bg-slate-900 border border-gray-700 rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-2">ORIGINAL</p>
                <p className="text-sm text-gray-300 italic">{selectedBullet.original}</p>
              </div>

              {/* Optimized version */}
              {(() => {
                const optimization = optimizeBulletPoint(selectedBullet.original);
                if (!optimization) {
                  return (
                    <div className="text-center py-8">
                      <p className="text-gray-400">Enter a bullet point to optimize</p>
                    </div>
                  );
                }

                return (
                  <>
                    {/* X-Y-Z Formula Breakdown */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-white text-sm">X-Y-Z Breakdown</h4>

                      {/* X: Accomplishment */}
                      <div className="bg-slate-800 border border-indigo-700/50 rounded-lg p-3">
                        <p className="text-xs text-indigo-300 font-semibold mb-1">
                          [X] What You Accomplished
                        </p>
                        <p className="text-sm text-white">{optimization.x}</p>
                      </div>

                      {/* Y: Metric */}
                      <div className="bg-slate-800 border border-green-700/50 rounded-lg p-3">
                        <p className="text-xs text-green-300 font-semibold mb-1">
                          [Y] As Measured By (Metrics)
                        </p>
                        <p className="text-sm text-white">{optimization.y}</p>
                      </div>

                      {/* Z: Method */}
                      <div className="bg-slate-800 border border-cyan-700/50 rounded-lg p-3">
                        <p className="text-xs text-cyan-300 font-semibold mb-1">
                          [Z] By Doing (Method)
                        </p>
                        <p className="text-sm text-white">{optimization.z}</p>
                      </div>
                    </div>

                    {/* Full optimized statement */}
                    <div className="bg-green-900/20 border border-green-700 rounded-lg p-4">
                      <p className="text-xs text-green-300 font-semibold mb-2">
                        OPTIMIZED BULLET POINT
                      </p>
                      <p className="text-sm text-white leading-relaxed">
                        {optimization.fullStatement}
                      </p>
                    </div>

                    {/* Improvement score */}
                    <div className="flex items-center gap-3 bg-slate-800 rounded-lg p-3 border border-gray-700">
                      <div className="flex-grow">
                        <p className="text-xs text-gray-400">Impact Improvement</p>
                        <p className="text-sm font-semibold text-white">
                          +{optimization.improvementScore}/10 points
                        </p>
                      </div>
                      <div className="text-3xl font-bold text-green-400">
                        {optimization.improvementScore}
                      </div>
                    </div>

                    {/* Copy button */}
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(optimization.fullStatement);
                        alert('Optimized bullet copied to clipboard!');
                      }}
                      className="w-full bg-slate-800 hover:bg-slate-700 border border-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                      Copy to Clipboard
                    </button>
                  </>
                );
              })()}
            </div>
          ) : (
            <div className="text-center py-12 bg-slate-800 rounded-lg border border-gray-700">
              <p className="text-gray-400">Select a bullet point to view optimization</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
