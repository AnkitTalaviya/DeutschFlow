import { cn } from '../../lib/utils';

interface UsageMeterProps {
  used: number;
  limit: number;
  className?: string;
}

export function UsageMeter({ used, limit, className }: UsageMeterProps) {
  const percent = limit > 0 ? Math.min(100, (used / limit) * 100) : 0;
  const isHigh = percent >= 80;
  const isCritical = percent >= 95;

  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex items-center justify-between text-xs font-bold">
        <span className="text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">AI requests this month</span>
        <span
          className={cn(
            isCritical
              ? 'text-[#B3232A]'
              : isHigh
                ? 'text-[#C9A24E]'
                : 'text-[#0E2547] dark:text-[#FAF6EC]',
          )}
        >
          {used} / {limit}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-[rgba(14,37,71,0.10)] dark:bg-[rgba(250,246,236,0.10)]">
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500',
            isCritical
              ? 'bg-[#B3232A]'
              : isHigh
                ? 'bg-[#C9A24E]'
                : 'bg-[#3B7A4D]',
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
      {isCritical && (
        <p className="text-[10px] font-bold text-[#B3232A]">
          Almost at your monthly limit — consider upgrading to Pro Annual for more.
        </p>
      )}
    </div>
  );
}
