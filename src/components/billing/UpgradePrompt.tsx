import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useBilling } from '../../hooks/useBilling';
import { BILLING_PLANS, formatPrice } from '../../lib/billing/billingTypes';
import { cn } from '../../lib/utils';

interface UpgradePromptProps {
  feature?: string;
  className?: string;
  onViewPricing?: () => void;
}

export function UpgradePrompt({ feature, className, onViewPricing }: UpgradePromptProps) {
  const { t } = useTranslation();
  const { upgrade } = useBilling();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const plan = BILLING_PLANS.pro;

  const handleUpgrade = async () => {
    setLoading(true);
    setError(null);
    try {
      await upgrade('pro');
    } catch (e) {
      setError(e instanceof Error ? e.message : t('billing.couldNotCheckout'));
      setLoading(false);
    }
  };

  return (
    <div
      className={cn(
        'rounded-[1.5rem] border border-indigo-100 bg-gradient-to-br from-indigo-50 to-violet-50 p-5 dark:border-indigo-900/40 dark:from-indigo-950/30 dark:to-violet-950/20',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-indigo-600 p-2 text-white">
          <Sparkles size={16} />
        </div>
        <div className="flex-1 space-y-1">
          <p className="text-sm font-black text-slate-900 dark:text-white">
            {feature ? t('billing.requiresPro', { feature }) : t('billing.upgradeToPro')}
          </p>
          <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            {t('billing.upgradeDesc', {
              count: plan.aiRequestsPerMonth,
              monthly: formatPrice(plan.priceMonthly),
              annual: formatPrice(plan.priceAnnual ?? 0),
            })}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {/* <button
          type="button"
          onClick={() => void handleUpgrade()}
          disabled={loading}
          className="flex items-center gap-2 rounded-2xl bg-indigo-600 px-4 py-2.5 text-[11px] font-black uppercase tracking-widest text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? <Loader2 size={13} className="animate-spin" /> : <Sparkles size={13} />}
          Upgrade to Pro
        </button> */}

        {onViewPricing && (
          <button
            type="button"
            onClick={onViewPricing}
            className="rounded-2xl border border-slate-200 px-4 py-2.5 text-[11px] font-black uppercase tracking-widest text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {t('billing.viewPlans')}
          </button>
        )}
      </div>

      {error && <p className="mt-2 text-[10px] font-bold text-rose-500">{error}</p>}
    </div>
  );
}
