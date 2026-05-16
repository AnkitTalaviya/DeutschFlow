import { Sparkles } from 'lucide-react';
import { useBilling } from '../../hooks/useBilling';
import { BILLING_PLANS } from '../../lib/billing/billingTypes';
import { cn } from '../../lib/utils';

interface UpgradePromptProps {
  feature?: string;
  className?: string;
  onViewPricing?: () => void;
}

export function UpgradePrompt({ feature, className, onViewPricing }: UpgradePromptProps) {
  const { upgrade: _upgrade } = useBilling();
  const plan = BILLING_PLANS.pro;

  return (
    <div
      className={cn(
        'rounded-2xl border border-[rgba(201,162,78,0.25)] bg-[rgba(201,162,78,0.06)] p-5 dark:border-[rgba(201,162,78,0.20)] dark:bg-[rgba(201,162,78,0.08)]',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(201,162,78,0.30)] text-[#C9A24E]">
          <Sparkles size={16} />
        </div>
        <div className="flex-1 space-y-1">
          <p className="font-serif text-sm font-semibold text-[#0E2547] dark:text-[#FAF6EC]">
            {feature ? `${feature} requires Pro` : 'Upgrade to Pro'}
          </p>
          <p className="text-xs font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
            Get {plan.aiRequestsPerMonth} AI requests/month — no API key needed.
            ${(plan.priceMonthly / 100).toFixed(2)}/mo or ${((plan.priceAnnual ?? 0) / 100).toFixed(2)}/yr.
          </p>
        </div>
      </div>

      {onViewPricing && (
        <div className="mt-4">
          <button
            type="button"
            onClick={onViewPricing}
            className="rounded-full border border-[rgba(14,37,71,0.15)] px-4 py-2.5 text-[11px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.70)] transition-colors hover:bg-[#FAF6EC] dark:border-[rgba(250,246,236,0.15)] dark:text-[rgba(250,246,236,0.70)] dark:hover:bg-[rgba(250,246,236,0.05)]"
          >
            View Plans
          </button>
        </div>
      )}
    </div>
  );
}
