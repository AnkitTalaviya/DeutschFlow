import { AlertTriangle } from 'lucide-react';

import type { SRSItem } from '../../types';

interface LeechWarningCardProps {
  item: SRSItem;
  onSuspend: (item: SRSItem) => void;
  onDismiss: () => void;
}

export function LeechWarningCard({ item, onSuspend, onDismiss }: LeechWarningCardProps) {
  return (
    <div className="rounded-[1.5rem] border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
      <div className="flex items-start gap-3">
        <div className="shrink-0 rounded-xl bg-amber-100 p-2 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400">
          <AlertTriangle size={18} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-amber-700 dark:text-amber-400">
            Leech card
          </p>
          <p className="mt-0.5 text-sm font-semibold text-amber-900 dark:text-amber-200">
            <span className="font-black">{item.word}</span> has lapsed {item.lapseCount ?? 0}+ times.
          </p>
          <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">
            Consider suspending it and reviewing the concept separately.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              onClick={() => onSuspend(item)}
              className="rounded-full bg-amber-600 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-white"
            >
              Suspend card
            </button>
            <button
              onClick={onDismiss}
              className="rounded-full border border-amber-300 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-amber-700 dark:border-amber-700 dark:text-amber-400"
            >
              Keep studying
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
