import { Zap } from 'lucide-react';
import { useCredits } from '../../hooks/useCredits';
import { formatCredits } from '../../lib/billing/creditTypes';
import { cn } from '../../lib/utils';

interface CreditBalanceProps {
  className?: string;
  onClick?: () => void;
}

export function CreditBalance({ className, onClick }: CreditBalanceProps) {
  const { balance, loading, hasCredits } = useCredits();

  if (loading) return null;

  const isLow = balance > 0 && balance < 50;
  const isOut = balance === 0;

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex items-center gap-1.5 rounded-2xl border px-3 py-1.5 text-[11px] font-black uppercase tracking-widest transition-colors',
        isOut
          ? 'border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 dark:border-rose-900/40 dark:bg-rose-950/20 dark:text-rose-400'
          : isLow
            ? 'border-amber-200 bg-amber-50 text-amber-600 hover:bg-amber-100 dark:border-amber-900/40 dark:bg-amber-950/20 dark:text-amber-400'
            : 'border-indigo-200 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:border-indigo-900/40 dark:bg-indigo-950/20 dark:text-indigo-400',
        className,
      )}
    >
      <Zap size={11} fill="currentColor" />
      {isOut ? 'No credits' : `${formatCredits(balance)} credits`}
    </button>
  );
}
