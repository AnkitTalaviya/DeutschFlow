import { Key, Sparkles } from 'lucide-react';
import { useEntitlements } from '../../hooks/useEntitlements';
import { useAIProvider } from '../../hooks/useAIProvider';
import { cn } from '../../lib/utils';

interface ApiAccessChoiceProps {
  onAddKey?: () => void;
  onViewPricing?: () => void;
  className?: string;
}

export function ApiAccessChoice({ onAddKey, onViewPricing, className }: ApiAccessChoiceProps) {
  const { hasBYOKey, hasPaidPlan } = useEntitlements();
  const { openSetup } = useAIProvider();

  const handleAddKey = () => {
    if (onAddKey) {
      onAddKey();
    } else {
      openSetup('manual');
    }
  };

  return (
    <div className={cn('grid gap-3 sm:grid-cols-2', className)}>
      <button
        type="button"
        onClick={handleAddKey}
        className={cn(
          'flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors',
          hasBYOKey
            ? 'border-[#C9A24E] bg-[rgba(201,162,78,0.08)] dark:bg-[rgba(201,162,78,0.12)]'
            : 'border-[rgba(14,37,71,0.10)] bg-white hover:border-[#C9A24E]/40 dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)]',
        )}
      >
        <div className={cn(
          'flex h-9 w-9 items-center justify-center rounded-full border',
          hasBYOKey
            ? 'border-[rgba(201,162,78,0.30)] text-[#C9A24E]'
            : 'border-[rgba(14,37,71,0.10)] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]',
        )}>
          <Key size={15} />
        </div>
        <div className="flex-1">
          <p className={cn('text-xs font-bold', hasBYOKey ? 'text-[#C9A24E]' : 'text-[#0E2547] dark:text-[#FAF6EC]')}>
            BYO Gemini Key
            {hasBYOKey && <span className="ml-2 text-[#3B7A4D]">✓ Active</span>}
          </p>
          <p className="mt-0.5 text-[10px] font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
            Unlimited AI, free. Requires your own Google AI Studio API key.
          </p>
        </div>
      </button>

      <button
        type="button"
        onClick={onViewPricing}
        className={cn(
          'flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors',
          hasPaidPlan
            ? 'border-[#C9A24E] bg-[rgba(201,162,78,0.08)] dark:bg-[rgba(201,162,78,0.12)]'
            : 'border-[rgba(14,37,71,0.10)] bg-white hover:border-[#C9A24E]/40 dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)]',
        )}
      >
        <div className={cn(
          'flex h-9 w-9 items-center justify-center rounded-full border',
          hasPaidPlan
            ? 'border-[rgba(201,162,78,0.30)] text-[#C9A24E]'
            : 'border-[rgba(14,37,71,0.10)] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]',
        )}>
          <Sparkles size={15} />
        </div>
        <div className="flex-1">
          <p className={cn('text-xs font-bold', hasPaidPlan ? 'text-[#C9A24E]' : 'text-[#0E2547] dark:text-[#FAF6EC]')}>
            DeutschFlow Pro
            {hasPaidPlan && <span className="ml-2 text-[#3B7A4D]">✓ Active</span>}
          </p>
          <p className="mt-0.5 text-[10px] font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
            500 AI requests/month. No key required. $7.99/mo.
          </p>
        </div>
      </button>
    </div>
  );
}
