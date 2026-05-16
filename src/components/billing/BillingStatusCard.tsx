import { CreditCard, Sparkles } from 'lucide-react';
import { useBilling } from '../../hooks/useBilling';
import { useEntitlements } from '../../hooks/useEntitlements';
import { BILLING_PLANS, formatPrice } from '../../lib/billing/billingTypes';
import { UsageMeter } from './UsageMeter';
import { ManageBillingButton } from './ManageBillingButton';
import { UpgradePrompt } from './UpgradePrompt';

interface BillingStatusCardProps {
  onViewPricing?: () => void;
}

export function BillingStatusCard({ onViewPricing }: BillingStatusCardProps) {
  const { subscription, loading } = useBilling();
  const { hasPaidPlan, plan, requestCount, requestLimit } = useEntitlements();
  const planDef = BILLING_PLANS[plan];

  if (loading) {
    return (
      <section className="space-y-3">
        <p className="px-1 text-[10px] font-bold uppercase tracking-[0.25em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
          AI Access & Billing
        </p>
        <div className="animate-pulse rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-6 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
          <div className="h-4 w-32 rounded-full bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)]" />
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-3">
      <p className="px-1 text-[10px] font-bold uppercase tracking-[0.25em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
        AI Access & Billing
      </p>

      <div className="space-y-4 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-6 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(201,162,78,0.30)] text-[#C9A24E]">
            {hasPaidPlan ? <Sparkles size={18} /> : <CreditCard size={18} />}
          </div>
          <div className="flex-1">
            <h3 className="font-serif text-sm font-semibold text-[#0E2547] dark:text-[#FAF6EC]">
              {hasPaidPlan ? `${planDef.name} Plan` : 'Free Plan'}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              {hasPaidPlan
                ? `${planDef.aiRequestsPerMonth} AI requests/month via DeutschFlow servers`
                : 'Add a Gemini API key to use AI features for free'}
            </p>

            {hasPaidPlan && subscription?.currentPeriodEnd && (
              <p className="mt-1 text-[10px] font-bold text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                Renews{' '}
                {new Date(subscription.currentPeriodEnd).toLocaleDateString(undefined, {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
                {subscription.cancelAtPeriodEnd && ' (cancels at period end)'}
              </p>
            )}

            {hasPaidPlan && planDef.priceMonthly > 0 && (
              <p className="mt-1 text-[10px] font-bold text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                {formatPrice(planDef.priceMonthly)}/mo
              </p>
            )}
          </div>
        </div>

        {hasPaidPlan && requestLimit > 0 && (
          <UsageMeter used={requestCount} limit={requestLimit} />
        )}

        {hasPaidPlan ? (
          <ManageBillingButton />
        ) : (
          <UpgradePrompt onViewPricing={onViewPricing} />
        )}
      </div>
    </section>
  );
}
