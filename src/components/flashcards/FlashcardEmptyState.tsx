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
    <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] p-8 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[rgba(201,162,78,0.14)] text-[#C9A24E] mb-4">
        <Icon size={26} />
      </div>
      <div className="space-y-2">
        <h3 className="font-serif text-xl font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">{title}</h3>
        <p className="text-sm font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{description}</p>
      </div>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-[#0E2547] dark:bg-[#C9A24E] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.08em] text-[#FAF6EC] dark:text-[#0E2547] transition-colors hover:opacity-90 active:scale-[0.98]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
