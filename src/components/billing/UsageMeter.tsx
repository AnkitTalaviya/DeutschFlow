import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';

interface UsageMeterProps {
  used: number;
  limit: number;
  className?: string;
}

export function UsageMeter({ used, limit, className }: UsageMeterProps) {
  const { t } = useTranslation();
  const percent = limit > 0 ? Math.min(100, (used / limit) * 100) : 0;
  const isHigh = percent >= 80;
  const isCritical = percent >= 95;

  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex items-center justify-between text-xs font-bold">
        <span className="text-slate-500 dark:text-slate-400">{t('billing.aiRequestsThisMonth')}</span>
        <span
          className={cn(
            isCritical
              ? 'text-rose-600 dark:text-rose-400'
              : isHigh
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-slate-700 dark:text-slate-200',
          )}
        >
          {used} / {limit}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500',
            isCritical
              ? 'bg-rose-500'
              : isHigh
                ? 'bg-amber-500'
                : 'bg-indigo-500',
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
      {isCritical && (
        <p className="text-[10px] font-bold text-rose-500 dark:text-rose-400">
          {t('billing.nearLimit')}
        </p>
      )}
    </div>
  );
}
