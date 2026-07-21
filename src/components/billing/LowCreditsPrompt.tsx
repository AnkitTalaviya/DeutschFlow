import { Zap } from 'lucide-react';
import { useCredits } from '../../hooks/useCredits';
import { formatCredits } from '../../lib/billing/creditTypes';
import { cn } from '../../lib/utils';

interface LowCreditsPromptProps {
  feature?: string;
  className?: string;
  onBuyCredits?: () => void;
}

export function LowCreditsPrompt({ feature, className, onBuyCredits }: LowCreditsPromptProps) {
  const { balance } = useCredits();
  const isOut = balance === 0;

  return (
    <div
      className={cn(
        'rounded-[1.5rem] border p-5',
        isOut
          ? 'border-df-rose/25 bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950/20 dark:to-pink-950/20'
          : 'border-df-amber/25 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            'rounded-xl p-2 text-white',
            isOut ? 'bg-df-rose/10' : 'bg-df-amber',
          )}
        >
          <Zap size={16} fill="currentColor" />
        </div>
        <div className="flex-1 space-y-1">
          <p className="text-sm font-black text-df-tx">
            {isOut
              ? feature
                ? `${feature} requires credits`
                : 'No AI credits left'
              : 'Running low on credits'}
          </p>
          <p className="text-xs font-medium leading-relaxed text-df-tx3">
            {isOut
              ? 'Buy a credit pack to unlock AI features.'
              : `You have ${formatCredits(balance)} credits left. Top up to keep your AI features going.`}
          </p>
        </div>
      </div>

      {onBuyCredits && (
        <button
          type="button"
          onClick={onBuyCredits}
          className={cn(
            'mt-4 flex items-center gap-2 rounded-2xl px-4 py-2.5 text-[11px] font-black uppercase tracking-widest text-white transition-colors',
            isOut ? 'bg-df-rose/10 hover:bg-df-rose' : 'bg-df-amber hover:bg-df-amber/10',
          )}
        >
          <Zap size={13} fill="currentColor" />
          Buy Credits
        </button>
      )}
    </div>
  );
}
