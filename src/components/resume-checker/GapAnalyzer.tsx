/**
 * GapAnalyzer Component
 * 
 * Displays missing keywords and requirements found when comparing
 * resume against target job description. Provides severity levels
 * and actionable recommendations.
 * 
 * Props:
 * - missingKeywords: Array of keywords not found in resume
 * - recommendations: Array of Recommendation objects
 */

'use client';

import type { Recommendation } from '@/types';

interface GapAnalyzerProps {
  missingKeywords?: string[];
  recommendations: Recommendation[];
}

export default function GapAnalyzer({
  missingKeywords = [],
  recommendations,
}: GapAnalyzerProps) {
  // Group recommendations by severity
  const groupedRecommendations = {
    critical: recommendations.filter((r) => r.severity === 'critical'),
    high: recommendations.filter((r) => r.severity === 'high'),
    medium: recommendations.filter((r) => r.severity === 'medium'),
    low: recommendations.filter((r) => r.severity === 'low'),
  };

  // Helper: Get severity badge styling
  const getSeverityBadge = (severity: string) => {
    const styles: Record<string, string> = {
      critical: 'bg-red-900/30 text-red-300 border border-red-700',
      high: 'bg-orange-900/30 text-orange-300 border border-orange-700',
      medium: 'bg-yellow-900/30 text-yellow-300 border border-yellow-700',
      low: 'bg-blue-900/30 text-blue-300 border border-blue-700',
    };
    return styles[severity] || 'bg-gray-700/30 text-gray-400 border border-gray-600';
  };

  return (
    <div className="space-y-8">
      {/* Missing Keywords Section */}
      {missingKeywords.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Missing Keywords</h3>
          <p className="text-sm text-gray-400">
            These keywords appear in the job description but not in your resume:
          </p>

          {/* Keywords grid */}
          <div className="flex flex-wrap gap-2">
            {missingKeywords.map((keyword) => (
              <span
                key={keyword}
                className="bg-red-900/30 text-red-300 border border-red-700 px-3 py-1.5 rounded-lg text-sm font-medium"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations by Severity */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-white">Recommendations</h3>

        {/* Critical Issues */}
        {groupedRecommendations.critical.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-semibold text-red-300 text-sm">
              🔴 Critical Issues ({groupedRecommendations.critical.length})
            </h4>
            <div className="space-y-3">
              {groupedRecommendations.critical.map((rec) => (
                <RecommendationCard key={rec.id} recommendation={rec} />
              ))}
            </div>
          </div>
        )}

        {/* High Priority */}
        {groupedRecommendations.high.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-semibold text-orange-300 text-sm">
              🟠 High Priority ({groupedRecommendations.high.length})
            </h4>
            <div className="space-y-3">
              {groupedRecommendations.high.map((rec) => (
                <RecommendationCard key={rec.id} recommendation={rec} />
              ))}
            </div>
          </div>
        )}

        {/* Medium Priority */}
        {groupedRecommendations.medium.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-semibold text-yellow-300 text-sm">
              🟡 Medium Priority ({groupedRecommendations.medium.length})
            </h4>
            <div className="space-y-3">
              {groupedRecommendations.medium.map((rec) => (
                <RecommendationCard key={rec.id} recommendation={rec} />
              ))}
            </div>
          </div>
        )}

        {/* Low Priority */}
        {groupedRecommendations.low.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-semibold text-blue-300 text-sm">
              🔵 Low Priority ({groupedRecommendations.low.length})
            </h4>
            <div className="space-y-3">
              {groupedRecommendations.low.map((rec) => (
                <RecommendationCard key={rec.id} recommendation={rec} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Empty state */}
      {Object.values(groupedRecommendations).every((arr) => arr.length === 0) && (
        <div className="text-center py-8">
          <p className="text-green-300 font-semibold mb-2">✓ No recommendations</p>
          <p className="text-gray-400 text-sm">Your resume looks great!</p>
        </div>
      )}
    </div>
  );
}

/**
 * RecommendationCard Sub-Component
 * Displays a single recommendation with suggestions.
 */
function RecommendationCard({ recommendation }: { recommendation: Recommendation }) {
  const severityStyle = {
    critical: 'border-red-700',
    high: 'border-orange-700',
    medium: 'border-yellow-700',
    low: 'border-blue-700',
  };

  return (
    <div
      className={`bg-slate-800 border rounded-lg p-4 space-y-3 ${severityStyle[recommendation.severity]}`}
    >
      {/* Message */}
      <p className="text-sm font-medium text-white">{recommendation.message}</p>

      {/* Example if provided */}
      {recommendation.example && (
        <div className="bg-slate-900 rounded px-3 py-2">
          <p className="text-xs text-gray-400 mb-1">Example:</p>
          <p className="text-xs text-gray-300 italic">{recommendation.example}</p>
        </div>
      )}

      {/* Suggestions if provided */}
      {recommendation.suggestions && recommendation.suggestions.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs text-gray-400 font-semibold">Suggestions:</p>
          <ul className="space-y-1">
            {recommendation.suggestions.map((suggestion, idx) => (
              <li key={idx} className="text-xs text-gray-300 flex gap-2">
                <span className="text-green-400 font-bold">→</span>
                <span>{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
