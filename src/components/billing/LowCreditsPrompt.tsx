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
          ? 'border-rose-100 bg-gradient-to-br from-rose-50 to-pink-50 dark:border-rose-900/30 dark:from-rose-950/20 dark:to-pink-950/20'
          : 'border-amber-100 bg-gradient-to-br from-amber-50 to-orange-50 dark:border-amber-900/30 dark:from-amber-950/20 dark:to-orange-950/20',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            'rounded-xl p-2 text-white',
            isOut ? 'bg-rose-500' : 'bg-amber-500',
          )}
        >
          <Zap size={16} fill="currentColor" />
        </div>
        <div className="flex-1 space-y-1">
          <p className="text-sm font-black text-slate-900 dark:text-white">
            {isOut
              ? feature
                ? `${feature} requires credits`
                : 'No AI credits left'
              : 'Running low on credits'}
          </p>
          <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            {isOut
              ? 'Buy a credit pack to use AI features. New accounts get 50 free starter credits.'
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
            isOut ? 'bg-rose-500 hover:bg-rose-600' : 'bg-amber-500 hover:bg-amber-600',
          )}
        >
          <Zap size={13} fill="currentColor" />
          Buy Credits
        </button>
      )}
    </div>
  );
}
