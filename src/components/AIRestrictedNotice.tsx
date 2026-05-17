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
        'w-full rounded-3xl border border-dashed border-indigo-200 bg-indigo-50/70 p-6 text-left shadow-sm backdrop-blur-sm dark:border-indigo-900/50 dark:bg-indigo-950/20',
        className,
      )}
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400">
          <Bot size={20} />
        </div>

        <div className="flex-1 space-y-3">
          <div className="space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-300">
              {resolvedEyebrow}
            </p>
            <h3 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">{title}</h3>
            <p className="text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{reason}</p>
          </div>

          {ctaLabel && onCta && (
            <button
              onClick={onCta}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-black dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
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
