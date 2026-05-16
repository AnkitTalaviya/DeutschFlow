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
      <h3 className="px-4 text-[10px] font-bold uppercase tracking-[0.25em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Google Gemini</h3>

      <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-6 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(201,162,78,0.30)] text-[#C9A24E]">
              <KeyRound size={20} />
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-serif text-base font-semibold tracking-tight text-[#0E2547] dark:text-[#FAF6EC]">
                  Google Gemini API Keys
                </h4>
                <span
                  className={cn(
                    'rounded-full px-2 py-1 text-[9px] font-bold uppercase tracking-widest',
                    status.tone === 'success' &&
                      'bg-[rgba(59,122,77,0.10)] text-[#3B7A4D]',
                    status.tone === 'warning' &&
                      'bg-[rgba(201,162,78,0.10)] text-[#C9A24E]',
                    status.tone === 'neutral' &&
                      'bg-[rgba(14,37,71,0.06)] text-[rgba(14,37,71,0.55)] dark:bg-[rgba(250,246,236,0.06)] dark:text-[rgba(250,246,236,0.55)]',
                  )}
                >
                  {loading ? 'Loading' : status.label}
                </span>
              </div>

              <p className="text-xs font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                {status.description}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-[rgba(14,37,71,0.04)] p-4 dark:bg-[rgba(250,246,236,0.04)]">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
              Setup
            </p>
            <div className="mt-2 space-y-2">
              <p className="text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">
                Model: {selectedModel ?? 'Not selected'}
              </p>
              <p className="text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">
                Keys: {geminiKeys.length}
              </p>
              <p className="text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">
                Fallback: {fallbackEnabled ? 'Enabled' : 'Disabled'}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[rgba(14,37,71,0.04)] p-4 dark:bg-[rgba(250,246,236,0.04)]">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
              Validation
            </p>
            <div className="mt-2 flex items-center gap-2">
              {validationState === 'success' ? (
                <CheckCircle2 size={16} className="text-[#3B7A4D]" />
              ) : validationState === 'warning' ? (
                <ShieldCheck size={16} className="text-[#C9A24E]" />
              ) : validationState === 'failed' ? (
                <AlertTriangle size={16} className="text-[#B3232A]" />
              ) : (
                <Sparkles size={16} className="text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]" />
              )}
              <span className="text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">
                {validationState === 'success'
                  ? 'Validated'
                  : validationState === 'warning'
                    ? 'Validated with warning'
                    : validationState === 'failed'
                      ? 'Failed validation'
                      : 'Not validated yet'}
              </span>
            </div>
            <p className="mt-2 text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              {validationMessage ?? 'No validation note has been recorded yet.'}
            </p>
            <p className="mt-2 text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              {lastValidatedAt
                ? `Last check: ${new Date(lastValidatedAt).toLocaleString()}`
                : 'No live validation timestamp is available yet.'}
            </p>
          </div>

          <div className="rounded-2xl bg-[rgba(14,37,71,0.04)] p-4 dark:bg-[rgba(250,246,236,0.04)] sm:col-span-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
              Local keys
            </p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <p className="text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">
                Default: {defaultKey?.label ?? 'None'}
              </p>
              <p className="text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">
                Active: {activeKey?.label ?? 'None yet'}
              </p>
            </div>
            <p className="mt-2 text-xs font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              Keys are saved in {storageLocationLabel}. Raw keys are never written to Firestore.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => openSetup(connectionStatus === 'missing_local_credentials' ? 'reconnect' : 'manual')}
            className="inline-flex items-center gap-2 rounded-full bg-[#0E2547] px-4 py-3 text-xs font-bold uppercase tracking-widest text-[#FAF6EC] transition-all hover:bg-[#0a1d3a] dark:bg-[#C9A24E] dark:text-[#0E2547] dark:hover:bg-[#d4af5f]"
          >
            <Link2 size={14} />
            <span>{geminiKeys.length > 0 ? 'Manage keys' : 'Add Gemini key'}</span>
          </button>

          <button
            onClick={() => openSetup(connectionStatus === 'missing_local_credentials' ? 'reconnect' : 'manual')}
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(14,37,71,0.15)] bg-white px-4 py-3 text-xs font-bold uppercase tracking-widest text-[rgba(14,37,71,0.70)] transition-all hover:text-[#0E2547] dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.04)] dark:text-[rgba(250,246,236,0.70)] dark:hover:text-[#FAF6EC]"
          >
            <Settings2 size={14} />
            <span>Change model</span>
          </button>

          {(geminiKeys.length > 0 || connectionStatus === 'missing_local_credentials' || connectionStatus === 'invalid') && (
            <button
              onClick={() => openSetup(connectionStatus === 'missing_local_credentials' ? 'reconnect' : 'manual')}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(201,162,78,0.25)] bg-[rgba(201,162,78,0.08)] px-4 py-3 text-xs font-bold uppercase tracking-widest text-[#C9A24E] transition-all hover:bg-[rgba(201,162,78,0.15)]"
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
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(179,35,42,0.20)] bg-[rgba(179,35,42,0.08)] px-4 py-3 text-xs font-bold uppercase tracking-widest text-[#B3232A] transition-all hover:bg-[rgba(179,35,42,0.15)]"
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
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(14,37,71,0.15)] bg-white px-4 py-3 text-xs font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] transition-all hover:text-[#0E2547] dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.04)] dark:text-[rgba(250,246,236,0.55)] dark:hover:text-[#FAF6EC]"
            >
              <span>Continue without AI</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
