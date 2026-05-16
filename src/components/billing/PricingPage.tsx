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
          className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] transition-colors hover:text-[#C9A24E] dark:text-[rgba(250,246,236,0.55)]"
        >
          <ArrowLeft size={14} />
          Back
        </button>
      )}

      <header className="space-y-1 text-center">
        <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">
          Simple, Transparent Pricing
        </h1>
        <p className="text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
          Start free. Upgrade for AI features without managing an API key.
        </p>
      </header>

      <div className="flex justify-center">
        <div className="flex rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[rgba(14,37,71,0.04)] p-1 dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)]">
          {(['monthly', 'annual'] as const).map((cycle) => (
            <button
              key={cycle}
              type="button"
              onClick={() => setBillingCycle(cycle)}
              className={
                billingCycle === cycle
                  ? 'rounded-xl bg-white px-5 py-2 text-[11px] font-bold uppercase tracking-widest text-[#0E2547] shadow-sm dark:bg-[#16315A] dark:text-[#FAF6EC]'
                  : 'px-5 py-2 text-[11px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] transition-colors hover:text-[#0E2547] dark:text-[rgba(250,246,236,0.55)] dark:hover:text-[#FAF6EC]'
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

      <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] p-4 text-center dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)]">
        <p className="text-[11px] font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
          All payments via Stripe. Cancel anytime from Billing settings.
          AI requests are counted per calendar month and reset on the 1st.
          BYO Gemini API key always works for free.
        </p>
      </div>
    </div>
  );
}
