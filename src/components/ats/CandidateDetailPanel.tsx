/**
 * CandidateDetailPanel Component
 * 
 * Displays full candidate profile with contact info, resume text, skills,
 * experience history, and complete action audit trail.
 * Rendered inside DetailDrawer for modal presentation.
 * 
 * Props:
 * - candidate: The Candidate object to display
 */

import type { Candidate } from '@/types';

interface CandidateDetailPanelProps {
  candidate: Candidate | null;
}

export default function CandidateDetailPanel({ candidate }: CandidateDetailPanelProps) {
  if (!candidate) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-400">Select a candidate to view details</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Contact Information Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Contact Information</h3>
        <div className="grid grid-cols-1 gap-4 bg-slate-800 rounded-lg p-4">
          <div>
            <p className="text-xs text-gray-400 mb-1">Email</p>
            <p className="text-white font-medium">{candidate.email}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Phone</p>
            <p className="text-white font-medium">{candidate.phone}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Applied</p>
            <p className="text-white font-medium">
              {new Date(candidate.appliedDate).toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Technical Skills</h3>
        <div className="flex flex-wrap gap-2">
          {candidate.skills.map((skill) => (
            <span
              key={skill}
              className="bg-green-900/30 text-green-300 px-3 py-1.5 rounded-lg text-sm border border-green-700/50"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Experience Section */}
      {candidate.experience.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Experience</h3>
          <div className="space-y-4">
            {candidate.experience.map((exp) => (
              <div key={exp.id} className="bg-slate-800 rounded-lg p-4 border border-gray-700">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-white">{exp.jobTitle}</h4>
                    <p className="text-sm text-gray-400">{exp.company}</p>
                  </div>
                  <span className="text-xs text-gray-500">{exp.duration}</span>
                </div>
                <p className="text-sm text-gray-300">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Resume Preview Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Resume</h3>
        <div className="bg-slate-800 rounded-lg p-4 border border-gray-700 max-h-64 overflow-y-auto">
          <pre className="text-xs text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">
            {candidate.resume}
          </pre>
        </div>
      </div>

      {/* Notes Section */}
      {candidate.notes && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Recruiter Notes</h3>
          <div className="bg-slate-800 rounded-lg p-4 border border-gray-700">
            <p className="text-sm text-gray-300">{candidate.notes}</p>
          </div>
        </div>
      )}

      {/* Action History / Audit Trail Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Activity History</h3>
        <div className="space-y-2">
          {candidate.actionHistory.length > 0 ? (
            candidate.actionHistory.map((action) => (
              <div key={action.id} className="flex gap-3 bg-slate-800 rounded-lg p-3 border border-gray-700">
                {/* Action type badge */}
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-900/30 border border-green-700">
                    {getActionIcon(action.type)}
                  </span>
                </div>

                {/* Action details */}
                <div className="flex-grow min-w-0">
                  <div className="flex items-start justify-between">
                    <p className="text-sm font-medium text-white">{action.description}</p>
                    <p className="text-xs text-gray-500 ml-2 flex-shrink-0">
                      {new Date(action.timestamp).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">by {action.performedBy}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-sm">No activity recorded</p>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Helper function to return appropriate emoji/icon for action type.
 * Used to visually distinguish action log entries.
 */
function getActionIcon(type: string): React.ReactNode {
  const icons: Record<string, string> = {
    status_change: '→',
    note_added: '📝',
    interview_scheduled: '📅',
    offer_made: '✓',
    rejected: '✗',
  };
  return icons[type] || '•';
}
