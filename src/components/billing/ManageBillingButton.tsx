import { useState } from 'react';
import { ExternalLink, Loader2 } from 'lucide-react';
import { useBilling } from '../../hooks/useBilling';
import { cn } from '../../lib/utils';

interface ManageBillingButtonProps {
  className?: string;
}

export function ManageBillingButton({ className }: ManageBillingButtonProps) {
  const { managePortal } = useBilling();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    setLoading(true);
    setError(null);
    try {
      await managePortal();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not open billing portal.');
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
          'flex items-center gap-2 rounded-full border border-[rgba(14,37,71,0.15)] bg-white px-4 py-3 text-xs font-bold uppercase tracking-widest text-[#0E2547] shadow-sm transition-colors hover:bg-[#FAF6EC] disabled:opacity-60 dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.04)] dark:text-[#FAF6EC] dark:hover:bg-[rgba(250,246,236,0.08)]',
          className,
        )}
      >
        {loading ? <Loader2 size={14} className="animate-spin" /> : <ExternalLink size={14} />}
        Manage Billing
      </button>
      {error && <p className="text-[10px] font-bold text-[#B3232A]">{error}</p>}
    </div>
  );
}
