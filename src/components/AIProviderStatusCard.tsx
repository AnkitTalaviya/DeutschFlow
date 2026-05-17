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
      <p className="px-1 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
        {t('aiSetup.googleGemini')}
      </p>

      <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300">
              <KeyRound size={18} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-black text-slate-900 dark:text-white">{t('aiSetup.googleGeminiAPIKeys')}</h3>
                <span
                  className={cn(
                    'rounded-full px-2 py-1 text-[9px] font-black uppercase tracking-widest',
                    status.tone === 'success' &&
                      'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-300',
                    status.tone === 'warning' &&
                      'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-300',
                    status.tone === 'neutral' &&
                      'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300',
                  )}
                >
                  {loading ? t('aiSetup.statusLoading') : status.label}
                </span>
              </div>
              <p className="mt-1 text-xs font-bold text-slate-400 dark:text-slate-500">
                {selectedModel ?? t('aiSetup.notSelected')} · {t('aiSetup.keysStat', { count: geminiKeys.length })}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={openGeminiSetup}
              className="inline-flex min-h-10 items-center gap-2 rounded-2xl bg-slate-950 px-3 text-[10px] font-black uppercase tracking-widest text-white transition-colors hover:bg-black dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
            >
              <Link2 size={13} />
              {geminiKeys.length > 0 ? t('aiSetup.manageKeys') : t('aiSetup.addGeminiKey')}
            </button>

            <button
              type="button"
              onClick={openGeminiSetup}
              className="inline-flex min-h-10 items-center gap-2 rounded-2xl border border-slate-200 px-3 text-[10px] font-black uppercase tracking-widest text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white"
            >
              <Settings2 size={13} />
              {t('aiSetup.changeModel')}
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 px-3 py-2 dark:bg-slate-950">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t('aiSetup.validation')}</p>
            <div className="mt-1 flex items-center gap-1.5 text-sm font-black text-slate-800 dark:text-slate-100">
              {validationState === 'success' ? (
                <CheckCircle2 size={15} className="text-emerald-500" />
              ) : validationState === 'warning' ? (
                <ShieldCheck size={15} className="text-amber-500" />
              ) : validationState === 'failed' ? (
                <AlertTriangle size={15} className="text-rose-500" />
              ) : (
                <Sparkles size={15} className="text-slate-400" />
              )}
              <span className="truncate">{validationLabel}</span>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 px-3 py-2 dark:bg-slate-950">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t('aiSetup.fallbackLabel')}</p>
            <p className="mt-1 text-sm font-black text-slate-800 dark:text-slate-100">
              {fallbackEnabled ? t('aiSetup.fallbackStatusEnabled') : t('aiSetup.fallbackStatusDisabled')}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 px-3 py-2 dark:bg-slate-950">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t('aiSetup.localKeys')}</p>
            <p className="mt-1 text-sm font-black text-slate-800 dark:text-slate-100">{geminiKeys.length}</p>
          </div>
        </div>

        {validationMessage && (
          <p className="mt-3 truncate rounded-2xl bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500 dark:bg-slate-950 dark:text-slate-400">
            {validationMessage}
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-2">
          {(geminiKeys.length > 0 || connectionStatus === 'missing_local_credentials' || connectionStatus === 'invalid') && (
            <button
              type="button"
              onClick={openGeminiSetup}
              className="inline-flex min-h-10 items-center gap-2 rounded-2xl border border-amber-100 bg-amber-50 px-3 text-[10px] font-black uppercase tracking-widest text-amber-700 transition-colors hover:bg-amber-100 dark:border-amber-900/40 dark:bg-amber-900/20 dark:text-amber-300"
            >
              <RefreshCcw size={13} />
              {t('aiSetup.validateKeys')}
            </button>
          )}

          {geminiKeys.length > 0 && (
            <button
              type="button"
              onClick={() => void removeProvider()}
              className="inline-flex min-h-10 items-center gap-2 rounded-2xl border border-rose-100 bg-rose-50 px-3 text-[10px] font-black uppercase tracking-widest text-rose-600 transition-colors hover:bg-rose-100 dark:border-rose-900/40 dark:bg-rose-900/20 dark:text-rose-300"
            >
              <Trash2 size={13} />
              {t('aiSetup.removeAllKeys')}
            </button>
          )}

          {geminiKeys.length === 0 && (
            <button
              type="button"
              onClick={() => void skipAISetup()}
              className="inline-flex min-h-10 items-center gap-2 rounded-2xl border border-slate-200 px-3 text-[10px] font-black uppercase tracking-widest text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white"
            >
              {t('aiSetup.continueWithoutAI')}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
