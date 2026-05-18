import { Key, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useEntitlements } from '../../hooks/useEntitlements';
import { useAIProvider } from '../../hooks/useAIProvider';
import { cn } from '../../lib/utils';

interface ApiAccessChoiceProps {
  onAddKey?: () => void;
  onViewPricing?: () => void;
  className?: string;
}

export function ApiAccessChoice({ onAddKey, onViewPricing, className }: ApiAccessChoiceProps) {
  const { t } = useTranslation();
  const { hasBYOKey, hasCredits } = useEntitlements(); // hasCredits = has bought AI credit pack
  const { openSetup } = useAIProvider();

  const handleAddKey = () => {
    if (onAddKey) {
      onAddKey();
    } else {
      openSetup('manual');
    }
  };

  return (
    <div className={cn('grid gap-3 sm:grid-cols-2', className)}>
      <button
        type="button"
        onClick={handleAddKey}
        className={cn(
          'flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors',
          hasBYOKey
            ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30'
            : 'border-slate-200 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700',
        )}
      >
        <div
          className={cn(
            'rounded-xl p-2',
            hasBYOKey
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
          )}
        >
          <Key size={15} />
        </div>
        <div className="flex-1">
          <p
            className={cn(
              'text-xs font-black',
              hasBYOKey ? 'text-indigo-700 dark:text-indigo-300' : 'text-slate-900 dark:text-white',
            )}
          >
            {t('billing.byoKey')}
            {hasBYOKey && <span className="ml-2 text-indigo-500">{t('billing.byoKeyActive')}</span>}
          </p>
          <p className="mt-0.5 text-[10px] font-medium leading-relaxed text-slate-400 dark:text-slate-500">
            {t('billing.byoKeyDesc')}
          </p>
        </div>
      </button>

      <button
        type="button"
        onClick={onViewPricing}
        className={cn(
          'flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors',
          hasCredits
            ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30'
            : 'border-slate-200 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700',
        )}
      >
        <div
          className={cn(
            'rounded-xl p-2',
            hasCredits
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
          )}
        >
          <Sparkles size={15} />
        </div>
        <div className="flex-1">
          <p
            className={cn(
              'text-xs font-black',
              hasCredits ? 'text-indigo-700 dark:text-indigo-300' : 'text-slate-900 dark:text-white',
            )}
          >
            {t('billing.deutschflowPro')}
            {hasCredits && <span className="ml-2 text-indigo-500">{t('billing.byoKeyActive')}</span>}
          </p>
          <p className="mt-0.5 text-[10px] font-medium leading-relaxed text-slate-400 dark:text-slate-500">
            {t('billing.proDesc')}
          </p>
        </div>
      </button>
    </div>
  );
}
