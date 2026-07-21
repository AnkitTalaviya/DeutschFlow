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
            ? 'border-df-coral bg-df-coral/10'
            : 'border-df-line bg-df-s2 hover:border-df-coral hover:bg-df-coral/10 bg-df-s1 dark:hover:border-df-coral',
        )}
      >
        <div
          className={cn(
            'rounded-xl p-2',
            hasBYOKey
              ? 'bg-df-coral text-white'
              : 'bg-df-s2 text-df-tx2',
          )}
        >
          <Key size={15} />
        </div>
        <div className="flex-1">
          <p
            className={cn(
              'text-xs font-black',
              hasBYOKey ? 'text-df-coral dark:text-df-coral' : 'text-df-tx',
            )}
          >
            {t('billing.byoKey')}
            {hasBYOKey && <span className="ml-2 text-df-coral">{t('billing.byoKeyActive')}</span>}
          </p>
          <p className="mt-0.5 text-[10px] font-medium leading-relaxed text-df-tx4">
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
            ? 'border-df-coral bg-df-coral/10'
            : 'border-df-line bg-df-s2 hover:border-df-coral hover:bg-df-coral/10 bg-df-s1 dark:hover:border-df-coral',
        )}
      >
        <div
          className={cn(
            'rounded-xl p-2',
            hasCredits
              ? 'bg-df-coral text-white'
              : 'bg-df-s2 text-df-tx2',
          )}
        >
          <Sparkles size={15} />
        </div>
        <div className="flex-1">
          <p
            className={cn(
              'text-xs font-black',
              hasCredits ? 'text-df-coral dark:text-df-coral' : 'text-df-tx',
            )}
          >
            {t('billing.sprakoPro')}
            {hasCredits && <span className="ml-2 text-df-coral">{t('billing.byoKeyActive')}</span>}
          </p>
          <p className="mt-0.5 text-[10px] font-medium leading-relaxed text-df-tx4">
            {t('billing.proDesc')}
          </p>
        </div>
      </button>
    </div>
  );
}
