interface ProgressBarProps {
  completed: number;
  total: number;
}

export default function ProgressBar({ completed, total }: ProgressBarProps) {
  const percentage = total > 0 ? (completed / total) * 100 : 0;

  return (
    <div className="w-full h-4 bg-gray-300 dark:bg-gray-700 rounded-full mt-2">
      <div
        className="h-4 bg-blue-600 rounded-full transition-all"
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
}
