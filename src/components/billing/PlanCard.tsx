import { useState } from 'react';
import { Check, Loader2, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useBilling } from '../../hooks/useBilling';
import { formatPrice, type BillingPlan, type BillingPlanId } from '../../lib/billing/billingTypes';
import { cn } from '../../lib/utils';

interface PlanCardProps {
  plan: BillingPlan;
  isCurrent: boolean;
  billingCycle?: 'monthly' | 'annual';
}

export function PlanCard({ plan, isCurrent, billingCycle = 'monthly' }: PlanCardProps) {
  const { t } = useTranslation();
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
      setError(e instanceof Error ? e.message : t('billing.couldNotCheckout'));
      setLoading(false);
    }
  };

  return (
    <div
      className={cn(
        'relative flex flex-col rounded-[2rem] border p-6 shadow-sm transition-all',
        plan.popular
          ? 'border-indigo-500 bg-indigo-600 text-white'
          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900',
      )}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-amber-900">
            <Star size={10} fill="currentColor" />
            {t('billing.mostPopular')}
          </span>
        </div>
      )}

      <div className="space-y-1">
        <h3
          className={cn(
            'text-lg font-black',
            plan.popular ? 'text-white' : 'text-slate-900 dark:text-white',
          )}
        >
          {plan.name}
        </h3>

        <div className="flex items-end gap-1">
          <span
            className={cn(
              'text-4xl font-black',
              plan.popular ? 'text-white' : 'text-slate-900 dark:text-white',
            )}
          >
            {displayPrice === 0 ? t('billing.freeForever') : formatPrice(displayPrice)}
          </span>
          {displayPrice > 0 && (
            <span
              className={cn(
                'mb-1 text-xs font-bold',
                plan.popular ? 'text-indigo-200' : 'text-slate-400',
              )}
            >
              {t('billing.perMonth')}
            </span>
          )}
        </div>

        {isAnnual && plan.priceAnnual != null && plan.pricePerMonthAnnual != null && (
          <p
            className={cn(
              'text-[10px] font-bold',
              plan.popular ? 'text-indigo-200' : 'text-slate-400',
            )}
          >
            {t('billing.billedAnnually', { price: formatPrice(plan.priceAnnual) })}
          </p>
        )}

        {plan.aiNote && (
          <p
            className={cn(
              'text-[10px] font-bold',
              plan.popular ? 'text-indigo-200' : 'text-slate-400',
            )}
          >
            {plan.aiNote}
          </p>
        )}
      </div>

      <ul className="mt-5 flex-1 space-y-2">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-xs font-medium">
            <Check
              size={14}
              className={cn(
                'mt-0.5 shrink-0',
                plan.popular ? 'text-indigo-200' : 'text-indigo-600 dark:text-indigo-400',
              )}
            />
            <span className={plan.popular ? 'text-indigo-100' : 'text-slate-600 dark:text-slate-300'}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 space-y-2">
        {isCurrent ? (
          <div
            className={cn(
              'rounded-2xl border px-4 py-3 text-center text-[11px] font-black uppercase tracking-widest',
              plan.popular
                ? 'border-indigo-400 bg-indigo-700 text-indigo-200'
                : 'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-700 dark:bg-slate-800',
            )}
          >
            {t('billing.currentPlan')}
          </div>
        ) : isFree ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-[11px] font-black uppercase tracking-widest text-slate-400 dark:border-slate-700 dark:bg-slate-800">
            {t('billing.freeForever')}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => void handleUpgrade()}
            disabled={loading}
            className={cn(
              'w-full rounded-2xl px-4 py-3 text-[11px] font-black uppercase tracking-widest transition-colors disabled:opacity-60',
              plan.popular
                ? 'bg-white text-indigo-600 hover:bg-indigo-50'
                : 'bg-indigo-600 text-white hover:bg-indigo-700',
            )}
          >
            {loading ? (
              <Loader2 size={14} className="mx-auto animate-spin" />
            ) : (
              t('billing.getPlan', { name: plan.name })
            )}
          </button>
        )}

        {error && <p className="text-center text-[10px] font-bold text-rose-400">{error}</p>}
      </div>
    </div>
  );
}
