/**
 * useATS Hook
 * 
 * Custom hook managing ATS state and actions.
 * Handles candidate movement across pipeline stages and job status updates.
 * Provides type-safe state management with proper error handling.
 */

'use client';

import { useState, useCallback } from 'react';
import type { Candidate, Job, PipelineStage } from '@/types';

interface UseATSReturn {
  // State
  candidates: Candidate[];
  jobs: Job[];
  selectedCandidate: Candidate | null;

  // Actions
  setCandidates: (candidates: Candidate[]) => void;
  setJobs: (jobs: Job[]) => void;
  selectCandidate: (candidate: Candidate | null) => void;
  moveCandidateToStage: (candidateId: string, newStage: PipelineStage) => void;
  updateJobStatus: (jobId: string, newStatus: Job['status']) => void;
  addCandidateNote: (candidateId: string, note: string) => void;
}

/**
 * Manages all ATS-related state and mutations.
 * Ensures type safety and state consistency across updates.
 */
export function useATS(
  initialCandidates: Candidate[],
  initialJobs: Job[]
): UseATSReturn {
  // State variables
  const [candidates, setCandidates] = useState<Candidate[]>(initialCandidates);
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  /**
   * Move candidate to a different pipeline stage.
   * Updates state immutably and records action in audit trail.
   */
  const moveCandidateToStage = useCallback(
    (candidateId: string, newStage: PipelineStage) => {
      setCandidates((prev) =>
        prev.map((candidate) => {
          if (candidate.id !== candidateId) return candidate;

          return {
            ...candidate,
            position: newStage,
            lastUpdated: new Date(),
            actionHistory: [
              ...candidate.actionHistory,
              {
                id: `action-${Date.now()}`,
                type: 'status_change',
                timestamp: new Date(),
                description: `Moved to ${newStage}`,
                performedBy: 'User',
              },
            ],
          };
        })
      );
    },
    []
  );

  /**
   * Update job visibility status.
   * Changes job from Active/Draft/Archived.
   */
  const updateJobStatus = useCallback((jobId: string, newStatus: Job['status']) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === jobId ? { ...job, status: newStatus } : job))
    );
  }, []);

  /**
   * Add a note to a candidate's profile.
   * Appends to existing notes and records in action history.
   */
  const addCandidateNote = useCallback((candidateId: string, note: string) => {
    setCandidates((prev) =>
      prev.map((candidate) => {
        if (candidate.id !== candidateId) return candidate;

        return {
          ...candidate,
          notes: candidate.notes ? `${candidate.notes}\n${note}` : note,
          lastUpdated: new Date(),
          actionHistory: [
            ...candidate.actionHistory,
            {
              id: `action-${Date.now()}`,
              type: 'note_added',
              timestamp: new Date(),
              description: note,
              performedBy: 'User',
            },
          ],
        };
      })
    );
  }, []);

  return {
    // State
    candidates,
    jobs,
    selectedCandidate,

    // Actions
    setCandidates,
    setJobs,
    selectCandidate: setSelectedCandidate,
    moveCandidateToStage,
    updateJobStatus,
    addCandidateNote,
  };
}
