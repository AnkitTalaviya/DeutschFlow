import { useState, useCallback } from 'react';
import { ArrowLeft, Zap, RefreshCw, Key, X, Settings2, Sparkles, RefreshCcwDot } from 'lucide-react';
import { CREDIT_PACKS, CREDIT_COSTS, formatCredits } from '../../lib/billing/creditTypes';
import { CreditPackCard } from './CreditPackCard';
import { useCredits } from '../../hooks/useCredits';
import { StripePricingTable } from './StripePricingTable';
import { useAuth } from '../../hooks/useAuth';
import { useAIProvider } from '../../hooks/useAIProvider';
import { useAIFeatureToggles } from '../../hooks/useAIFeatureToggles';

interface FeatureRowProps {
  label: string;
  description: string;
  creditCost: string;
  enabled: boolean;
  onToggle: () => void;
}

function FeatureRow({ label, description, creditCost, enabled, onToggle }: FeatureRowProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-800">
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-bold text-slate-700 dark:text-slate-200">{label}</p>
        <p className="mt-0.5 text-[10px] font-medium leading-relaxed text-slate-400 dark:text-slate-500">
          {description}
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-2">
        <span className="flex items-center gap-0.5 text-[10px] font-black text-indigo-500 dark:text-indigo-400">
          <Zap size={8} fill="currentColor" />
          {creditCost}
        </span>
        {/* Standard Tailwind toggle: border-2 border-transparent acts as inner padding
            so the thumb starts flush and translate-x-5 moves it exactly thumb-width */}
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          onClick={onToggle}
          className={`inline-flex h-6 w-11 flex-shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
            enabled ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
              enabled ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>
    </div>
  );
}

interface CreditsPageProps {
  onBack?: () => void;
}

export function CreditsPage({ onBack }: CreditsPageProps) {
  const { balance, loading, refresh, openRazorpay } = useCredits();
  const { user } = useAuth();
  const { profileMetadata, openSetup } = useAIProvider();
  const { entries, setToggle } = useAIFeatureToggles();
  const [razorpaySuccess, setRazorpaySuccess] = useState(false);
  const [geminiBannerDismissed, setGeminiBannerDismissed] = useState(false);

  const showGeminiBanner = !geminiBannerDismissed && !profileMetadata.hasGeminiConfigured;

  const handleRazorpayPending = useCallback(
    (orderId: string, amount: number, currency: string, key: string, packName: string) => {
      openRazorpay(
        orderId,
        amount,
        currency,
        key,
        packName,
        () => {
          setRazorpaySuccess(true);
          void refresh();
        },
        () => {},
      );
    },
    [openRazorpay, refresh],
  );

  const featureExamples = [
    { label: 'AI Story',         cost: CREDIT_COSTS.storyGeneration      },
    { label: 'Grammar Explain',  cost: CREDIT_COSTS.grammarExplanation    },
    { label: 'Writing Feedback', cost: CREDIT_COSTS.writingFeedback       },
    { label: 'Pronunciation',    cost: CREDIT_COSTS.pronunciationFeedback },
    { label: 'Flashcard AI',     cost: CREDIT_COSTS.flashcardGeneration   },
    { label: 'Dictionary AI',    cost: CREDIT_COSTS.dictionaryLookup      },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-8 p-4 pb-32 sm:p-6">
      {/* Back */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 transition-colors hover:text-indigo-600 dark:text-slate-500 dark:hover:text-indigo-400"
        >
          <ArrowLeft size={14} />
          Back
        </button>
      )}

      {/* Header */}
      <header className="space-y-2 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[1.2rem] bg-indigo-600 text-white shadow-lg">
          <Zap size={26} fill="currentColor" />
        </div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          AI Credits
        </h1>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Buy once, use anytime. No subscriptions, no expiry. Prices in EUR.
        </p>
      </header>

      {/* Current balance */}
      <div className="rounded-[1.5rem] border border-indigo-100 bg-gradient-to-br from-indigo-50 to-violet-50 p-5 dark:border-indigo-900/30 dark:from-indigo-950/20 dark:to-violet-950/20">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
              Your Balance
            </p>
            {loading ? (
              <div className="mt-1 h-9 w-32 animate-pulse rounded-xl bg-indigo-100 dark:bg-indigo-900/40" />
            ) : (
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2 text-4xl font-black text-slate-900 dark:text-white">
                {formatCredits(balance)}
                <span className="text-base font-bold text-slate-400">credits</span>
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => void refresh()}
            className="shrink-0 rounded-2xl p-2 text-slate-400 transition-colors hover:bg-indigo-100 hover:text-indigo-600 dark:hover:bg-indigo-900/40"
          >
            <RefreshCw size={16} />
          </button>
        </div>

        {razorpaySuccess && (
          <p className="mt-3 rounded-xl bg-emerald-100 px-3 py-2 text-xs font-bold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
            Payment successful! Your credits have been added.
          </p>
        )}
      </div>

      {/* Credit costs reference */}
      <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
        <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          Credits per Feature
        </p>
        <p className="mb-3 text-[11px] font-medium text-slate-400 dark:text-slate-500">
          Each action costs a fixed number of credits — how fast your balance goes depends on what and how much you use.
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {featureExamples.map(({ label, cost }) => (
            <div
              key={label}
              className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            >
              <span className="min-w-0 flex-1 truncate text-[11px] font-bold text-slate-600 dark:text-slate-300">{label}</span>
              <span className="flex shrink-0 items-center gap-0.5 text-[11px] font-black text-indigo-600 dark:text-indigo-400">
                <Zap size={9} fill="currentColor" />
                {cost}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* AI Feature Settings */}
      <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center gap-2">
          <Settings2 size={14} className="text-indigo-500 dark:text-indigo-400" />
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Credit Usage Settings
          </p>
        </div>
        <p className="mb-4 text-[11px] font-medium leading-relaxed text-slate-400 dark:text-slate-500">
          Choose which AI features are allowed to spend your credits. Automatic features (marked below) run in the background — turn them off to stop silent credit use.
        </p>

        {/* Automatic features */}
        <p className="mb-2 flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-amber-500 dark:text-amber-400">
          <RefreshCcwDot size={10} />
          Automatic — run in background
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
        <p className="mb-2 flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          <Sparkles size={10} />
          Manual — you trigger these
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
        <div className="relative rounded-[1.5rem] border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-5 dark:border-emerald-800/40 dark:from-emerald-950/30 dark:to-teal-950/30">
          <button
            type="button"
            onClick={() => setGeminiBannerDismissed(true)}
            className="absolute right-4 top-4 rounded-full p-1 text-slate-400 transition-colors hover:bg-emerald-100 hover:text-slate-600 dark:hover:bg-emerald-900/40"
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
          <div className="flex gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow">
              <Key size={16} />
            </div>
            <div className="min-w-0 pr-6">
              <p className="text-sm font-black text-slate-900 dark:text-white">
                Use all AI features for free
              </p>
              <p className="mt-1 text-[11px] font-medium leading-relaxed text-slate-600 dark:text-slate-300">
                Add your own Google Gemini API key and unlock every AI feature without spending any credits. It takes less than 2 minutes and Gemini has a generous free tier.
              </p>
              <button
                type="button"
                onClick={() => openSetup('manual')}
                className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-[11px] font-black text-white shadow transition-colors hover:bg-emerald-600"
              >
                <Key size={11} />
                Add Gemini API Key — It's Free
              </button>
              <p className="mt-2 text-[10px] font-medium text-slate-400 dark:text-slate-500">
                Not sure how? Buy credits below to use AI features instantly instead.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Pack cards */}
      <div>
        <p className="mb-4 px-1 text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          One-Time Credit Packs
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {CREDIT_PACKS.map((pack) => (
            <CreditPackCard
              key={pack.id}
              pack={pack}
              onRazorpayPending={handleRazorpayPending}
            />
          ))}
        </div>
      </div>

      {/* Footer notes */}
      <div className="space-y-2 rounded-[1.5rem] border border-slate-100 bg-slate-50 p-5 text-center dark:border-slate-800 dark:bg-slate-900">
        <p className="text-[11px] font-medium leading-relaxed text-slate-400 dark:text-slate-500">
          Credits never expire. How long they last depends entirely on which features you use and how
          often — story generation costs more than a dictionary lookup.
        </p>
        <p className="text-[11px] font-medium leading-relaxed text-slate-400 dark:text-slate-500">
          All prices in EUR. Payments secured by Stripe (cards, Revolut Pay) and Razorpay (UPI).
          Already have a Gemini API key? Connect it in Settings → AI Provider to bypass credits entirely.
        </p>
      </div>
    </div>
  );
}
