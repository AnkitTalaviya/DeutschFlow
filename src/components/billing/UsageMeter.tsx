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
  const isHigh     = percent >= 80;
  const isCritical = percent >= 95;

  const trackColor = isCritical
    ? 'bg-[#FF7A8A]'
    : isHigh
      ? 'bg-[#FFB23E]'
      : 'bg-[#FF6B47]';

  const labelColor = isCritical
    ? 'text-[#FF7A8A]'
    : isHigh
      ? 'text-[#FFB23E]'
      : 'text-df-tx3';

  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-df-tx3">
          {t('billing.aiRequestsThisMonth')}
        </span>
        <span className={cn('text-[11px] font-bold tabular-nums', labelColor)}>
          {used} / {limit}
        </span>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-df-line-soft">
        <div
          className={cn('h-full rounded-full transition-all duration-500', trackColor)}
          style={{ width: `${percent}%` }}
        />
      </div>

      {isCritical && (
        <p className="text-[10px] font-semibold text-[#FF7A8A]">
          {t('billing.nearLimit')}
        </p>
      )}
    </div>
  );
}
