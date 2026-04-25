import type { LucideIcon } from 'lucide-react';
import { Brain } from 'lucide-react';

interface FlashcardEmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: LucideIcon;
}

export function FlashcardEmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon: Icon = Brain,
}: FlashcardEmptyStateProps) {
  return (
    <div className="rounded-[2rem] border border-slate-100 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[1.5rem] bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
        <Icon size={28} />
      </div>
      <div className="mt-4 space-y-2">
        <h3 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">{title}</h3>
        <p className="text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">{description}</p>
      </div>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-5 inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-[10px] font-black uppercase tracking-widest text-white transition-colors hover:bg-black dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
