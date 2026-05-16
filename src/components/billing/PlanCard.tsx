import { useState } from 'react';
import { Check, Loader2, Star } from 'lucide-react';
import { useBilling } from '../../hooks/useBilling';
import { formatPrice, type BillingPlan, type BillingPlanId } from '../../lib/billing/billingTypes';
import { cn } from '../../lib/utils';

interface PlanCardProps {
  plan: BillingPlan;
  isCurrent: boolean;
  billingCycle?: 'monthly' | 'annual';
}

export function PlanCard({ plan, isCurrent, billingCycle = 'monthly' }: PlanCardProps) {
  const { upgrade } = useBilling();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isAnnual = billingCycle === 'annual';
  const targetPlanId: BillingPlanId = isAnnual && plan.id === 'pro' ? 'pro_annual' : plan.id;

  const displayPrice = isAnnual && plan.pricePerMonthAnnual != null
    ? plan.pricePerMonthAnnual
    : plan.priceMonthly;

  const isFree = plan.priceMonthly === 0 && plan.id === 'free';

  const handleUpgrade = async () => {
    if (isCurrent || isFree) return;
    setLoading(true);
    setError(null);
    try {
      await upgrade(targetPlanId);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not start checkout.');
      setLoading(false);
    }
  };

  return (
    <div
      className={cn(
        'relative flex flex-col rounded-2xl border p-6 transition-all',
        plan.popular
          ? 'border-[#0E2547] bg-[#0E2547] text-[#FAF6EC]'
          : 'border-[rgba(14,37,71,0.10)] bg-white dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]',
      )}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="flex items-center gap-1 rounded-full bg-[#C9A24E] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#0E2547]">
            <Star size={10} fill="currentColor" />
            Most Popular
          </span>
        </div>
      )}

      <div className="space-y-1">
        <h3 className={cn('font-serif text-lg font-semibold', plan.popular ? 'text-[#FAF6EC]' : 'text-[#0E2547] dark:text-[#FAF6EC]')}>
          {plan.name}
        </h3>

        <div className="flex items-end gap-1">
          <span className={cn('text-4xl font-bold', plan.popular ? 'text-[#FAF6EC]' : 'text-[#0E2547] dark:text-[#FAF6EC]')}>
            {displayPrice === 0 ? 'Free' : formatPrice(displayPrice)}
          </span>
          {displayPrice > 0 && (
            <span className={cn('mb-1 text-xs font-bold', plan.popular ? 'text-[rgba(250,246,236,0.55)]' : 'text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]')}>
              /mo
            </span>
          )}
        </div>

        {isAnnual && plan.priceAnnual != null && plan.pricePerMonthAnnual != null && (
          <p className={cn('text-[10px] font-bold', plan.popular ? 'text-[rgba(250,246,236,0.55)]' : 'text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]')}>
            Billed {formatPrice(plan.priceAnnual)}/yr
          </p>
        )}

        {plan.aiNote && (
          <p className={cn('text-[10px] font-bold', plan.popular ? 'text-[rgba(250,246,236,0.55)]' : 'text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]')}>
            {plan.aiNote}
          </p>
        )}
      </div>

      <ul className="mt-5 flex-1 space-y-2">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-xs font-medium">
            <Check
              size={14}
              className={cn('mt-0.5 shrink-0', plan.popular ? 'text-[#C9A24E]' : 'text-[#3B7A4D] dark:text-[#3B7A4D]')}
            />
            <span className={plan.popular ? 'text-[rgba(250,246,236,0.80)]' : 'text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)]'}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 space-y-2">
        {isCurrent ? (
          <div className={cn(
            'rounded-full border px-4 py-3 text-center text-[11px] font-bold uppercase tracking-widest',
            plan.popular
              ? 'border-[rgba(250,246,236,0.20)] bg-[rgba(250,246,236,0.10)] text-[rgba(250,246,236,0.55)]'
              : 'border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] text-[rgba(14,37,71,0.38)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[rgba(250,246,236,0.38)]',
          )}>
            Current Plan
          </div>
        ) : isFree ? (
          <div className="rounded-full border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] px-4 py-3 text-center text-[11px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[rgba(250,246,236,0.38)]">
            Free Forever
          </div>
        ) : (
          <button
            type="button"
            onClick={() => void handleUpgrade()}
            disabled={loading}
            className={cn(
              'w-full rounded-full px-4 py-3 text-[11px] font-bold uppercase tracking-widest transition-colors disabled:opacity-60',
              plan.popular
                ? 'bg-[#C9A24E] text-[#0E2547] hover:opacity-90'
                : 'bg-[#0E2547] text-[#FAF6EC] hover:opacity-90 dark:bg-[#C9A24E] dark:text-[#0E2547]',
            )}
          >
            {loading ? (
              <Loader2 size={14} className="mx-auto animate-spin" />
            ) : (
              `Get ${plan.name}`
            )}
          </button>
        )}

        {error && <p className="text-center text-[10px] font-bold text-[#B3232A]">{error}</p>}
      </div>
    </div>
  );
}
