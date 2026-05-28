/**
 * JobManagementMatrix Component
 * 
 * Displays a sortable data table of all job openings with department tags,
 * applicant counts, and inline status controls. Allows recruiters to manage
 * job visibility (Active, Draft, Archived) in a single view.
 * 
 * Props:
 * - jobs: Array of Job objects to display
 * - onJobSelect: Callback when a job row is clicked
 * - onStatusChange: Callback when job status is changed
 */

'use client';

import { useState } from 'react';
import type { Job } from '@/types';

interface JobManagementMatrixProps {
  jobs: Job[];
  onJobSelect?: (job: Job) => void;
  onStatusChange?: (jobId: string, newStatus: Job['status']) => void;
}

export default function JobManagementMatrix({
  jobs,
  onJobSelect,
  onStatusChange,
}: JobManagementMatrixProps) {
  // Local state: track which column is sorted and in which direction
  const [sortBy, setSortBy] = useState<'title' | 'department' | 'applicants'>('title');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Handle sort header clicks - toggle direction if same column clicked
  const handleSort = (column: 'title' | 'department' | 'applicants') => {
    if (sortBy === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortDirection('asc');
    }
  };

  // Sort jobs based on current sort state
  const sortedJobs = [...jobs].sort((a, b) => {
    let aValue: string | number;
    let bValue: string | number;

    switch (sortBy) {
      case 'title':
        aValue = a.title;
        bValue = b.title;
        break;
      case 'department':
        aValue = a.department;
        bValue = b.department;
        break;
      case 'applicants':
        aValue = a.applicantCount;
        bValue = b.applicantCount;
        break;
      default:
        return 0;
    }

    // Handle string vs number comparison
    const comparison =
      typeof aValue === 'string'
        ? aValue.localeCompare(bValue as string)
        : (aValue as number) - (bValue as number);

    return sortDirection === 'asc' ? comparison : -comparison;
  });

  // Helper: Return appropriate badge colors for status
  const getStatusBadge = (status: Job['status']) => {
    const styles = {
      active: 'bg-green-900/30 text-green-300 border border-green-700',
      draft: 'bg-amber-900/30 text-amber-300 border border-amber-700',
      archived: 'bg-gray-700/30 text-gray-400 border border-gray-600',
    };
    return styles[status];
  };

  // Helper: Return appropriate department tag colors
  const getDepartmentColor = (dept: string) => {
    const colors: Record<string, string> = {
      Engineering: 'bg-indigo-900/30 text-indigo-300 border border-indigo-700',
      Design: 'bg-pink-900/30 text-pink-300 border border-pink-700',
      Infrastructure: 'bg-cyan-900/30 text-cyan-300 border border-cyan-700',
      Marketing: 'bg-purple-900/30 text-purple-300 border border-purple-700',
      Sales: 'bg-orange-900/30 text-orange-300 border border-orange-700',
    };
    return colors[dept] || 'bg-gray-700/30 text-gray-300 border border-gray-600';
  };

  return (
    <div className="space-y-4">
      {/* Table wrapper with horizontal scroll on mobile */}
      <div className="overflow-x-auto border border-gray-700 rounded-lg">
        <table className="w-full text-sm">
          {/* Table header */}
          <thead className="bg-slate-800 border-b border-gray-700">
            <tr>
              {/* Job Title column with sort */}
              <th className="px-6 py-3 text-left font-semibold text-gray-200 cursor-pointer hover:bg-slate-700"
                  onClick={() => handleSort('title')}>
                <div className="flex items-center gap-2">
                  Job Title
                  {sortBy === 'title' && (
                    <span className="text-green-400">
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>

              {/* Department column with sort */}
              <th className="px-6 py-3 text-left font-semibold text-gray-200 cursor-pointer hover:bg-slate-700"
                  onClick={() => handleSort('department')}>
                <div className="flex items-center gap-2">
                  Department
                  {sortBy === 'department' && (
                    <span className="text-green-400">
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>

              {/* Applicants column with sort */}
              <th className="px-6 py-3 text-left font-semibold text-gray-200 cursor-pointer hover:bg-slate-700"
                  onClick={() => handleSort('applicants')}>
                <div className="flex items-center gap-2">
                  Applicants
                  {sortBy === 'applicants' && (
                    <span className="text-green-400">
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>

              {/* Status column */}
              <th className="px-6 py-3 text-left font-semibold text-gray-200">Status</th>

              {/* Posted date column */}
              <th className="px-6 py-3 text-left font-semibold text-gray-200">Posted</th>
            </tr>
          </thead>

          {/* Table body */}
          <tbody className="divide-y divide-gray-700">
            {sortedJobs.map((job) => (
              <tr
                key={job.id}
                className="bg-slate-900 hover:bg-slate-800 transition-colors cursor-pointer"
                onClick={() => onJobSelect?.(job)}
              >
                {/* Job Title */}
                <td className="px-6 py-4 font-medium text-white truncate">{job.title}</td>

                {/* Department */}
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-md text-xs font-medium ${getDepartmentColor(job.department)}`}>
                    {job.department}
                  </span>
                </td>

                {/* Applicants count */}
                <td className="px-6 py-4 text-gray-300">{job.applicantCount}</td>

                {/* Status dropdown - prevent event bubbling */}
                <td
                  className="px-6 py-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  <select
                    value={job.status}
                    onChange={(e) =>
                      onStatusChange?.(job.id, e.target.value as Job['status'])
                    }
                    className={`text-xs font-medium px-3 py-1 rounded-md border-0 bg-opacity-20 cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500 ${getStatusBadge(job.status)}`}
                  >
                    <option value="active">Active</option>
                    <option value="draft">Draft</option>
                    <option value="archived">Archived</option>
                  </select>
                </td>

                {/* Posted date */}
                <td className="px-6 py-4 text-gray-400 text-xs">
                  {new Date(job.postedDate).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty state */}
      {jobs.length === 0 && (
        <div className="text-center py-12 bg-slate-900 border border-gray-700 rounded-lg">
          <p className="text-gray-400">No jobs available</p>
        </div>
      )}
    </div>
  );
}
