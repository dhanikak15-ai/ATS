/**
 * LinearProgressBar Component
 * 
 * A clean, horizontal progress indicator with label and percentage display.
 * Used for resume scoring breakdowns across categories.
 * 
 * Props:
 * - label: Category name
 * - current: Current points earned
 * - max: Maximum points possible
 * - color: Progress bar color
 */

interface LinearProgressBarProps {
  label: string;
  current: number;
  max: number;
  color?: string;
}

export default function LinearProgressBar({
  label,
  current,
  max,
  color = '#10B981',
}: LinearProgressBarProps) {
  // Calculate percentage, clamped between 0-100
  const percentage = Math.max(0, Math.min(100, (current / max) * 100));

  return (
    <div className="w-full space-y-2">
      {/* Label row with current/max display */}
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-200">{label}</label>
        <span className="text-xs text-gray-400">
          {current}/{max}
        </span>
      </div>

      {/* Progress bar container */}
      <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden border border-gray-600">
        {/* Animated progress fill */}
        <div
          className="h-full transition-all duration-500 ease-out rounded-full"
          style={{
            width: `${percentage}%`,
            backgroundColor: color,
            boxShadow: `0 0 8px ${color}40`,
          }}
        />
      </div>
    </div>
  );
}
