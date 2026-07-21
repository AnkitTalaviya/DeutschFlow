import { Bot, Link2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { cn } from '../lib/utils';

interface AIRestrictedNoticeProps {
  title: string;
  description: string;
  reason: string;
  ctaLabel?: string;
  onCta?: () => void;
  className?: string;
  eyebrow?: string;
}

export function AIRestrictedNotice({
  title,
  description,
  reason,
  ctaLabel,
  onCta,
  className,
  eyebrow,
}: AIRestrictedNoticeProps) {
  const { t } = useTranslation();
  const resolvedEyebrow = eyebrow ?? t('settings.geminiKeyRequired');
  return (
    <div
      className={cn(
        'w-full rounded-3xl border border-dashed border-df-coral/25 bg-df-coral/10 p-6 text-left shadow-sm backdrop-blur-sm',
        className,
      )}
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-df-coral shadow-sm bg-df-s1 dark:text-df-coral">
          <Bot size={20} />
        </div>

        <div className="flex-1 space-y-3">
          <div className="space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-widest text-df-coral dark:text-df-coral">
              {resolvedEyebrow}
            </p>
            <h3 className="text-lg font-black tracking-tight text-df-tx">{title}</h3>
            <p className="text-sm font-medium leading-relaxed text-df-tx2">{description}</p>
            <p className="text-xs font-medium text-df-tx3">{reason}</p>
          </div>

          {ctaLabel && onCta && (
            <button
              onClick={onCta}
              className="inline-flex items-center gap-2 rounded-2xl bg-df-s1 px-4 py-3 text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-black dark:bg-white dark:text-df-tx dark:hover:bg-df-s2"
            >
              <Link2 size={14} />
              <span>{ctaLabel}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
