import { cn } from '../../lib/utils';

interface ProgressBarProps {
  value: number;
  className?: string;
  barClassName?: string;
}

export function ProgressBar({ value, className, barClassName }: ProgressBarProps) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div className={cn('h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800', className)}>
      <div
        className={cn('h-full rounded-full bg-emerald-500 transition-all duration-500', barClassName)}
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}

