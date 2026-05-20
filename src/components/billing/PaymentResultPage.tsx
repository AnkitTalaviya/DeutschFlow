import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, Zap, ArrowLeft, RefreshCw } from 'lucide-react';
import { useCredits } from '../../hooks/useCredits';
import { billingApi } from '../../lib/api/index';
import { formatCredits, formatPrice } from '../../lib/billing/creditTypes';

interface PendingPurchase {
  name: string;
  credits: number;
  priceCents: number;
}

interface PaymentResultPageProps {
  result: 'success' | 'cancelled';
  onViewCredits: () => void;
  onTryAgain: () => void;
}

export function PaymentResultPage({ result, onViewCredits, onTryAgain }: PaymentResultPageProps) {
  const { balance, loading, refresh } = useCredits();
  const [purchase, setPurchase] = useState<PendingPurchase | null>(null);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem('pending_purchase');
    if (raw) {
      try { setPurchase(JSON.parse(raw) as PendingPurchase); } catch { /* ignore */ }
    }
    if (result !== 'success') return;

    sessionStorage.removeItem('pending_purchase');

    // Read the session_id Stripe embeds in the success URL
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get('session_id');

    if (sessionId) {
      setVerifying(true);
      billingApi.verifyCheckout(sessionId)
        .then(() => refresh())
        .catch(() => refresh())  // always refresh even on verify error
        .finally(() => setVerifying(false));
    } else {
      // Fallback: no session_id (old links / direct nav) — just refresh
      void refresh();
    }
  }, [result, refresh]);

  const isSuccess = result === 'success';

  return (
    <div className="flex min-h-[80dvh] flex-col items-center justify-center px-6 py-12 text-center">

      {/* Icon */}
      <div className={`mb-6 flex h-24 w-24 items-center justify-center rounded-[2rem] shadow-lg ${
        isSuccess ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'
      }`}>
        {isSuccess
          ? <CheckCircle2 size={48} className="text-white" strokeWidth={1.5} />
          : <XCircle size={48} className="text-slate-400 dark:text-slate-500" strokeWidth={1.5} />
        }
      </div>

      {/* Heading */}
      <h1 className={`text-3xl font-black tracking-tight ${
        isSuccess ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'
      }`}>
        {isSuccess ? 'Payment Successful!' : 'Payment Cancelled'}
      </h1>

      {/* Subtitle */}
      <p className="mt-2 max-w-xs text-sm font-medium text-slate-500 dark:text-slate-400">
        {isSuccess
          ? 'Your credits have been added and are ready to use.'
          : 'No charge was made. Your credits remain unchanged.'}
      </p>

      {/* Pack details — success only */}
      {isSuccess && purchase && (
        <div className="mt-6 w-full max-w-xs rounded-2xl border border-emerald-100 bg-emerald-50 p-4 dark:border-emerald-900/30 dark:bg-emerald-950/20">
          <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            You purchased
          </p>
          <p className="mt-1 text-2xl font-black text-slate-900 dark:text-white">
            {purchase.name}
          </p>
          <div className="mt-2 flex items-center justify-center gap-3">
            <span className="flex items-center gap-1 text-sm font-bold text-emerald-600 dark:text-emerald-400">
              <Zap size={13} fill="currentColor" />
              {formatCredits(purchase.credits)} credits
            </span>
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <span className="text-sm font-bold text-slate-500 dark:text-slate-400">
              {formatPrice(purchase.priceCents)}
            </span>
          </div>
        </div>
      )}

      {/* Current balance — success only */}
      {isSuccess && (
        <div className="mt-4 w-full max-w-xs rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-violet-50 p-4 dark:border-indigo-900/30 dark:from-indigo-950/20 dark:to-violet-950/20">
          <div className="flex items-center justify-between">
            <div className="text-left">
              <p className="text-[10px] font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
                New Balance
              </p>
              {loading || verifying ? (
                <div className="mt-1 flex items-center gap-2">
                  <div className="h-8 w-28 animate-pulse rounded-lg bg-indigo-100 dark:bg-indigo-900/40" />
                  <span className="text-[10px] font-bold text-indigo-400 dark:text-indigo-500">Confirming…</span>
                </div>
              ) : (
                <p className="mt-1 flex items-baseline gap-1.5 text-2xl font-black text-slate-900 dark:text-white">
                  {formatCredits(balance)}
                  <span className="text-sm font-bold text-slate-400">credits</span>
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => void refresh()}
              className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-indigo-100 hover:text-indigo-600 dark:hover:bg-indigo-900/40"
            >
              <RefreshCw size={15} />
            </button>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="mt-8 flex w-full max-w-xs flex-col gap-3">
        {isSuccess ? (
          <button
            type="button"
            onClick={onViewCredits}
            className="w-full rounded-2xl bg-indigo-600 px-6 py-3.5 text-sm font-black text-white transition-colors hover:bg-indigo-700"
          >
            View My Credits
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={onTryAgain}
              className="w-full rounded-2xl bg-indigo-600 px-6 py-3.5 text-sm font-black text-white transition-colors hover:bg-indigo-700"
            >
              Try Again
            </button>
            <button
              type="button"
              onClick={onViewCredits}
              className="flex items-center justify-center gap-2 text-[11px] font-black uppercase tracking-widest text-slate-400 transition-colors hover:text-slate-600 dark:hover:text-slate-300"
            >
              <ArrowLeft size={13} />
              Back to Credits
            </button>
          </>
        )}
      </div>
    </div>
  );
}
