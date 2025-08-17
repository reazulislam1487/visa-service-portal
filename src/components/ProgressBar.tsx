interface ProgressBarProps {
  completed: number;
  total: number;
}

export default function ProgressBar({ completed, total }: ProgressBarProps) {
  // Clamp percentage between 0 and 100
  const percentage = Math.min(Math.max((completed / total) * 100, 0), 100);

  return (
    <div className="w-full h-5 bg-gray-200 dark:bg-gray-700 rounded-full mt-3 shadow-inner overflow-hidden">
      <div
        className="h-5 bg-blue-600 dark:bg-blue-500 rounded-full transition-all duration-500 ease-in-out"
        style={{ width: `${percentage}%` } as React.CSSProperties} // ✅ Fixed TypeScript error
      ></div>
    </div>
  );
}
