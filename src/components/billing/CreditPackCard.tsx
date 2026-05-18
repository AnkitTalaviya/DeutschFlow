import { useState } from 'react';
import { Zap, Star, Loader2 } from 'lucide-react';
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

  return (
    <div
      className={cn(
        'relative flex flex-col rounded-[2rem] border p-6 shadow-sm transition-all',
        pack.popular
          ? 'border-indigo-500 bg-indigo-600 text-white'
          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900',
      )}
    >
      {pack.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-amber-900">
            <Star size={10} fill="currentColor" />
            Best Value
          </span>
        </div>
      )}

      {/* Header */}
      <div className="space-y-1">
        <p
          className={cn(
            'text-[10px] font-black uppercase tracking-widest',
            pack.popular ? 'text-indigo-200' : 'text-indigo-500 dark:text-indigo-400',
          )}
        >
          {pack.persona}
        </p>
        <h3
          className={cn(
            'text-xl font-black',
            pack.popular ? 'text-white' : 'text-slate-900 dark:text-white',
          )}
        >
          {pack.name}
        </h3>

        <div className="flex items-end gap-2 pt-1">
          <span
            className={cn(
              'text-4xl font-black',
              pack.popular ? 'text-white' : 'text-slate-900 dark:text-white',
            )}
          >
            {formatPrice(pack.priceCents)}
          </span>
          <div
            className={cn(
              'mb-1 flex items-center gap-1 text-sm font-bold',
              pack.popular ? 'text-indigo-200' : 'text-slate-400',
            )}
          >
            <Zap size={13} />
            <span>{formatCredits(pack.credits)} credits</span>
          </div>
        </div>

        <p
          className={cn(
            'text-[10px] font-bold',
            pack.popular ? 'text-indigo-300' : 'text-slate-400 dark:text-slate-500',
          )}
        >
          {pricePerCredit(pack)}
        </p>
      </div>

      {/* What you can do */}
      <p
        className={cn(
          'mt-4 flex-1 text-xs font-medium leading-relaxed',
          pack.popular ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400',
        )}
      >
        {pack.monthlyEquivalent}
      </p>

      {/* Buy buttons */}
      <div className="mt-5 space-y-2">
        <button
          type="button"
          onClick={() => void buy('stripe')}
          disabled={loading !== null}
          className={cn(
            'flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-[11px] font-black uppercase tracking-widest transition-colors disabled:opacity-60',
            pack.popular
              ? 'bg-white text-indigo-600 hover:bg-indigo-50'
              : 'bg-indigo-600 text-white hover:bg-indigo-700',
          )}
        >
          {loading === 'stripe' ? (
            <Loader2 size={13} className="animate-spin" />
          ) : (
            'Pay with Card / Revolut'
          )}
        </button>

        <button
          type="button"
          onClick={() => void buy('razorpay')}
          disabled={loading !== null}
          className={cn(
            'flex w-full items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-[11px] font-black uppercase tracking-widest transition-colors disabled:opacity-60',
            pack.popular
              ? 'border-indigo-400 bg-indigo-700 text-indigo-200 hover:bg-indigo-800'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700',
          )}
        >
          {loading === 'razorpay' ? (
            <Loader2 size={13} className="animate-spin" />
          ) : (
            'Pay with UPI'
          )}
        </button>

        {error && (
          <p className="text-center text-[10px] font-bold text-rose-400">{error}</p>
        )}
      </div>
    </div>
  );
}
