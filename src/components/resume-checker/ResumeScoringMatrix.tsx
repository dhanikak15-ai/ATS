/**
 * ResumeScoringMatrix Component
 * 
 * Displays comprehensive resume analysis with overall radial score and
 * four category breakdowns using linear progress indicators.
 * Categories: Impact (30pts), Formatting (20pts), Skills (30pts), Structure (20pts)
 * 
 * Props:
 * - score: ResumeScore object with all category scores
 */

'use client';

import RadialProgress from '@/components/shared/RadialProgress';
import LinearProgressBar from '@/components/shared/LinearProgressBar';
import type { ResumeScore } from '@/types';

interface ResumeScoringMatrixProps {
  score: ResumeScore;
}

export default function ResumeScoringMatrix({ score }: ResumeScoringMatrixProps) {
  return (
    <div className="space-y-8">
      {/* Overall Score Section - Centered Radial Display */}
      <div className="flex justify-center">
        <RadialProgress
          percentage={score.overall}
          size={200}
          color="#10B981"
          label="Resume Score"
        />
      </div>

      {/* Category Breakdown Section */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-white text-center">
          Score Breakdown
        </h3>

        {/* Category grid - 2x2 on desktop, 1 column on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Impact & Quantifiable Metrics */}
          <div className="bg-slate-800 rounded-lg p-6 border border-gray-700">
            <div className="space-y-2 mb-4">
              <h4 className="font-semibold text-white">
                Impact & Quantifiable Metrics
              </h4>
              <p className="text-xs text-gray-400">
                Demonstrates measurable results and achievements
              </p>
            </div>
            <LinearProgressBar
              label="Points Earned"
              current={score.impact}
              max={30}
              color="#10B981"
            />
          </div>

          {/* Formatting & Scannability */}
          <div className="bg-slate-800 rounded-lg p-6 border border-gray-700">
            <div className="space-y-2 mb-4">
              <h4 className="font-semibold text-white">
                Formatting & Scannability
              </h4>
              <p className="text-xs text-gray-400">
                Clean structure that ATS systems can parse
              </p>
            </div>
            <LinearProgressBar
              label="Points Earned"
              current={score.formatting}
              max={20}
              color="#06B6D4"
            />
          </div>

          {/* Skills & Keyword Alignment */}
          <div className="bg-slate-800 rounded-lg p-6 border border-gray-700">
            <div className="space-y-2 mb-4">
              <h4 className="font-semibold text-white">
                Skills & Keyword Alignment
              </h4>
              <p className="text-xs text-gray-400">
                Matches job description keywords and requirements
              </p>
            </div>
            <LinearProgressBar
              label="Points Earned"
              current={score.skills}
              max={30}
              color="#F59E0B"
            />
          </div>

          {/* Structural Completeness */}
          <div className="bg-slate-800 rounded-lg p-6 border border-gray-700">
            <div className="space-y-2 mb-4">
              <h4 className="font-semibold text-white">
                Structural Completeness
              </h4>
              <p className="text-xs text-gray-400">
                Contains all essential resume sections
              </p>
            </div>
            <LinearProgressBar
              label="Points Earned"
              current={score.structure}
              max={20}
              color="#8B5CF6"
            />
          </div>
        </div>
      </div>

      {/* Score Interpretation Guide */}
      <div className="bg-slate-800 border border-gray-700 rounded-lg p-4">
        <p className="text-xs font-semibold text-gray-300 mb-3">SCORE INTERPRETATION:</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div>
            <p className="text-gray-400">80-100:</p>
            <p className="text-green-300 font-semibold">Excellent</p>
          </div>
          <div>
            <p className="text-gray-400">70-79:</p>
            <p className="text-yellow-300 font-semibold">Good</p>
          </div>
          <div>
            <p className="text-gray-400">60-69:</p>
            <p className="text-orange-300 font-semibold">Needs Work</p>
          </div>
          <div>
            <p className="text-gray-400">Below 60:</p>
            <p className="text-red-300 font-semibold">Critical</p>
          </div>
        </div>
      </div>
    </div>
  );
}
