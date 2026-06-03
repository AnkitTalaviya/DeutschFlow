import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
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
  sessionId: string | null;
  onViewCredits: () => void;
  onTryAgain: () => void;
}

export function PaymentResultPage({ result, sessionId, onViewCredits, onTryAgain }: PaymentResultPageProps) {
  const { t } = useTranslation();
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

    if (sessionId) {
      setVerifying(true);
      billingApi.verifyCheckout(sessionId)
        .then(() => refresh())
        .catch(() => refresh())
        .finally(() => setVerifying(false));
    } else {
      void refresh();
    }
  }, [result, sessionId, refresh]);

  const isSuccess = result === 'success';

  return (
    <div className="flex min-h-[80dvh] flex-col items-center justify-center px-6 py-12 text-center">

      {/* Icon */}
      <div className={`mb-6 flex h-24 w-24 items-center justify-center rounded-[2rem] ${
        isSuccess
          ? 'bg-[#6BE2B5] shadow-[0_4px_24px_rgba(107,226,181,0.35)]'
          : 'bg-df-s3'
      }`}>
        {isSuccess
          ? <CheckCircle2 size={48} className="text-[#0B0B0F]" strokeWidth={1.5} />
          : <XCircle size={48} className="text-df-tx4" strokeWidth={1.5} />
        }
      </div>

      {/* Heading */}
      <h1 className={`text-3xl font-black tracking-tight ${
        isSuccess ? 'text-df-tx' : 'text-df-tx3'
      }`}>
        {isSuccess ? t('billing.paymentSuccess') : t('billing.paymentCancelled')}
      </h1>

      {/* Subtitle */}
      <p className="mt-2 max-w-xs text-sm font-medium text-df-tx3">
        {isSuccess ? t('billing.paymentSuccessDesc') : t('billing.paymentCancelledDesc')}
      </p>

      {/* Pack details — success only */}
      {isSuccess && purchase && (
        <div className="mt-6 w-full max-w-xs rounded-2xl border border-[rgba(107,226,181,0.2)] bg-[rgba(107,226,181,0.06)] p-4">
          <p className="text-[10px] font-black uppercase tracking-widest text-[#6BE2B5]">
            {t('billing.youPurchased')}
          </p>
          <p className="mt-1 text-2xl font-black text-df-tx">
            {purchase.name}
          </p>
          <div className="mt-2 flex items-center justify-center gap-3">
            <span className="flex items-center gap-1 text-sm font-bold text-[#6BE2B5]">
              <Zap size={13} fill="currentColor" />
              {formatCredits(purchase.credits)} {t('billing.creditsSuffix')}
            </span>
            <span className="text-df-tx5">·</span>
            <span className="text-sm font-bold text-df-tx3">
              {formatPrice(purchase.priceCents)}
            </span>
          </div>
        </div>
      )}

      {/* Current balance — success only */}
      {isSuccess && (
        <div className="mt-4 w-full max-w-xs rounded-2xl border border-df-line-soft bg-df-s1 p-4">
          <div className="flex items-center justify-between">
            <div className="text-left">
              <p className="text-[10px] font-black uppercase tracking-widest text-[#FF6B47]">
                {t('billing.newBalance')}
              </p>
              {loading || verifying ? (
                <div className="mt-1 flex items-center gap-2">
                  <div className="h-8 w-28 animate-pulse rounded-lg bg-df-line-soft" />
                  <span className="text-[10px] font-bold text-df-tx4">{t('billing.confirming')}</span>
                </div>
              ) : (
                <p className="mt-1 flex items-baseline gap-1.5 text-2xl font-black text-df-tx">
                  {formatCredits(balance)}
                  <span className="text-sm font-bold text-df-tx4">{t('billing.creditsSuffix')}</span>
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => void refresh()}
              className="rounded-xl p-2 text-df-tx4 transition-colors hover:bg-[rgba(255,107,71,0.08)] hover:text-[#FF6B47]"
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
            className="w-full rounded-2xl bg-[#FF6B47] px-6 py-3.5 text-sm font-black text-white shadow-[0_4px_20px_rgba(255,107,71,0.35)] transition-colors hover:bg-[#C95237]"
          >
            {t('billing.viewMyCredits')}
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={onTryAgain}
              className="w-full rounded-2xl bg-[#FF6B47] px-6 py-3.5 text-sm font-black text-white shadow-[0_4px_20px_rgba(255,107,71,0.35)] transition-colors hover:bg-[#C95237]"
            >
              {t('billing.tryAgain')}
            </button>
            <button
              type="button"
              onClick={onViewCredits}
              className="flex items-center justify-center gap-2 text-[11px] font-black uppercase tracking-widest text-df-tx4 transition-colors hover:text-df-tx3"
            >
              <ArrowLeft size={13} />
              {t('billing.backToCredits')}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
