import { useState } from 'react';
import { Zap, Loader2, CreditCard, Star } from 'lucide-react';
import { createCreditCheckout } from '../../lib/billing/billingService';
import { formatCredits, formatPrice, pricePerCredit, type CreditPack } from '../../lib/billing/creditTypes';
import { cn } from '../../lib/utils';

interface CreditPackCardProps {
  pack: CreditPack;
}

export function CreditPackCard({ pack }: CreditPackCardProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const buy = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await createCreditCheckout(pack.id, 'stripe', window.location.href);
      sessionStorage.setItem(
        'pending_purchase',
        JSON.stringify({ name: pack.name, credits: pack.credits, priceCents: pack.priceCents }),
      );
      window.location.href = result.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Payment failed. Please try again.');
      setLoading(false);
    }
  };

  const isPopular = pack.popular;

  return (
    <div
      className={cn(
        'relative flex flex-col overflow-hidden rounded-[1.25rem] border p-5 transition-all',
        isPopular
          ? 'border-[rgba(255,107,71,0.4)] bg-[rgba(255,107,71,0.08)]'
          : 'border-df-line-soft bg-df-s1 hover:border-df-line',
      )}
    >
      {isPopular && (
        <div className="absolute right-4 top-4">
          <span className="flex items-center gap-1 rounded-full bg-[#FF6B47] px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wide text-white">
            <Star size={7} fill="currentColor" />
            Best Value
          </span>
        </div>
      )}

      {/* Persona label + pack name */}
      <div className="mb-4 min-w-0 pr-20">
        <p className={cn(
          'mb-0.5 text-[9px] font-bold uppercase tracking-widest',
          isPopular ? 'text-[#FF6B47]' : 'text-df-tx4',
        )}>
          {pack.persona}
        </p>
        <h3 className="text-xl font-black tracking-tight text-df-tx">
          {pack.name}
        </h3>
      </div>

      {/* Price + credit count */}
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-black text-df-tx">
          {formatPrice(pack.priceCents)}
        </span>
        <span className={cn(
          'flex items-center gap-0.5 text-sm font-bold',
          isPopular ? 'text-[#FF6B47]' : 'text-df-tx3',
        )}>
          <Zap size={11} fill="currentColor" />
          {formatCredits(pack.credits)}
        </span>
      </div>

      <p className={cn(
        'mt-0.5 text-[10px] font-medium',
        isPopular ? 'text-[#FF6B47]' : 'text-df-tx4',
      )}>
        {pricePerCredit(pack)}
      </p>

      {/* Description */}
      <p className="mt-3 flex-1 text-[11px] font-medium leading-relaxed text-df-tx3 line-clamp-3">
        {pack.monthlyEquivalent}
      </p>

      {/* CTA */}
      <div className="mt-5">
        <button
          type="button"
          onClick={() => void buy()}
          disabled={loading}
          className={cn(
            'flex w-full items-center justify-center gap-2 rounded-xl py-3 text-[12px] font-black tracking-wide transition-all active:scale-[0.98] disabled:opacity-50',
            isPopular
              ? 'bg-[#FF6B47] text-white hover:bg-[#C95237] shadow-[0_4px_20px_rgba(255,107,71,0.35)]'
              : 'border border-[rgba(255,107,71,0.3)] bg-[rgba(255,107,71,0.08)] text-[#FF6B47] hover:bg-[rgba(255,107,71,0.14)]',
          )}
        >
          {loading ? (
            <Loader2 size={13} className="animate-spin" />
          ) : (
            <>
              <CreditCard size={13} />
              Buy with Card
            </>
          )}
        </button>

        {error && (
          <p className="mt-2 text-center text-[10px] font-bold text-[#FF7A8A] line-clamp-2">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
