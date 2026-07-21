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
    <div className="rounded-[2rem] border border-df-line p-6 text-center shadow-sm bg-df-s1">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[1.5rem] bg-df-coral/10 text-df-coral dark:text-df-coral">
        <Icon size={28} />
      </div>
      <div className="mt-4 space-y-2">
        <h3 className="text-xl font-black tracking-tight text-df-tx">{title}</h3>
        <p className="text-sm font-medium leading-relaxed text-df-tx3">{description}</p>
      </div>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-5 inline-flex items-center justify-center rounded-2xl bg-df-s1 px-5 py-3 text-[10px] font-black uppercase tracking-widest text-white transition-colors hover:bg-black dark:bg-white dark:text-df-tx dark:hover:bg-df-s2"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
