import { Bot, Link2 } from 'lucide-react';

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
  eyebrow = 'Gemini Key Required',
}: AIRestrictedNoticeProps) {
  return (
    <div
      className={cn(
        'w-full rounded-2xl border border-dashed border-[rgba(201,162,78,0.30)] bg-[rgba(201,162,78,0.06)] p-6 text-left dark:border-[rgba(201,162,78,0.20)] dark:bg-[rgba(201,162,78,0.08)]',
        className,
      )}
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[rgba(201,162,78,0.30)] text-[#C9A24E]">
          <Bot size={20} />
        </div>

        <div className="flex-1 space-y-3">
          <div className="space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#C9A24E]">
              {eyebrow}
            </p>
            <h3 className="font-serif text-lg font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">{title}</h3>
            <p className="text-sm font-medium leading-relaxed text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)]">{description}</p>
            <p className="text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{reason}</p>
          </div>

          {ctaLabel && onCta && (
            <button
              onClick={onCta}
              className="inline-flex items-center gap-2 rounded-full bg-[#0E2547] px-4 py-3 text-xs font-bold uppercase tracking-widest text-[#FAF6EC] transition-all hover:opacity-90 dark:bg-[#C9A24E] dark:text-[#0E2547]"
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
