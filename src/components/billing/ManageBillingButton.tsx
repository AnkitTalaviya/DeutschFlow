import { useState } from 'react';
import { ExternalLink, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useBilling } from '../../hooks/useBilling';
import { cn } from '../../lib/utils';

interface ManageBillingButtonProps {
  className?: string;
}

export function ManageBillingButton({ className }: ManageBillingButtonProps) {
  const { t } = useTranslation();
  const { managePortal } = useBilling();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    setLoading(true);
    setError(null);
    try {
      await managePortal();
    } catch (e) {
      setError(e instanceof Error ? e.message : t('billing.couldNotOpenPortal'));
      setLoading(false);
    }
  };

  return (
    <div className="space-y-1">
      <button
        type="button"
        onClick={() => void handleClick()}
        disabled={loading}
        className={cn(
          'flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-black uppercase tracking-widest text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700',
          className,
        )}
      >
        {loading ? <Loader2 size={14} className="animate-spin" /> : <ExternalLink size={14} />}
        {t('billing.manageBilling')}
      </button>
      {error && <p className="text-[10px] font-bold text-rose-500">{error}</p>}
    </div>
  );
}
