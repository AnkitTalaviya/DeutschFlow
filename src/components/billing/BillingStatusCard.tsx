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
        <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
          AI Access & Billing
        </p>
        <div className="animate-pulse rounded-[2rem] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="h-4 w-32 rounded-full bg-slate-100 dark:bg-slate-800" />
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-3">
      <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
        AI Access & Billing
      </p>

      <div className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
            {hasPaidPlan ? <Sparkles size={18} /> : <CreditCard size={18} />}
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-black text-slate-900 dark:text-white">
              {hasPaidPlan ? `${planDef.name} Plan` : 'Free Plan'}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              {hasPaidPlan
                ? `${planDef.aiRequestsPerMonth} AI requests/month via DeutschFlow servers`
                : 'Add a Gemini API key to use AI features for free'}
            </p>

            {hasPaidPlan && subscription?.currentPeriodEnd && (
              <p className="mt-1 text-[10px] font-bold text-slate-400">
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
              <p className="mt-1 text-[10px] font-bold text-slate-400">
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
