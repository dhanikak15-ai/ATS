/**
 * Resume Checker Dashboard Page
 * 
 * Student-facing resume optimization tool with:
 * - File drop interface for resume uploads
 * - Quantitative scoring matrix (overall + 4 categories)
 * - Gap analyzer comparing resume to job description
 * - X-Y-Z bullet point optimizer
 */

'use client';

import { useState } from 'react';
import FileDropZone from '@/components/resume-checker/FileDropZone';
import ResumeScoringMatrix from '@/components/resume-checker/ResumeScoringMatrix';
import GapAnalyzer from '@/components/resume-checker/GapAnalyzer';
import BulletPointOptimizer from '@/components/resume-checker/BulletPointOptimizer';
import { useResumeChecker } from '@/hooks/useResumeChecker';
import { SEED_STUDENT_RESUME } from '@/data/seed';

export default function ResumeCheckerDashboard() {
  // State management using custom hook
  const resumeState = useResumeChecker();
  const { resume, isAnalyzing, analyzeResume, updateTargetJob } = resumeState;

  // Track current active tab for multi-pane view
  const [activeTab, setActiveTab] = useState<
    'upload' | 'score' | 'gaps' | 'optimizer'
  >('upload');

  // Seed initial resume on component mount
  const [displayResume, setDisplayResume] = useState(SEED_STUDENT_RESUME);

  // Handle file selection from drop zone
  const handleFileSelect = async (file: File) => {
    await analyzeResume(file);
    if (resume) {
      setActiveTab('score');
    }
  };

  // Current resume for display (seed or uploaded)
  const currentResume = resume || displayResume;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-sm">
        <div className="px-6 py-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-950">Resume Auditor</h1>
            <p className="text-slate-600 text-sm mt-1">
              Optimize your resume for ATS systems and improve your candidacy
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        <div className="max-w-6xl mx-auto">
          {/* File Drop Area - Always Visible */}
          <div className="mb-8">
            <FileDropZone
              onFileSelect={handleFileSelect}
              isAnalyzing={isAnalyzing}
            />
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2 mb-8 overflow-x-auto border-b border-slate-200">
            <button
              onClick={() => setActiveTab('upload')}
              className={`px-4 py-3 font-medium text-sm whitespace-nowrap border-b-2 transition-colors ${
                activeTab === 'upload'
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Upload
            </button>
            <button
              onClick={() => setActiveTab('score')}
              className={`px-4 py-3 font-medium text-sm whitespace-nowrap border-b-2 transition-colors ${
                activeTab === 'score'
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Scoring Breakdown
            </button>
            <button
              onClick={() => setActiveTab('gaps')}
              className={`px-4 py-3 font-medium text-sm whitespace-nowrap border-b-2 transition-colors ${
                activeTab === 'gaps'
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Gap Analysis
            </button>
            <button
              onClick={() => setActiveTab('optimizer')}
              className={`px-4 py-3 font-medium text-sm whitespace-nowrap border-b-2 transition-colors ${
                activeTab === 'optimizer'
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Bullet Optimizer
            </button>
          </div>

          {/* Tab Content Panels */}
          <div className="space-y-8">
            {/* Upload Tab */}
            {activeTab === 'upload' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-950 mb-2">
                    Upload Your Resume
                  </h2>
                  <p className="text-slate-600">
                    Start by uploading your resume to receive an instant audit and optimization
                    suggestions.
                  </p>
                </div>

                {currentResume && (
                  <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
                    <h3 className="font-semibold text-slate-900 mb-4">
                      Sample Resume Loaded
                    </h3>
                    <p className="text-slate-600 mb-4">
                      We've loaded a sample resume to demonstrate the auditing features.
                      Upload your own resume to get personalized feedback.
                    </p>
                    <button
                      onClick={() => setActiveTab('score')}
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
                    >
                      View Score Analysis →
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Scoring Tab */}
            {activeTab === 'score' && currentResume && (
              <div>
                <h2 className="text-2xl font-bold text-slate-950 mb-6">
                  Resume Score Analysis
                </h2>
                <ResumeScoringMatrix score={currentResume.score} />
              </div>
            )}

            {/* Gap Analysis Tab */}
            {activeTab === 'gaps' && currentResume && (
              <div>
                <h2 className="text-2xl font-bold text-slate-950 mb-6">
                  Gap Analysis
                </h2>

                {/* Target Job Input */}
                <div className="mb-6 bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3">
                    Target Job Description (Optional)
                  </h3>
                  <textarea
                    placeholder="Paste a job description to find missing keywords and skills..."
                    onChange={(e) => updateTargetJob(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none h-32"
                  />
                </div>

                {/* Gap Analyzer Component */}
                <GapAnalyzer
                  missingKeywords={currentResume.missingKeywords}
                  recommendations={currentResume.score.feedback}
                />
              </div>
            )}

            {/* Bullet Optimizer Tab */}
            {activeTab === 'optimizer' && currentResume && (
              <div>
                <h2 className="text-2xl font-bold text-slate-950 mb-6">
                  Bullet Point Optimizer
                </h2>
                <BulletPointOptimizer bulletPoints={currentResume.bulletPoints} />
              </div>
            )}
          </div>

          {/* Footer Info */}
          <div className="mt-16 pt-8 border-t border-slate-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="space-y-2">
                <h4 className="font-semibold text-slate-900">How Scoring Works</h4>
                <p className="text-slate-600">
                  Your resume is evaluated across 4 dimensions: impact metrics, formatting,
                  skills alignment, and structural completeness.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-slate-900">Gap Analysis</h4>
                <p className="text-slate-600">
                  Compare your resume against job descriptions to identify missing keywords
                  and required qualifications.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-slate-900">X-Y-Z Formula</h4>
                <p className="text-slate-600">
                  Transform weak bullet points using the proven X-Y-Z structure: Accomplished
                  [X] as measured by [Y], by doing [Z].
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
