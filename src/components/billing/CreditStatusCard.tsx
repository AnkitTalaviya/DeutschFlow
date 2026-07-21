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
        <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">
          AI Credits
        </p>
        <div className="animate-pulse rounded-[2rem] border border-df-line p-6 bg-df-s1">
          <div className="h-4 w-32 rounded-full bg-df-s2" />
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-3">
      <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">
        AI Credits
      </p>

      <div className="space-y-4 rounded-[2rem] border border-df-line p-6 shadow-sm bg-df-s1">
        <div className="flex items-start gap-3">
          <div
            className={cn(
              'rounded-2xl p-3',
              isOut
                ? 'bg-df-rose/10 text-df-rose dark:text-df-rose'
                : isLow
                  ? 'bg-df-amber/10 text-df-amber dark:text-df-amber'
                  : 'bg-df-coral/10 text-df-coral dark:text-df-coral',
            )}
          >
            <Zap size={18} fill="currentColor" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-black text-df-tx">
              {isOut
                ? 'No Credits'
                : `${formatCredits(balance)} Credits`}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-df-tx3">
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
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-df-coral px-4 py-3 text-[11px] font-black uppercase tracking-widest text-white shadow-sm transition-colors hover:bg-df-coral-dim"
        >
          <ShoppingCart size={13} />
          Buy Credits
        </button>
      </div>
    </section>
  );
}
