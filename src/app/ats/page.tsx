/**
 * ATS Dashboard Page
 * 
 * Main recruiter-facing dashboard showing job listings and candidate pipeline.
 * Combines Job Management Matrix and Kanban Pipeline views.
 * Features: job status management, candidate detail inspection, pipeline movement.
 */

'use client';

import { useState, useEffect } from 'react';
import JobManagementMatrix from '@/components/ats/JobManagementMatrix';
import KanbanPipeline from '@/components/ats/KanbanPipeline';
import CandidateDetailPanel from '@/components/ats/CandidateDetailPanel';
import DetailDrawer from '@/components/shared/DetailDrawer';
import { useATS } from '@/hooks/useATS';
import { SEED_JOBS, SEED_CANDIDATES } from '@/data/seed';

export default function ATSDashboard() {
  // State management using custom hook
  const atsState = useATS(SEED_CANDIDATES, SEED_JOBS);
  const {
    candidates,
    jobs,
    selectedCandidate,
    selectCandidate,
    moveCandidateToStage,
    updateJobStatus,
  } = atsState;

  // Drawer state for detail view
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Open drawer when candidate is selected
  useEffect(() => {
    if (selectedCandidate) {
      setIsDrawerOpen(true);
    }
  }, [selectedCandidate]);

  // Handle drawer close
  const handleDrawerClose = () => {
    setIsDrawerOpen(false);
    // Keep selected candidate for drawer content
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-sm">
        <div className="px-6 py-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-slate-950">ATS Pipeline</h1>
                <p className="text-slate-600 text-sm mt-1">
                  Manage job openings and candidate pipeline
                </p>
              </div>
              <div className="flex items-center gap-4">
                <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors">
                  + New Job
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Job Management Section */}
          <section className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-950">Active Openings</h2>
              <p className="text-slate-600 text-sm mt-1">
                Manage job listings and applicant flow
              </p>
            </div>
            <JobManagementMatrix
              jobs={jobs}
              onStatusChange={updateJobStatus}
            />
          </section>

          {/* Pipeline Section */}
          <section className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-950">Hiring Pipeline</h2>
              <p className="text-slate-600 text-sm mt-1">
                Move candidates through stages and view profiles
              </p>
            </div>
            <KanbanPipeline
              candidates={candidates}
              onCandidateSelect={selectCandidate}
              onStageChange={moveCandidateToStage}
            />
          </section>
        </div>
      </main>

      {/* Detail Drawer */}
      <DetailDrawer
        isOpen={isDrawerOpen}
        onClose={handleDrawerClose}
        title={selectedCandidate?.name || 'Candidate Details'}
      >
        <CandidateDetailPanel candidate={selectedCandidate || null} />
      </DetailDrawer>
    </div>
  );
}
