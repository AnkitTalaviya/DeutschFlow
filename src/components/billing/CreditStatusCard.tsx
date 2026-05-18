import { Zap, ShoppingCart } from 'lucide-react';
import { useCredits } from '../../hooks/useCredits';
import { formatCredits } from '../../lib/billing/creditTypes';
import { cn } from '../../lib/utils';

interface CreditStatusCardProps {
  onBuyCredits?: () => void;
}

export function CreditStatusCard({ onBuyCredits }: CreditStatusCardProps) {
  const { balance, loading, hasCredits } = useCredits();

  const isLow = hasCredits && balance < 50;
  const isOut = balance === 0;

  if (loading) {
    return (
      <section className="space-y-3">
        <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
          AI Credits
        </p>
        <div className="animate-pulse rounded-[2rem] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="h-4 w-32 rounded-full bg-slate-100 dark:bg-slate-800" />
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-3">
      <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
        AI Credits
      </p>

      <div className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <div
            className={cn(
              'rounded-2xl p-3',
              isOut
                ? 'bg-rose-50 text-rose-500 dark:bg-rose-950/30 dark:text-rose-400'
                : isLow
                  ? 'bg-amber-50 text-amber-500 dark:bg-amber-950/30 dark:text-amber-400'
                  : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400',
            )}
          >
            <Zap size={18} fill="currentColor" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-black text-slate-900 dark:text-white">
              {isOut
                ? 'No Credits'
                : `${formatCredits(balance)} Credits`}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              {isOut
                ? 'Buy a credit pack to unlock all AI features.'
                : isLow
                  ? 'Running low — top up to keep the AI features going.'
                  : 'Credits are consumed per AI action. How long they last depends on how you use the app.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onBuyCredits}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-4 py-3 text-[11px] font-black uppercase tracking-widest text-white shadow-sm transition-colors hover:bg-indigo-700"
        >
          <ShoppingCart size={13} />
          Buy Credits
        </button>
      </div>
    </section>
  );
}
