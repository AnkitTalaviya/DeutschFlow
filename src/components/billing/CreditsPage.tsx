import { useState, useCallback } from 'react';
import { ArrowLeft, Zap, RefreshCw, Key, X } from 'lucide-react';
import { CREDIT_PACKS, CREDIT_COSTS, formatCredits } from '../../lib/billing/creditTypes';
import { CreditPackCard } from './CreditPackCard';
import { useCredits } from '../../hooks/useCredits';
import { StripePricingTable } from './StripePricingTable';
import { useAuth } from '../../hooks/useAuth';
import { useAIProvider } from '../../hooks/useAIProvider';

interface CreditsPageProps {
  onBack?: () => void;
}

export function CreditsPage({ onBack }: CreditsPageProps) {
  const { balance, loading, refresh, openRazorpay } = useCredits();
  const { user } = useAuth();
  const { profileMetadata, openSetup } = useAIProvider();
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

      {/* Stripe subscription plans */}
      <div>
        <p className="mb-4 px-1 text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          Subscription Plans
        </p>
        <StripePricingTable
          customerEmail={user?.email ?? undefined}
          clientReferenceId={user?.uid ?? undefined}
        />
      </div>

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
