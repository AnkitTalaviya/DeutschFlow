import { useState } from 'react';
import { Zap, Star, Loader2, CreditCard, Smartphone } from 'lucide-react';
import { createCreditCheckout } from '../../lib/billing/billingService';
import { formatCredits, formatPrice, pricePerCredit, type CreditPack } from '../../lib/billing/creditTypes';
import { useCredits } from '../../hooks/useCredits';
import { cn } from '../../lib/utils';

interface CreditPackCardProps {
  pack: CreditPack;
  onRazorpayPending: (
    orderId: string,
    amount: number,
    currency: string,
    key: string,
    packName: string,
  ) => void;
}

export function CreditPackCard({ pack, onRazorpayPending }: CreditPackCardProps) {
  const { refresh } = useCredits();
  const [loading, setLoading] = useState<'stripe' | 'razorpay' | null>(null);
  const [error, setError] = useState<string | null>(null);

  const buy = async (provider: 'stripe' | 'razorpay') => {
    setLoading(provider);
    setError(null);
    try {
      const returnUrl = window.location.href;
      const result = await createCreditCheckout(pack.id, provider, returnUrl);
      if (result.provider === 'stripe') {
        window.location.href = result.url;
      } else {
        onRazorpayPending(result.orderId, result.amount, result.currency, result.key, result.name);
        setLoading(null);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Payment failed. Please try again.');
      setLoading(null);
    }
  };

  const isPopular = pack.popular;

  return (
    <div
      className={cn(
        'relative flex flex-col overflow-hidden rounded-2xl border p-4 shadow-sm transition-all',
        isPopular
          ? 'border-indigo-500 bg-indigo-600 text-white'
          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900',
      )}
    >
      {/* Best Value badge */}
      {isPopular && (
        <div className="absolute right-3 top-3">
          <span className="flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wide text-amber-900">
            <Star size={8} fill="currentColor" />
            Best Value
          </span>
        </div>
      )}

      {/* Top row: persona + name */}
      <div className="mb-3 min-w-0 pr-16">
        <p className={cn(
          'truncate text-[9px] font-black uppercase tracking-wider',
          isPopular ? 'text-indigo-200' : 'text-indigo-500 dark:text-indigo-400',
        )}>
          {pack.persona}
        </p>
        <h3 className={cn(
          'text-lg font-black leading-tight',
          isPopular ? 'text-white' : 'text-slate-900 dark:text-white',
        )}>
          {pack.name}
        </h3>
      </div>

      {/* Price row */}
      <div className="flex items-baseline gap-2">
        <span className={cn(
          'text-3xl font-black',
          isPopular ? 'text-white' : 'text-slate-900 dark:text-white',
        )}>
          {formatPrice(pack.priceCents)}
        </span>
        <span className={cn(
          'flex items-center gap-0.5 text-sm font-bold',
          isPopular ? 'text-indigo-200' : 'text-slate-400',
        )}>
          <Zap size={12} fill="currentColor" />
          {formatCredits(pack.credits)}
        </span>
      </div>
      <p className={cn(
        'mt-0.5 text-[10px] font-medium',
        isPopular ? 'text-indigo-300' : 'text-slate-400 dark:text-slate-500',
      )}>
        {pricePerCredit(pack)}
      </p>

      {/* Description */}
      <p className={cn(
        'mt-3 flex-1 line-clamp-3 text-[11px] font-medium leading-relaxed',
        isPopular ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400',
      )}>
        {pack.monthlyEquivalent}
      </p>

      {/* Buy buttons */}
      <div className="mt-4 space-y-2">
        <button
          type="button"
          onClick={() => void buy('stripe')}
          disabled={loading !== null}
          className={cn(
            'flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-[11px] font-black tracking-wide transition-colors disabled:opacity-60',
            isPopular
              ? 'bg-white text-indigo-600 hover:bg-indigo-50'
              : 'bg-indigo-600 text-white hover:bg-indigo-700',
          )}
        >
          {loading === 'stripe' ? (
            <Loader2 size={12} className="animate-spin" />
          ) : (
            <>
              <CreditCard size={12} />
              Card · Revolut
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => void buy('razorpay')}
          disabled={loading !== null}
          className={cn(
            'flex w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-[11px] font-black tracking-wide transition-colors disabled:opacity-60',
            isPopular
              ? 'border-indigo-400 bg-indigo-700 text-indigo-200 hover:bg-indigo-800'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700',
          )}
        >
          {loading === 'razorpay' ? (
            <Loader2 size={12} className="animate-spin" />
          ) : (
            <>
              <Smartphone size={12} />
              UPI
            </>
          )}
        </button>

        {error && (
          <p className="line-clamp-2 text-center text-[10px] font-bold text-rose-400">{error}</p>
        )}
      </div>
    </div>
  );
}
