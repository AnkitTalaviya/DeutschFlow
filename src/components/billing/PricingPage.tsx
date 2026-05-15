import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PlanCard } from './PlanCard';
import { useBilling } from '../../hooks/useBilling';
import { BILLING_PLANS } from '../../lib/billing/billingTypes';

interface PricingPageProps {
  onBack?: () => void;
}

export function PricingPage({ onBack }: PricingPageProps) {
  const { effectivePlan } = useBilling();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const plans = [BILLING_PLANS.free, BILLING_PLANS.pro];

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 pb-28 sm:p-6">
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

      <header className="space-y-1 text-center">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          Simple, Transparent Pricing
        </h1>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Start free. Upgrade for AI features without managing an API key.
        </p>
      </header>

      <div className="flex justify-center">
        <div className="flex rounded-2xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-900">
          {(['monthly', 'annual'] as const).map((cycle) => (
            <button
              key={cycle}
              type="button"
              onClick={() => setBillingCycle(cycle)}
              className={
                billingCycle === cycle
                  ? 'rounded-xl bg-white px-5 py-2 text-[11px] font-black uppercase tracking-widest text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                  : 'px-5 py-2 text-[11px] font-black uppercase tracking-widest text-slate-400 transition-colors hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-300'
              }
            >
              {cycle === 'annual' ? 'Annual (save 27%)' : 'Monthly'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            isCurrent={
              plan.id === effectivePlan ||
              (plan.id === 'pro' && effectivePlan === 'pro_annual')
            }
            billingCycle={billingCycle}
          />
        ))}
      </div>

      <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-900">
        <p className="text-[11px] font-medium leading-relaxed text-slate-400 dark:text-slate-500">
          All payments via Stripe. Cancel anytime from Billing settings.
          AI requests are counted per calendar month and reset on the 1st.
          BYO Gemini API key always works for free.
        </p>
      </div>
    </div>
  );
}
