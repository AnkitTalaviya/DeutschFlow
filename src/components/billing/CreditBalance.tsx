import { Zap } from 'lucide-react';
import { useCredits } from '../../hooks/useCredits';
import { formatCredits } from '../../lib/billing/creditTypes';
import { cn } from '../../lib/utils';

interface CreditBalanceProps {
  className?: string;
  onClick?: () => void;
}

export function CreditBalance({ className, onClick }: CreditBalanceProps) {
  const { balance, loading } = useCredits();

  if (loading) return null;

  const isLow = balance > 0 && balance < 50;
  const isOut = balance === 0;

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold tracking-wide transition-all active:scale-95',
        isOut
          ? 'border-[rgba(255,122,138,0.3)] bg-[rgba(255,122,138,0.1)] text-[#FF7A8A] hover:bg-[rgba(255,122,138,0.15)]'
          : isLow
            ? 'border-[rgba(255,178,62,0.3)] bg-[rgba(255,178,62,0.1)] text-[#FFB23E] hover:bg-[rgba(255,178,62,0.15)]'
            : 'border-[rgba(255,107,71,0.25)] bg-[rgba(255,107,71,0.1)] text-[#FF6B47] hover:bg-[rgba(255,107,71,0.15)]',
        className,
      )}
    >
      <Zap size={10} fill="currentColor" className="shrink-0" />
      <span>{isOut ? 'Get credits' : `${formatCredits(balance)} credits`}</span>
    </button>
  );
}
