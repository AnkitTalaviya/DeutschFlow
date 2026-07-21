import {
  AlertTriangle,
  CheckCircle2,
  KeyRound,
  Link2,
  RefreshCcw,
  Settings2,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useAIProvider } from '../hooks/useAIProvider';
import { cn } from '../lib/utils';

export function AIProviderStatusCard() {
  const { t } = useTranslation();
  const {
    connectionStatus,
    profileMetadata,
    openSetup,
    removeProvider,
    skipAISetup,
    storedConfig,
    geminiKeys,
    fallbackEnabled,
    loading,
    selectedModel,
  } = useAIProvider();

  const validationState = storedConfig?.lastValidationState ?? profileMetadata.aiValidationState ?? 'untested';
  const validationMessage = storedConfig?.lastValidationMessage ?? profileMetadata.aiValidationMessage ?? null;

  const status = (() => {
    switch (connectionStatus) {
      case 'connected':
        return { label: t('aiSetup.statusConnected'), tone: 'success' as const };
      case 'missing_local_credentials':
        return { label: t('aiSetup.statusNeedsKey'), tone: 'warning' as const };
      case 'invalid':
        return { label: t('aiSetup.statusNeedsAttention'), tone: 'warning' as const };
      case 'checking':
        return { label: t('aiSetup.statusChecking'), tone: 'warning' as const };
      default:
        return { label: t('aiSetup.statusNotConnected'), tone: 'neutral' as const };
    }
  })();

  const validationLabel =
    validationState === 'success'
      ? t('aiSetup.validationSuccess')
      : validationState === 'warning'
        ? t('aiSetup.validationWarning')
        : validationState === 'failed'
          ? t('aiSetup.validationFailed')
          : t('aiSetup.validationUntested');

  const openGeminiSetup = () => openSetup(connectionStatus === 'missing_local_credentials' ? 'reconnect' : 'manual');

  return (
    <section className="space-y-3">
      <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">
        {t('aiSetup.googleGemini')}
      </p>

      <div className="rounded-3xl border border-df-line p-4 shadow-sm bg-df-s1">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-df-coral/10 text-df-coral dark:text-df-coral">
              <KeyRound size={18} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-black text-df-tx">{t('aiSetup.googleGeminiAPIKeys')}</h3>
                <span
                  className={cn(
                    'rounded-full px-2 py-1 text-[9px] font-black uppercase tracking-widest',
                    status.tone === 'success' &&
                      'bg-df-mint/10 text-df-mint dark:text-df-mint',
                    status.tone === 'warning' &&
                      'bg-df-amber/10 text-df-amber dark:text-df-amber',
                    status.tone === 'neutral' &&
                      'bg-df-s2 text-df-tx3 text-df-tx2',
                  )}
                >
                  {loading ? t('aiSetup.statusLoading') : status.label}
                </span>
              </div>
              <p className="mt-1 text-xs font-bold text-df-tx4">
                {selectedModel ?? t('aiSetup.notSelected')} · {t('aiSetup.keysStat', { count: geminiKeys.length })}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={openGeminiSetup}
              className="inline-flex min-h-10 items-center gap-2 rounded-2xl bg-df-bg px-3 text-[10px] font-black uppercase tracking-widest text-white transition-colors hover:bg-black dark:bg-white dark:text-df-tx dark:hover:bg-df-s2"
            >
              <Link2 size={13} />
              {geminiKeys.length > 0 ? t('aiSetup.manageKeys') : t('aiSetup.addGeminiKey')}
            </button>

            <button
              type="button"
              onClick={openGeminiSetup}
              className="inline-flex min-h-10 items-center gap-2 rounded-2xl border border-df-line px-3 text-[10px] font-black uppercase tracking-widest text-df-tx2 transition-colors hover:border-df-line hover:text-df-tx dark:hover:text-white"
            >
              <Settings2 size={13} />
              {t('aiSetup.changeModel')}
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          <div className="rounded-2xl bg-df-s2 px-3 py-2 bg-df-bg">
            <p className="text-[10px] font-black uppercase tracking-widest text-df-tx4">{t('aiSetup.validation')}</p>
            <div className="mt-1 flex items-center gap-1.5 text-sm font-black text-df-tx">
              {validationState === 'success' ? (
                <CheckCircle2 size={15} className="text-df-mint" />
              ) : validationState === 'warning' ? (
                <ShieldCheck size={15} className="text-df-amber" />
              ) : validationState === 'failed' ? (
                <AlertTriangle size={15} className="text-df-rose" />
              ) : (
                <Sparkles size={15} className="text-df-tx4" />
              )}
              <span className="truncate">{validationLabel}</span>
            </div>
          </div>

          <div className="rounded-2xl bg-df-s2 px-3 py-2 bg-df-bg">
            <p className="text-[10px] font-black uppercase tracking-widest text-df-tx4">{t('aiSetup.fallbackLabel')}</p>
            <p className="mt-1 text-sm font-black text-df-tx">
              {fallbackEnabled ? t('aiSetup.fallbackStatusEnabled') : t('aiSetup.fallbackStatusDisabled')}
            </p>
          </div>

          <div className="rounded-2xl bg-df-s2 px-3 py-2 bg-df-bg">
            <p className="text-[10px] font-black uppercase tracking-widest text-df-tx4">{t('aiSetup.localKeys')}</p>
            <p className="mt-1 text-sm font-black text-df-tx">{geminiKeys.length}</p>
          </div>
        </div>

        {validationMessage && (
          <p className="mt-3 truncate rounded-2xl bg-df-s2 px-3 py-2 text-xs font-medium text-df-tx3 bg-df-bg">
            {validationMessage}
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-2">
          {(geminiKeys.length > 0 || connectionStatus === 'missing_local_credentials' || connectionStatus === 'invalid') && (
            <button
              type="button"
              onClick={openGeminiSetup}
              className="inline-flex min-h-10 items-center gap-2 rounded-2xl border border-df-amber/25 bg-df-amber/10 px-3 text-[10px] font-black uppercase tracking-widest text-df-amber transition-colors hover:bg-df-amber/10 dark:text-df-amber"
            >
              <RefreshCcw size={13} />
              {t('aiSetup.validateKeys')}
            </button>
          )}

          {geminiKeys.length > 0 && (
            <button
              type="button"
              onClick={() => void removeProvider()}
              className="inline-flex min-h-10 items-center gap-2 rounded-2xl border border-df-rose/25 bg-df-rose/10 px-3 text-[10px] font-black uppercase tracking-widest text-df-rose transition-colors hover:bg-df-rose/10 dark:text-df-rose"
            >
              <Trash2 size={13} />
              {t('aiSetup.removeAllKeys')}
            </button>
          )}

          {geminiKeys.length === 0 && (
            <button
              type="button"
              onClick={() => void skipAISetup()}
              className="inline-flex min-h-10 items-center gap-2 rounded-2xl border border-df-line px-3 text-[10px] font-black uppercase tracking-widest text-df-tx3 transition-colors hover:border-df-line hover:text-df-tx text-df-tx2 dark:hover:text-white"
            >
              {t('aiSetup.continueWithoutAI')}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
