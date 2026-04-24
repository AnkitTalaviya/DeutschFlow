import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Link2,
  RefreshCcw,
  Settings2,
  ShieldAlert,
  Sparkles,
  Trash2,
} from 'lucide-react';

import { useAIProvider } from '../hooks/useAIProvider';
import { cn } from '../lib/utils';

function formatConnectionMode(mode: string) {
  switch (mode) {
    case 'api_key':
      return 'API key';
    case 'provider_login':
      return 'Provider sign-in';
    default:
      return 'Not connected';
  }
}

export function AIProviderStatusCard() {
  const {
    connectionStatus,
    providerName,
    profileMetadata,
    openSetup,
    removeProvider,
    skipAISetup,
    storageLocationLabel,
    storedConfig,
    loading,
    providerId,
    selectedModel,
  } = useAIProvider();

  const validationState = storedConfig?.lastValidationState ?? profileMetadata.aiValidationState ?? 'untested';
  const validationMessage = storedConfig?.lastValidationMessage ?? profileMetadata.aiValidationMessage ?? null;
  const lastValidatedAt = storedConfig?.lastValidatedAt ?? profileMetadata.aiLastValidatedAt ?? null;

  const status = (() => {
    switch (connectionStatus) {
      case 'connected':
        return {
          label: 'Connected',
          tone: 'success',
          description: 'AI features are available on this device.',
        };
      case 'missing_local_credentials':
        return {
          label: 'Needs Reconnect',
          tone: 'warning',
          description: 'Your profile remembers a provider, but this device does not have the saved credentials.',
        };
      case 'invalid':
        return {
          label: 'Needs Attention',
          tone: 'warning',
          description: 'The provider is configured, but the saved model or credentials need to be checked.',
        };
      case 'checking':
        return {
          label: 'Checking',
          tone: 'warning',
          description: 'Validating your provider connection right now.',
        };
      case 'unsupported_login':
        return {
          label: 'Provider Sign-In Unavailable',
          tone: 'warning',
          description: 'Direct provider sign-in is not supported in this client-only app. Use an API key instead.',
        };
      default:
        return {
          label: 'Not Connected',
          tone: 'neutral',
          description: 'The app still works, but AI features stay locked until you connect a provider.',
        };
    }
  })();

  return (
    <div className="space-y-3">
      <h3 className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">AI Provider</h3>

      <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
              <Cpu size={20} />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <h4 className="text-base font-black tracking-tight text-slate-900 dark:text-white">Bring Your Own AI</h4>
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

              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  Current provider: {providerName}
                </p>
                <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                  {status.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900/70">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Connection
            </p>
            <div className="mt-2 space-y-2">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                Mode: {formatConnectionMode(profileMetadata.aiConnectionMode)}
              </p>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                Model: {selectedModel ?? 'Not selected'}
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
                <ShieldAlert size={16} className="text-amber-500" />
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
              Storage
            </p>
            <p className="mt-2 text-sm font-bold text-slate-800 dark:text-slate-100">{storageLocationLabel}</p>
            <p className="mt-2 text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              Keys stay only on this device and are never written to Firestore. This is local persistence, not a secure backend vault.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => openSetup(connectionStatus === 'missing_local_credentials' ? 'reconnect' : 'manual')}
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-black dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
          >
            <Link2 size={14} />
            <span>{providerId ? 'Change provider' : 'Connect provider'}</span>
          </button>

          <button
            onClick={() => openSetup(connectionStatus === 'missing_local_credentials' ? 'reconnect' : 'manual')}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-600 transition-all hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            <Settings2 size={14} />
            <span>Change model</span>
          </button>

          {(providerId || connectionStatus === 'missing_local_credentials' || connectionStatus === 'invalid') && (
            <button
              onClick={() => openSetup(connectionStatus === 'missing_local_credentials' ? 'reconnect' : 'manual')}
              className="inline-flex items-center gap-2 rounded-2xl border border-amber-100 bg-amber-50 px-4 py-3 text-xs font-bold uppercase tracking-widest text-amber-700 transition-all hover:bg-amber-100 dark:border-amber-900/40 dark:bg-amber-900/20 dark:text-amber-300 dark:hover:bg-amber-900/30"
            >
              <RefreshCcw size={14} />
              <span>Reconnect</span>
            </button>
          )}

          {(providerId || connectionStatus === 'missing_local_credentials') && (
            <button
              onClick={() => {
                void removeProvider();
              }}
              className="inline-flex items-center gap-2 rounded-2xl border border-rose-100 bg-rose-50 px-4 py-3 text-xs font-bold uppercase tracking-widest text-rose-600 transition-all hover:bg-rose-100 dark:border-rose-900/40 dark:bg-rose-900/20 dark:text-rose-300 dark:hover:bg-rose-900/30"
            >
              <Trash2 size={14} />
              <span>Remove provider</span>
            </button>
          )}

          {!providerId && (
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
