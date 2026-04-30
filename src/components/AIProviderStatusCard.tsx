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

import { useAIProvider } from '../hooks/useAIProvider';
import { cn } from '../lib/utils';

export function AIProviderStatusCard() {
  const {
    connectionStatus,
    profileMetadata,
    openSetup,
    removeProvider,
    skipAISetup,
    storageLocationLabel,
    storedConfig,
    geminiKeys,
    fallbackEnabled,
    loading,
    selectedModel,
  } = useAIProvider();

  const validationState = storedConfig?.lastValidationState ?? profileMetadata.aiValidationState ?? 'untested';
  const validationMessage = storedConfig?.lastValidationMessage ?? profileMetadata.aiValidationMessage ?? null;
  const lastValidatedAt = storedConfig?.lastValidatedAt ?? profileMetadata.aiLastValidatedAt ?? null;
  const activeKey = geminiKeys.find((entry) => entry.id === storedConfig?.lastSuccessfulKeyId);
  const defaultKey = geminiKeys.find((entry) => entry.isDefault);

  const status = (() => {
    switch (connectionStatus) {
      case 'connected':
        return {
          label: 'Connected',
          tone: 'success',
          description: 'Gemini AI features are available on this device.',
        };
      case 'missing_local_credentials':
        return {
          label: 'Needs Key',
          tone: 'warning',
          description: 'Your profile has Gemini metadata, but this device does not have local keys saved.',
        };
      case 'invalid':
        return {
          label: 'Needs Attention',
          tone: 'warning',
          description: 'The saved Gemini keys need to be validated, updated, or removed.',
        };
      case 'checking':
        return {
          label: 'Checking',
          tone: 'warning',
          description: 'Validating Gemini API keys right now.',
        };
      default:
        return {
          label: 'Not Connected',
          tone: 'neutral',
          description: 'The app still works in static mode. AI features unlock after adding a Gemini API key.',
        };
    }
  })();

  return (
    <div className="space-y-3">
      <h3 className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Google Gemini</h3>

      <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
              <KeyRound size={20} />
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-base font-black tracking-tight text-slate-900 dark:text-white">
                  Google Gemini API Keys
                </h4>
                <span
                  className={cn(
                    'rounded-full px-2 py-1 text-[9px] font-black uppercase tracking-widest',
                    status.tone === 'success' &&
                      'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-300',
                    status.tone === 'warning' &&
                      'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-300',
                    status.tone === 'neutral' &&
                      'bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-300',
                  )}
                >
                  {loading ? 'Loading' : status.label}
                </span>
              </div>

              <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                {status.description}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900/70">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Setup
            </p>
            <div className="mt-2 space-y-2">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                Model: {selectedModel ?? 'Not selected'}
              </p>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                Keys: {geminiKeys.length}
              </p>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                Fallback: {fallbackEnabled ? 'Enabled' : 'Disabled'}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900/70">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Validation
            </p>
            <div className="mt-2 flex items-center gap-2">
              {validationState === 'success' ? (
                <CheckCircle2 size={16} className="text-emerald-500" />
              ) : validationState === 'warning' ? (
                <ShieldCheck size={16} className="text-amber-500" />
              ) : validationState === 'failed' ? (
                <AlertTriangle size={16} className="text-rose-500" />
              ) : (
                <Sparkles size={16} className="text-slate-400" />
              )}
              <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                {validationState === 'success'
                  ? 'Validated'
                  : validationState === 'warning'
                    ? 'Validated with warning'
                    : validationState === 'failed'
                      ? 'Failed validation'
                      : 'Not validated yet'}
              </span>
            </div>
            <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              {validationMessage ?? 'No validation note has been recorded yet.'}
            </p>
            <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              {lastValidatedAt
                ? `Last check: ${new Date(lastValidatedAt).toLocaleString()}`
                : 'No live validation timestamp is available yet.'}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900/70 sm:col-span-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Local keys
            </p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                Default: {defaultKey?.label ?? 'None'}
              </p>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                Active: {activeKey?.label ?? 'None yet'}
              </p>
            </div>
            <p className="mt-2 text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              Keys are saved in {storageLocationLabel}. Raw keys are never written to Firestore.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => openSetup(connectionStatus === 'missing_local_credentials' ? 'reconnect' : 'manual')}
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-black dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
          >
            <Link2 size={14} />
            <span>{geminiKeys.length > 0 ? 'Manage keys' : 'Add Gemini key'}</span>
          </button>

          <button
            onClick={() => openSetup(connectionStatus === 'missing_local_credentials' ? 'reconnect' : 'manual')}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-600 transition-all hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            <Settings2 size={14} />
            <span>Change model</span>
          </button>

          {(geminiKeys.length > 0 || connectionStatus === 'missing_local_credentials' || connectionStatus === 'invalid') && (
            <button
              onClick={() => openSetup(connectionStatus === 'missing_local_credentials' ? 'reconnect' : 'manual')}
              className="inline-flex items-center gap-2 rounded-2xl border border-amber-100 bg-amber-50 px-4 py-3 text-xs font-bold uppercase tracking-widest text-amber-700 transition-all hover:bg-amber-100 dark:border-amber-900/40 dark:bg-amber-900/20 dark:text-amber-300 dark:hover:bg-amber-900/30"
            >
              <RefreshCcw size={14} />
              <span>Validate keys</span>
            </button>
          )}

          {geminiKeys.length > 0 && (
            <button
              onClick={() => {
                void removeProvider();
              }}
              className="inline-flex items-center gap-2 rounded-2xl border border-rose-100 bg-rose-50 px-4 py-3 text-xs font-bold uppercase tracking-widest text-rose-600 transition-all hover:bg-rose-100 dark:border-rose-900/40 dark:bg-rose-900/20 dark:text-rose-300 dark:hover:bg-rose-900/30"
            >
              <Trash2 size={14} />
              <span>Remove all keys</span>
            </button>
          )}

          {geminiKeys.length === 0 && (
            <button
              onClick={() => {
                void skipAISetup();
              }}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-500 transition-all hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              <span>Continue without AI</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
