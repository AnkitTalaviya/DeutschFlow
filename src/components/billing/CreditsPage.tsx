import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Zap, RefreshCw, Key, X, Settings2, Sparkles, RefreshCcwDot, RotateCcw, AlertTriangle, CheckCircle2, Clock, Loader2 } from 'lucide-react';
import { CREDIT_PACKS, CREDIT_COSTS, formatCredits, formatPrice } from '../../lib/billing/creditTypes';
import { CreditPackCard } from './CreditPackCard';
import { useCredits } from '../../hooks/useCredits';
import { useAuth } from '../../hooks/useAuth';
import { useAIProvider } from '../../hooks/useAIProvider';
import { useAIFeatureToggles } from '../../hooks/useAIFeatureToggles';
import { billingApi, type RefundStatusResponse } from '../../lib/api/index';
import { cn } from '../../lib/utils';

interface FeatureRowProps {
  label: string;
  description: string;
  creditCost: string;
  enabled: boolean;
  onToggle: () => void;
}

function FeatureRow({ label, description, creditCost, enabled, onToggle }: FeatureRowProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-df-line-soft bg-df-s2 px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-bold text-df-tx">{label}</p>
        <p className="mt-0.5 text-[10px] font-medium leading-relaxed text-df-tx3">
          {description}
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-2">
        <span className="flex items-center gap-0.5 text-[10px] font-black text-[#FF6B47]">
          <Zap size={8} fill="currentColor" />
          {creditCost}
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          onClick={onToggle}
          className={cn(
            'inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B47] focus-visible:ring-offset-2 focus-visible:ring-offset-df-s1',
            enabled ? 'bg-[#FF6B47]' : 'bg-df-s3',
          )}
        >
          <span
            className={cn(
              'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out',
              enabled ? 'translate-x-5' : 'translate-x-0',
            )}
          />
        </button>
      </div>
    </div>
  );
}

// ── Refund Section ────────────────────────────────────────────────────────────

function RefundSection({ onRefunded }: { onRefunded: () => void }) {
  const [status, setStatus] = useState<RefundStatusResponse | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(true);
  const [confirming, setConfirming] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<{ ok: true; amountCents: number; currency: string } | { ok: false; error: string } | null>(null);

  useEffect(() => {
    billingApi.refundStatus()
      .then(setStatus)
      .catch(() => setStatus(null))
      .finally(() => setLoadingStatus(false));
  }, []);

  // Don't render the section if there are no purchases at all
  if (loadingStatus) return null;
  if (!status || status.reason === 'no_purchases') return null;

  const fp = status.firstPurchase;

  const reasonLabel: Record<string, string> = {
    already_refunded:    'You have already used your one-time refund.',
    multiple_purchases:  'Refunds are only available before a second purchase.',
    expired:             `The 7-day refund window expired on ${fp ? new Date(fp.expiresAt).toLocaleDateString() : ''}.`,
    too_many_credits_used: `You have used ${fp?.consumed ?? 0} credits (limit: ${fp?.threshold ?? 0}). Refunds require minimal usage.`,
    manual_only:         'This purchase was made before automatic refunds were available. Email ankittalaviya110@gmail.com.',
  };

  if (result) {
    if (result.ok) {
      return (
        <div className="flex items-start gap-3 rounded-[1.25rem] border border-[rgba(107,226,181,0.25)] bg-[rgba(107,226,181,0.07)] p-5">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#6BE2B5]" />
          <div>
            <p className="text-sm font-black text-df-tx">Refund processed</p>
            <p className="mt-0.5 text-[11px] font-medium leading-relaxed text-df-tx3">
              {formatPrice(result.amountCents)} will be returned to your original payment method within 5–10 business days.
              Your remaining credits have been adjusted.
            </p>
          </div>
        </div>
      );
    }
    return (
      <div className="flex items-start gap-3 rounded-[1.25rem] border border-[rgba(255,122,138,0.25)] bg-[rgba(255,122,138,0.07)] p-5">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#FF7A8A]" />
        <div>
          <p className="text-sm font-black text-df-tx">Refund failed</p>
          <p className="mt-0.5 text-[11px] font-medium leading-relaxed text-df-tx3">{(result as { ok: false; error: string }).error}</p>
        </div>
      </div>
    );
  }

  const handleConfirm = async () => {
    setProcessing(true);
    try {
      const res = await billingApi.requestRefund();
      setResult({ ok: true, amountCents: res.amountCents, currency: res.currency });
      setConfirming(false);
      onRefunded();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Refund failed. Please contact support.';
      setResult({ ok: false, error: msg });
      setConfirming(false);
    } finally {
      setProcessing(false);
    }
  };

  // ── Confirmation dialog ───────────────────────────────────────────────────
  if (confirming) {
    return (
      <div className="rounded-[1.25rem] border border-[rgba(255,178,62,0.3)] bg-[rgba(255,178,62,0.07)] p-5 space-y-4">
        <div className="flex items-start gap-3">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#FFB23E]" />
          <div>
            <p className="text-sm font-black text-df-tx">Confirm refund</p>
            <p className="mt-1 text-[11px] font-medium leading-relaxed text-df-tx3">
              You will receive <strong className="text-df-tx">{formatPrice(fp?.amountCents ?? 0)}</strong> back to
              your original payment method. All credits from this pack will be removed from your account.{' '}
              <strong className="text-df-tx">This cannot be undone.</strong> Refunds are limited to one per account lifetime.
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void handleConfirm()}
            disabled={processing}
            className="flex items-center gap-2 rounded-xl bg-[#FFB23E] px-4 py-2.5 text-[11px] font-black text-[#0B0B0F] transition-opacity hover:opacity-80 disabled:opacity-50"
          >
            {processing && <Loader2 size={12} className="animate-spin" />}
            {processing ? 'Processing…' : `Yes, refund ${formatPrice(fp?.amountCents ?? 0)}`}
          </button>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            disabled={processing}
            className="rounded-xl border border-df-line px-4 py-2.5 text-[11px] font-black text-df-tx3 transition-colors hover:text-df-tx disabled:opacity-50"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  // ── Ineligible state ──────────────────────────────────────────────────────
  if (!status.eligible) {
    return (
      <div className="flex items-start gap-3 rounded-[1.25rem] border border-df-line-soft bg-df-s1 p-5">
        <Clock size={16} className="mt-0.5 shrink-0 text-df-tx4" />
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-widest text-df-tx4">Refund not available</p>
          <p className="mt-1 text-[11px] font-medium leading-relaxed text-df-tx3">
            {reasonLabel[status.reason ?? ''] ?? 'Not eligible for a refund.'}
          </p>
        </div>
      </div>
    );
  }

  // ── Eligible state ────────────────────────────────────────────────────────
  const msLeft = fp ? Math.max(0, new Date(fp.expiresAt).getTime() - Date.now()) : 0;
  const daysLeftLabel = msLeft > 86_400_000
    ? `${Math.ceil(msLeft / 86_400_000)}d left`
    : msLeft > 3_600_000
    ? `${Math.ceil(msLeft / 3_600_000)}h left`
    : `${Math.max(1, Math.ceil(msLeft / 60_000))}min left`;

  return (
    <div className="rounded-[1.25rem] border border-df-line-soft bg-df-s1 p-5 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <RotateCcw size={14} className="text-[#FFB23E]" />
          <p className="text-[10px] font-black uppercase tracking-widest text-df-tx4">Refund available</p>
        </div>
        <span className="rounded-full bg-[rgba(255,178,62,0.12)] px-2.5 py-0.5 text-[10px] font-black text-[#FFB23E]">
          {daysLeftLabel}
        </span>
      </div>
      <p className="text-[11px] font-medium leading-relaxed text-df-tx3">
        Your <strong className="text-df-tx">{fp?.packId.split('_')[0] ?? 'first'}</strong> purchase of{' '}
        <strong className="text-df-tx">{formatPrice(fp?.amountCents ?? 0)}</strong> is eligible for a one-time refund.
        You have used <strong className="text-df-tx">{fp?.consumed ?? 0}</strong> of{' '}
        {fp?.creditAmount ?? 0} credits.
      </p>
      <p className="text-[10px] font-medium leading-relaxed text-df-tx4">
        One-time refund per account · credits consumed ≤ {fp?.threshold} · window expires {fp ? new Date(fp.expiresAt).toLocaleDateString() : ''}
      </p>
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="flex items-center gap-2 rounded-xl border border-[rgba(255,178,62,0.3)] bg-[rgba(255,178,62,0.08)] px-4 py-2.5 text-[11px] font-black text-[#FFB23E] transition-colors hover:bg-[rgba(255,178,62,0.14)]"
      >
        <RotateCcw size={12} />
        Request refund — {formatPrice(fp?.amountCents ?? 0)}
      </button>
    </div>
  );
}

// ── CreditsPage ───────────────────────────────────────────────────────────────

interface CreditsPageProps {
  onBack?: () => void;
}

export function CreditsPage({ onBack }: CreditsPageProps) {
  const { t } = useTranslation();
  const { balance, loading, refresh } = useCredits();
  const { user } = useAuth();
  const { profileMetadata, openSetup } = useAIProvider();
  const { entries, setToggle } = useAIFeatureToggles();
  const [geminiBannerDismissed, setGeminiBannerDismissed] = useState(false);

  const showGeminiBanner = !geminiBannerDismissed && !profileMetadata.hasGeminiConfigured;

  const featureExamples = [
    { label: t('billing.featureAiStory'),          cost: CREDIT_COSTS.storyGeneration      },
    { label: t('billing.featureGrammarExplain'),   cost: CREDIT_COSTS.grammarExplanation    },
    { label: t('billing.featureWritingFeedback'),  cost: CREDIT_COSTS.writingFeedback       },
    { label: t('billing.featurePronunciation'),    cost: CREDIT_COSTS.pronunciationFeedback },
    { label: t('billing.featureFlashcardAi'),      cost: CREDIT_COSTS.flashcardGeneration   },
    { label: t('billing.featureDictionaryAi'),     cost: CREDIT_COSTS.dictionaryLookup      },
    { label: t('billing.featureTutor'),            cost: CREDIT_COSTS.tutorMessage          },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4 pb-32 sm:p-6">
      {/* Back */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-df-tx4 transition-colors hover:text-[#FF6B47]"
        >
          <ArrowLeft size={14} />
          {t('common.back')}
        </button>
      )}

      {/* Header */}
      <header className="space-y-2 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[1.2rem] bg-[#FF6B47] text-white shadow-[0_4px_24px_rgba(255,107,71,0.4)]">
          <Zap size={26} fill="currentColor" />
        </div>
        <h1 className="text-3xl font-black tracking-tight text-df-tx">
          {t('billing.aiCreditsTitle')}
        </h1>
        <p className="text-sm font-medium text-df-tx3">
          {t('billing.creditPacksSubtitle')}
        </p>
      </header>

      {/* Current balance */}
      <div className="rounded-[1.25rem] border border-df-line-soft bg-df-s1 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-widest text-[#FF6B47]">
              {t('billing.yourBalance')}
            </p>
            {loading ? (
              <div className="mt-1 h-9 w-32 animate-pulse rounded-xl bg-df-line-soft" />
            ) : (
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2 text-4xl font-black text-df-tx">
                {formatCredits(balance)}
                <span className="text-base font-bold text-df-tx4">{t('billing.creditsSuffix')}</span>
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => void refresh()}
            className="shrink-0 rounded-2xl p-2 text-df-tx4 transition-colors hover:bg-[rgba(255,107,71,0.08)] hover:text-[#FF6B47]"
            aria-label="Refresh balance"
          >
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      {/* Refund eligibility */}
      <RefundSection onRefunded={() => void refresh()} />

      {/* Credit costs reference */}
      <div className="rounded-[1.25rem] border border-df-line-soft bg-df-s1 p-5">
        <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-df-tx4">
          {t('billing.creditsPerFeature')}
        </p>
        <p className="mb-3 text-[11px] font-medium text-df-tx3">
          {t('billing.creditCostDesc')}
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {featureExamples.map(({ label, cost }) => (
            <div
              key={label}
              className="flex min-w-0 items-center gap-2 rounded-xl border border-df-line-soft bg-df-s2 px-3 py-2"
            >
              <span className="min-w-0 flex-1 truncate text-[11px] font-bold text-df-tx">{label}</span>
              <span className="flex shrink-0 items-center gap-0.5 text-[11px] font-black text-[#FF6B47]">
                <Zap size={9} fill="currentColor" />
                {cost}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* AI Feature Settings */}
      <div className="rounded-[1.25rem] border border-df-line-soft bg-df-s1 p-5">
        <div className="mb-4 flex items-center gap-2">
          <Settings2 size={14} className="text-[#FF6B47]" />
          <p className="text-[10px] font-black uppercase tracking-widest text-df-tx4">
            {t('billing.creditUsageSettings')}
          </p>
        </div>
        <p className="mb-4 text-[11px] font-medium leading-relaxed text-df-tx3">
          {t('billing.creditUsageDesc')}
        </p>

        {/* Automatic features */}
        <p className="mb-2 flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-[#FFB23E]">
          <RefreshCcwDot size={10} />
          {t('billing.autoFeaturesLabel')}
        </p>
        <div className="mb-4 space-y-2">
          {entries.filter((e) => e.automatic).map(({ feature, label, description, creditCost, enabled }) => (
            <FeatureRow
              key={feature}
              label={label}
              description={description}
              creditCost={creditCost}
              enabled={enabled}
              onToggle={() => setToggle(feature, !enabled)}
            />
          ))}
        </div>

        {/* Manual features */}
        <p className="mb-2 flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-df-tx4">
          <Sparkles size={10} />
          {t('billing.manualFeaturesLabel')}
        </p>
        <div className="space-y-2">
          {entries.filter((e) => !e.automatic).map(({ feature, label, description, creditCost, enabled }) => (
            <FeatureRow
              key={feature}
              label={label}
              description={description}
              creditCost={creditCost}
              enabled={enabled}
              onToggle={() => setToggle(feature, !enabled)}
            />
          ))}
        </div>
      </div>

      {/* Gemini key suggestion banner */}
      {showGeminiBanner && (
        <div className="relative rounded-[1.25rem] border border-[rgba(107,226,181,0.2)] bg-[rgba(107,226,181,0.06)] p-5">
          <button
            type="button"
            onClick={() => setGeminiBannerDismissed(true)}
            className="absolute right-4 top-4 rounded-full p-1 text-df-tx4 transition-colors hover:bg-[rgba(255,255,255,0.06)] hover:text-df-tx3"
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
          <div className="flex gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[#6BE2B5] text-[#0B0B0F] shadow">
              <Key size={16} />
            </div>
            <div className="min-w-0 pr-6">
              <p className="text-sm font-black text-df-tx">
                {t('billing.geminiKeyBannerTitle')}
              </p>
              <p className="mt-1 text-[11px] font-medium leading-relaxed text-df-tx3">
                {t('billing.geminiKeyBannerDesc')}
              </p>
              <button
                type="button"
                onClick={() => openSetup('manual')}
                className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[#6BE2B5] px-4 py-2 text-[11px] font-black text-[#0B0B0F] shadow transition-colors hover:bg-[#4DC99B]"
              >
                <Key size={11} />
                {t('billing.addGeminiKey')}
              </button>
              <p className="mt-2 text-[10px] font-medium text-df-tx4">
                {t('billing.geminiKeyFootnote')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Pack cards */}
      <div>
        <p className="mb-4 px-1 text-[10px] font-black uppercase tracking-widest text-[#FF6B47]">
          {t('billing.oneTimePacks')}
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {CREDIT_PACKS.map((pack) => (
            <CreditPackCard
              key={pack.id}
              pack={pack}
            />
          ))}
        </div>
      </div>

      {/* Footer notes */}
      <div className="space-y-2 rounded-[1.25rem] border border-df-line-soft bg-df-s1 p-5 text-center">
        <p className="text-[11px] font-medium leading-relaxed text-df-tx4">
          {t('billing.creditsNeverExpire')}
        </p>
        <p className="text-[11px] font-medium leading-relaxed text-df-tx4">
          {t('billing.paymentFooter')}
        </p>
      </div>
    </div>
  );
}
