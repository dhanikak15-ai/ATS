/**
 * RadialProgress Component
 * 
 * A visually engaging circular progress indicator displaying resume scores.
 * Shows percentage completion with smooth SVG animation and centered text display.
 * 
 * Props:
 * - percentage: 0-100 score value
 * - size: Circle diameter in pixels
 * - strokeWidth: Thickness of progress ring
 * - color: Accent color for completed portion
 */

'use client';

interface RadialProgressProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
}

export default function RadialProgress({
  percentage,
  size = 200,
  strokeWidth = 8,
  color = '#10B981', // Emerald green
  label = 'Overall Score',
}: RadialProgressProps) {
  // Clamp percentage between 0 and 100
  const clampedPercentage = Math.max(0, Math.min(100, percentage));

  // Calculate SVG circle dimensions
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clampedPercentage / 100) * circumference;

  // Center coordinates
  const center = size / 2;

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative" style={{ width: size, height: size }}>
        {/* SVG circular progress */}
        <svg width={size} height={size} className="absolute inset-0 transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth={strokeWidth}
          />

          {/* Progress circle */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-500 ease-out"
          />
        </svg>

        {/* Center text display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-5xl font-bold text-white">{Math.round(clampedPercentage)}</div>
          <div className="text-sm text-gray-400 mt-1">out of 100</div>
        </div>
      </div>

      {/* Label below circle */}
      {label && <p className="text-sm text-gray-300 mt-4">{label}</p>}
    </div>
  );
}
