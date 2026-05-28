/**
 * KanbanPipeline Component
 * 
 * Visual pipeline showing candidates at each hiring stage.
 * Displays 5 columns: Applied, Screening, Interviewing, Offered, Rejected.
 * Supports drag-and-drop card movement (future enhancement) and click-to-view details.
 * 
 * Props:
 * - candidates: All candidate objects
 * - onCandidateSelect: Callback when candidate card is clicked
 * - onStageChange: Callback when candidate moves between stages
 */

'use client';

import type { Candidate, PipelineStage } from '@/types';

interface KanbanPipelineProps {
  candidates: Candidate[];
  onCandidateSelect?: (candidate: Candidate) => void;
  onStageChange?: (candidateId: string, newStage: PipelineStage) => void;
}

export default function KanbanPipeline({
  candidates,
  onCandidateSelect,
  onStageChange,
}: KanbanPipelineProps) {
  // Define the exact pipeline stages and their display properties
  const stages: Array<{ id: PipelineStage; label: string; color: string }> = [
    { id: 'Applied', label: 'Applied', color: 'from-blue-600 to-blue-700' },
    { id: 'Screening', label: 'Screening', color: 'from-cyan-600 to-cyan-700' },
    { id: 'Interviewing', label: 'Interviewing', color: 'from-yellow-600 to-yellow-700' },
    { id: 'Offered', label: 'Offered', color: 'from-green-600 to-green-700' },
    { id: 'Rejected', label: 'Rejected', color: 'from-red-600 to-red-700' },
  ];

  /**
   * Get all candidates at a specific pipeline stage.
   * Filters candidate array by position field.
   */
  const getCandidatesForStage = (stage: PipelineStage): Candidate[] => {
    return candidates.filter((candidate) => candidate.position === stage);
  };

  return (
    <div className="space-y-4">
      {/* Column grid - responsive, 5 columns on desktop, scrolls on mobile */}
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-6 min-w-max">
          {/* Render each pipeline stage as a column */}
          {stages.map((stage) => {
            const stageCandidates = getCandidatesForStage(stage.id);

            return (
              <div key={stage.id} className="flex-shrink-0 w-80">
                {/* Column header with stage label and count */}
                <div
                  className={`bg-gradient-to-r ${stage.color} px-4 py-3 rounded-lg mb-4 border border-opacity-30 border-white`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-white text-lg">{stage.label}</h3>
                    <span className="bg-white bg-opacity-20 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                      {stageCandidates.length}
                    </span>
                  </div>
                </div>

                {/* Cards container - scrollable within column if needed */}
                <div className="space-y-3 min-h-96 bg-slate-800 bg-opacity-40 rounded-lg p-4 border border-gray-700">
                  {/* Render candidate cards */}
                  {stageCandidates.map((candidate) => (
                    <div
                      key={candidate.id}
                      onClick={() => onCandidateSelect?.(candidate)}
                      className="bg-slate-900 border border-gray-700 rounded-lg p-4 cursor-pointer hover:border-green-500 hover:shadow-lg hover:shadow-green-500/20 transition-all group"
                    >
                      {/* Card header: name and score */}
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-semibold text-white group-hover:text-green-300 transition-colors">
                          {candidate.name}
                        </h4>
                        {candidate.score && (
                          <span className="bg-green-900/40 text-green-300 text-xs font-bold px-2.5 py-0.5 rounded border border-green-700">
                            {candidate.score}%
                          </span>
                        )}
                      </div>

                      {/* Card body: email and job */}
                      <p className="text-xs text-gray-400 mb-2 truncate">{candidate.email}</p>
                      <p className="text-xs text-gray-500 mb-3">Applied: {new Date(candidate.appliedDate).toLocaleDateString()}</p>

                      {/* Card footer: skills tags */}
                      <div className="flex flex-wrap gap-1">
                        {candidate.skills.slice(0, 2).map((skill) => (
                          <span
                            key={skill}
                            className="bg-gray-700 text-gray-300 text-xs px-2 py-0.5 rounded"
                          >
                            {skill}
                          </span>
                        ))}
                        {candidate.skills.length > 2 && (
                          <span className="bg-gray-700 text-gray-400 text-xs px-2 py-0.5 rounded">
                            +{candidate.skills.length - 2}
                          </span>
                        )}
                      </div>

                      {/* Stage change dropdown - click handler prevents bubble */}
                      {stage.id !== 'Rejected' && (
                        <div className="mt-4 pt-3 border-t border-gray-700">
                          <select
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => {
                              onStageChange?.(candidate.id, e.target.value as PipelineStage);
                            }}
                            className="w-full text-xs bg-slate-700 text-gray-300 border border-gray-600 rounded px-2 py-1.5 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500 cursor-pointer"
                          >
                            <option value="">Move to...</option>
                            {stages.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Empty state for column */}
                  {stageCandidates.length === 0 && (
                    <div className="text-center py-12">
                      <p className="text-gray-500 text-sm">No candidates</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
