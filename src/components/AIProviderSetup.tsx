import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  RefreshCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';

import { useAIProvider } from '../hooks/useAIProvider';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { getGeminiPublicStatusLabel } from '../lib/ai/geminiKeyManager';
import { AI_PROVIDERS, resolveProviderModel } from '../lib/ai/providers';
import { validateGeminiApiKeyFormat } from '../lib/ai/validation';
import { cn } from '../lib/utils';

const RESPONSIBLE_USAGE_NOTE =
  'Use API keys that belong to you or that you are authorized to use. Respect Google AI Studio terms, quotas, and rate limits. Automatic fallback is designed for legitimate backup keys, not for bypassing usage policies.';

function getStatusTone(status: string) {
  switch (status) {
    case 'valid':
      return 'bg-[rgba(59,122,77,0.10)] text-[#3B7A4D]';
    case 'rate_limited':
    case 'quota_exceeded':
      return 'bg-[rgba(201,162,78,0.10)] text-[#C9A24E]';
    case 'invalid':
    case 'error':
      return 'bg-[rgba(179,35,42,0.10)] text-[#B3232A]';
    default:
      return 'bg-[rgba(14,37,71,0.06)] text-[rgba(14,37,71,0.55)] dark:bg-[rgba(250,246,236,0.06)] dark:text-[rgba(250,246,236,0.55)]';
  }
}

export function AIProviderSetup() {
  const {
    setupState,
    closeSetup,
    skipAISetup,
    storageLocationLabel,
    storedConfig,
    selectedModel: storedSelectedModel,
    geminiKeys,
    fallbackEnabled,
    addGeminiKey,
    updateGeminiKey,
    removeGeminiKey,
    setDefaultGeminiKey,
    validateGeminiKey,
    validateAllGeminiKeys,
    setGeminiFallbackEnabled,
    setGeminiSelectedModel,
  } = useAIProvider();

  const [keyLabel, setKeyLabel] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [selectedModel, setSelectedModel] = useState(resolveProviderModel('gemini', storedSelectedModel));
  const [showKey, setShowKey] = useState(false);
  const [saving, setSaving] = useState(false);
  const [validatingAll, setValidatingAll] = useState(false);
  const [validatingKeyId, setValidatingKeyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    tone: 'neutral' | 'success' | 'error' | 'warning';
    text: string;
  } | null>(null);

  const isOpen = setupState !== 'hidden';
  const canClose = setupState === 'manual';
  const models = AI_PROVIDERS.gemini.models;
  const keyValidation = validateGeminiApiKeyFormat(apiKey);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setSelectedModel(resolveProviderModel('gemini', storedConfig?.selectedModel ?? storedSelectedModel));
    setKeyLabel('');
    setApiKey('');
    setShowKey(false);
    setFeedback(null);
  }, [isOpen, storedConfig?.selectedModel, storedSelectedModel]);

  const handleModelChange = async (modelId: string) => {
    setSelectedModel(modelId);
    setFeedback(null);
    await setGeminiSelectedModel(modelId);
  };

  const handleAddKey = async () => {
    setSaving(true);
    setFeedback(null);

    try {
      const result = await addGeminiKey({
        apiKey,
        label: keyLabel,
        selectedModel,
        validate: true,
      });

      setFeedback({
        tone: result.ok ? (result.warning ? 'warning' : 'success') : 'error',
        text: result.message,
      });

      if (result.ok || result.warning) {
        setApiKey('');
        setKeyLabel('');
        setShowKey(false);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleValidateKey = async (keyId: string) => {
    setValidatingKeyId(keyId);
    setFeedback(null);

    try {
      const result = await validateGeminiKey(keyId);
      setFeedback({
        tone: result.ok ? (result.warning ? 'warning' : 'success') : 'error',
        text: result.message,
      });
    } finally {
      setValidatingKeyId(null);
    }
  };

  const handleValidateAll = async () => {
    setValidatingAll(true);
    setFeedback(null);

    try {
      const result = await validateAllGeminiKeys();
      setFeedback({
        tone: result.ok ? (result.warning ? 'warning' : 'success') : 'error',
        text: result.message,
      });
    } finally {
      setValidatingAll(false);
    }
  };

  const title =
    setupState === 'reconnect'
      ? 'Reconnect Google Gemini'
      : setupState === 'required'
        ? 'Add Google Gemini'
        : 'Google Gemini API Keys';

  const inputCls = 'w-full rounded-xl border border-[rgba(14,37,71,0.15)] dark:border-[rgba(250,246,236,0.15)] bg-[#FAF6EC] dark:bg-[rgba(250,246,236,0.04)] px-4 py-4 text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC] outline-none focus:border-[#C9A24E] transition-all';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-[#0E2547]/50 p-0 backdrop-blur-md sm:items-center sm:p-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl dark:bg-[#16315A] sm:rounded-3xl"
          >
            {canClose && (
              <button
                onClick={closeSetup}
                className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(14,37,71,0.10)] text-[rgba(14,37,71,0.55)] transition-colors hover:text-[#0E2547] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)] dark:hover:text-[#FAF6EC]"
                aria-label="Close Gemini settings"
              >
                <X size={18} />
              </button>
            )}

            <div className="overflow-y-auto p-5 sm:p-8">
              <div className="space-y-6">
                <div className="space-y-3 pr-12">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(201,162,78,0.25)] bg-[rgba(201,162,78,0.08)] px-3 py-1">
                    <Sparkles size={14} className="text-[#C9A24E]" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A24E]">
                      Google GenAI
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">{title}</h2>
                  <p className="text-sm font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                    DeutschFlow stays usable without AI. Add a Gemini API key when you want generated stories,
                    grammar explanations, themed flashcards, and vocabulary enrichment.
                  </p>
                </div>

                <section className="grid gap-4 md:grid-cols-[1fr_auto]">
                  <label className="block space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                      Gemini model
                    </span>
                    <select
                      value={selectedModel}
                      onChange={(event) => {
                        void handleModelChange(event.target.value);
                      }}
                      className={inputCls}
                    >
                      {models.map((model) => (
                        <option key={model.id} value={model.id}>
                          {model.label}
                        </option>
                      ))}
                    </select>
                    <p className="text-xs font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                      {models.find((model) => model.id === selectedModel)?.description}
                    </p>
                  </label>

                  <div
                    className={cn(
                      'flex flex-col gap-4 rounded-2xl border p-4 transition-colors sm:flex-row sm:items-center sm:justify-between',
                      fallbackEnabled
                        ? 'border-[rgba(201,162,78,0.25)] bg-[rgba(201,162,78,0.06)]'
                        : 'border-[rgba(14,37,71,0.10)] bg-[rgba(14,37,71,0.04)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)]',
                    )}
                  >
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                        Fallback
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">
                        Automatic key rotation
                      </p>
                      <p className="mt-1 text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                        {fallbackEnabled ? 'Backup keys will be tried when the active key is limited.' : 'Only the default key will be used.'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        void setGeminiFallbackEnabled(!fallbackEnabled);
                      }}
                      className={cn(
                        'inline-flex w-fit items-center gap-3 rounded-full border px-3 py-2 transition-colors',
                        fallbackEnabled
                          ? 'border-[rgba(201,162,78,0.30)] bg-white text-[#C9A24E] dark:bg-[rgba(250,246,236,0.04)]'
                          : 'border-[rgba(14,37,71,0.15)] bg-white text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.04)] dark:text-[rgba(250,246,236,0.55)]',
                      )}
                      role="switch"
                      aria-pressed={fallbackEnabled}
                      aria-label="Toggle Gemini automatic fallback"
                    >
                      <span className="text-[10px] font-bold uppercase tracking-widest">
                        {fallbackEnabled ? 'Enabled' : 'Off'}
                      </span>
                      <span
                        className={cn(
                          'relative h-7 w-12 rounded-full transition-colors',
                          fallbackEnabled ? 'bg-[#0E2547] dark:bg-[#C9A24E]' : 'bg-[rgba(14,37,71,0.15)] dark:bg-[rgba(250,246,236,0.15)]',
                        )}
                      >
                        <span
                          className={cn(
                            'absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow-sm transition-transform',
                            fallbackEnabled ? 'translate-x-5' : 'translate-x-0',
                          )}
                        />
                      </span>
                    </button>
                  </div>
                </section>

                <section className="space-y-4 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[rgba(14,37,71,0.04)] p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                        Saved keys
                      </p>
                      <h3 className="mt-1 font-serif text-lg font-semibold text-[#0E2547] dark:text-[#FAF6EC]">
                        Gemini API Keys
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleValidateAll()}
                      disabled={validatingAll || geminiKeys.length === 0}
                      className="inline-flex items-center gap-2 rounded-full border border-[rgba(14,37,71,0.15)] bg-white px-4 py-3 text-xs font-bold uppercase tracking-widest text-[rgba(14,37,71,0.70)] transition-colors hover:text-[#0E2547] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.04)] dark:text-[rgba(250,246,236,0.70)] dark:hover:text-[#FAF6EC]"
                    >
                      {validatingAll ? <Loader2 size={14} className="animate-spin" /> : <RefreshCcw size={14} />}
                      <span>Validate all</span>
                    </button>
                  </div>

                  {geminiKeys.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-[rgba(14,37,71,0.15)] bg-white p-5 text-sm font-medium text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.04)] dark:text-[rgba(250,246,236,0.55)]">
                      No Gemini keys saved yet. Static flashcards, grammar, phrasebook, and manual cards still work.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {geminiKeys.map((key) => {
                        const isActive = storedConfig?.lastSuccessfulKeyId === key.id;
                        const isValidating = validatingKeyId === key.id;

                        return (
                          <div
                            key={key.id}
                            className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]"
                          >
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                              <div className="min-w-0 flex-1 space-y-3">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span
                                    className={cn(
                                      'rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest',
                                      getStatusTone(key.status),
                                    )}
                                  >
                                    {getGeminiPublicStatusLabel(key.status)}
                                  </span>
                                  {key.isDefault && (
                                    <span className="rounded-full bg-[rgba(201,162,78,0.10)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-[#C9A24E]">
                                      Default
                                    </span>
                                  )}
                                  {isActive && (
                                    <span className="rounded-full bg-[rgba(59,122,77,0.10)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-[#3B7A4D]">
                                      Active
                                    </span>
                                  )}
                                </div>

                                <label className="block space-y-1">
                                  <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                                    Label
                                  </span>
                                  <input
                                    defaultValue={key.label}
                                    onBlur={(event) => {
                                      if (event.target.value.trim() && event.target.value !== key.label) {
                                        void updateGeminiKey({ keyId: key.id, label: event.target.value });
                                      }
                                    }}
                                    className="w-full rounded-xl border border-[rgba(14,37,71,0.15)] dark:border-[rgba(250,246,236,0.15)] bg-[#FAF6EC] dark:bg-[rgba(250,246,236,0.04)] px-4 py-3 text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC] outline-none focus:border-[#C9A24E] transition-all"
                                  />
                                </label>

                                <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">
                                  <KeyRound size={15} className="text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]" />
                                  <span>{key.maskedKey}</span>
                                  {key.cooldownUntil && (
                                    <span className="text-xs font-medium text-[#C9A24E]">
                                      Cooldown until {new Date(key.cooldownUntil).toLocaleTimeString()}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-2">
                                {!key.isDefault && (
                                  <button
                                    type="button"
                                    onClick={() => void setDefaultGeminiKey(key.id)}
                                    className="inline-flex items-center gap-2 rounded-full border border-[rgba(14,37,71,0.15)] px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.70)] dark:border-[rgba(250,246,236,0.15)] dark:text-[rgba(250,246,236,0.70)]"
                                  >
                                    <Star size={13} />
                                    Default
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => void handleValidateKey(key.id)}
                                  disabled={isValidating}
                                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(59,122,77,0.25)] bg-[rgba(59,122,77,0.08)] px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-[#3B7A4D] disabled:opacity-40"
                                >
                                  {isValidating ? <Loader2 size={13} className="animate-spin" /> : <CheckCircle2 size={13} />}
                                  Validate
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void removeGeminiKey(key.id)}
                                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(179,35,42,0.20)] bg-[rgba(179,35,42,0.08)] px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-[#B3232A]"
                                >
                                  <Trash2 size={13} />
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>

                <section className="space-y-4 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                      Add key
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-[#0E2547] dark:text-[#FAF6EC]">
                      Save a Gemini API key
                    </h3>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-[0.8fr_1.2fr]">
                    <label className="block space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                        Label
                      </span>
                      <input
                        value={keyLabel}
                        onChange={(event) => {
                          setKeyLabel(event.target.value);
                          setFeedback(null);
                        }}
                        placeholder={geminiKeys.length === 0 ? 'Main key' : `Backup key ${geminiKeys.length}`}
                        className={inputCls}
                      />
                    </label>

                    <label className="block space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                        Gemini API key
                      </span>
                      <div className="flex items-center overflow-hidden rounded-xl border border-[rgba(14,37,71,0.15)] bg-[#FAF6EC] shadow-sm focus-within:border-[#C9A24E] dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.04)]">
                        <div className="pl-4 text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                          <KeyRound size={16} />
                        </div>
                        <input
                          type={showKey ? 'text' : 'password'}
                          value={apiKey}
                          onChange={(event) => {
                            setApiKey(event.target.value);
                            setFeedback(null);
                          }}
                          placeholder="AIza..."
                          className="min-w-0 flex-1 bg-transparent px-3 py-4 text-sm font-bold text-[#0E2547] outline-none placeholder:text-[rgba(14,37,71,0.25)] dark:text-[#FAF6EC] dark:placeholder:text-[rgba(250,246,236,0.25)]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowKey((current) => !current)}
                          className="pr-4 text-[rgba(14,37,71,0.38)] transition-colors hover:text-[#0E2547] dark:text-[rgba(250,246,236,0.38)] dark:hover:text-[#FAF6EC]"
                          aria-label={showKey ? 'Hide key' : 'Show key'}
                        >
                          {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                      {apiKey && (
                        <p
                          className={cn(
                            'text-xs font-medium',
                            keyValidation.state === 'valid' && 'text-[#3B7A4D]',
                            keyValidation.state === 'warning' && 'text-[#C9A24E]',
                            keyValidation.state === 'invalid' && 'text-[#B3232A]',
                          )}
                        >
                          {keyValidation.message ??
                            'The key format looks good. DeutschFlow will run a lightweight validation before saving.'}
                        </p>
                      )}
                    </label>
                  </div>

                  {feedback && (
                    <div
                      className={cn(
                        'rounded-xl px-4 py-3 text-sm font-medium',
                        feedback.tone === 'success' &&
                          'bg-[rgba(59,122,77,0.08)] text-[#3B7A4D]',
                        feedback.tone === 'warning' &&
                          'bg-[rgba(201,162,78,0.08)] text-[#C9A24E]',
                        feedback.tone === 'error' &&
                          'bg-[rgba(179,35,42,0.08)] text-[#B3232A]',
                        feedback.tone === 'neutral' &&
                          'bg-[rgba(14,37,71,0.06)] text-[rgba(14,37,71,0.70)] dark:bg-[rgba(250,246,236,0.06)] dark:text-[rgba(250,246,236,0.70)]',
                      )}
                    >
                      {feedback.text}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => void handleAddKey()}
                    disabled={saving || keyValidation.state === 'invalid'}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0E2547] px-4 py-4 text-sm font-bold uppercase tracking-widest text-[#FAF6EC] transition-all hover:bg-[#0a1d3a] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#C9A24E] dark:text-[#0E2547] dark:hover:bg-[#d4af5f]"
                  >
                    {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                    <span>{saving ? 'Saving and validating...' : 'Save key'}</span>
                  </button>
                </section>

                <section className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[rgba(14,37,71,0.04)] p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)]">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                      Storage
                    </p>
                    <p className="mt-2 text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">{storageLocationLabel}</p>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                      Raw keys stay on this device only. Firestore stores only non-sensitive Gemini metadata.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[rgba(201,162,78,0.25)] bg-[rgba(201,162,78,0.06)] p-4">
                    <div className="flex items-center gap-2 text-[#C9A24E]">
                      <ShieldCheck size={16} />
                      <p className="text-[10px] font-bold uppercase tracking-widest">Responsible usage</p>
                    </div>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)]">
                      {RESPONSIBLE_USAGE_NOTE}
                    </p>
                  </div>
                </section>
              </div>
            </div>

            <div className="border-t border-[rgba(14,37,71,0.08)] bg-[rgba(14,37,71,0.04)] px-5 py-4 dark:border-[rgba(250,246,236,0.08)] dark:bg-[rgba(250,246,236,0.04)] sm:px-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                  Static learning mode keeps working without Gemini.
                </p>
                <div className="flex gap-3">
                  {canClose && (
                    <button
                      type="button"
                      onClick={closeSetup}
                      className="rounded-full border border-[rgba(14,37,71,0.15)] px-4 py-3 text-xs font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] transition-all hover:text-[#0E2547] dark:border-[rgba(250,246,236,0.15)] dark:text-[rgba(250,246,236,0.55)] dark:hover:text-[#FAF6EC]"
                    >
                      Close
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      void skipAISetup();
                    }}
                    className="rounded-full border border-[rgba(14,37,71,0.15)] px-4 py-3 text-xs font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] transition-all hover:text-[#0E2547] dark:border-[rgba(250,246,236,0.15)] dark:text-[rgba(250,246,236,0.55)] dark:hover:text-[#FAF6EC]"
                  >
                    Continue without AI
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
