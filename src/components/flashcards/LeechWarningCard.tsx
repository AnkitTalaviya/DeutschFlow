import { AlertTriangle } from 'lucide-react';

import type { SRSItem } from '../../types';

interface LeechWarningCardProps {
  item: SRSItem;
  onSuspend: (item: SRSItem) => void;
  onDismiss: () => void;
}

export function LeechWarningCard({ item, onSuspend, onDismiss }: LeechWarningCardProps) {
  return (
    <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547]">
      <div className="flex items-start gap-3">
        <div className="shrink-0 rounded-full border border-[#C9A24E]/30 w-9 h-9 flex items-center justify-center text-[#C9A24E]">
          <AlertTriangle size={18} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#C9A24E]">
            Leech card
          </p>
          <p className="mt-0.5 text-sm font-semibold text-[#0E2547] dark:text-[#FAF6EC]">
            <span className="font-black">{item.word}</span> has lapsed {item.lapseCount ?? 0}+ times.
          </p>
          <p className="mt-1 text-xs text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
            Consider suspending it and reviewing the concept separately.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              onClick={() => onSuspend(item)}
              className="rounded-full bg-[#0E2547] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547]"
            >
              Suspend card
            </button>
            <button
              onClick={onDismiss}
              className="rounded-full border border-[rgba(14,37,71,0.10)] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
            >
              Keep studying
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
