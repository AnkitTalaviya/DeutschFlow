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
      return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300';
    case 'rate_limited':
    case 'quota_exceeded':
      return 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300';
    case 'invalid':
    case 'error':
      return 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-300';
    default:
      return 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300';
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

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/75 p-0 backdrop-blur-md sm:items-center sm:p-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[2rem] bg-white shadow-2xl dark:bg-slate-900 sm:rounded-[2rem]"
          >
            {canClose && (
              <button
                onClick={closeSetup}
                className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 transition-colors hover:text-slate-900 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-white"
                aria-label="Close Gemini settings"
              >
                <X size={18} />
              </button>
            )}

            <div className="overflow-y-auto p-5 sm:p-8">
              <div className="space-y-6">
                <div className="space-y-3 pr-12">
                  <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 dark:border-indigo-900/40 dark:bg-indigo-900/20">
                    <Sparkles size={14} className="text-indigo-600 dark:text-indigo-400" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-300">
                      Google GenAI
                    </span>
                  </div>
                  <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">{title}</h2>
                  <p className="text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                    DeutschFlow stays usable without AI. Add a Gemini API key when you want generated stories,
                    grammar explanations, themed flashcards, and vocabulary enrichment.
                  </p>
                </div>

                <section className="grid gap-4 md:grid-cols-[1fr_auto]">
                  <label className="block space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      Gemini model
                    </span>
                    <select
                      value={selectedModel}
                      onChange={(event) => {
                        void handleModelChange(event.target.value);
                      }}
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-bold text-slate-900 outline-none transition-colors focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    >
                      {models.map((model) => (
                        <option key={model.id} value={model.id}>
                          {model.label}
                        </option>
                      ))}
                    </select>
                    <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                      {models.find((model) => model.id === selectedModel)?.description}
                    </p>
                  </label>

                  <div
                    className={cn(
                      'flex flex-col gap-4 rounded-2xl border p-4 transition-colors sm:flex-row sm:items-center sm:justify-between',
                      fallbackEnabled
                        ? 'border-indigo-200 bg-indigo-50 dark:border-indigo-900/50 dark:bg-indigo-950/30'
                        : 'border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-slate-950',
                    )}
                  >
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        Fallback
                      </p>
                      <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                        Automatic key rotation
                      </p>
                      <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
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
                          ? 'border-indigo-300 bg-white text-indigo-700 shadow-sm dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-300'
                          : 'border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
                      )}
                      role="switch"
                      aria-pressed={fallbackEnabled}
                      aria-label="Toggle Gemini automatic fallback"
                    >
                      <span className="text-[10px] font-black uppercase tracking-widest">
                        {fallbackEnabled ? 'Enabled' : 'Off'}
                      </span>
                      <span
                        className={cn(
                          'relative h-7 w-12 rounded-full transition-colors',
                          fallbackEnabled ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700',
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

                <section className="space-y-4 rounded-3xl border border-slate-100 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        Saved keys
                      </p>
                      <h3 className="mt-1 text-lg font-black tracking-tight text-slate-900 dark:text-white">
                        Gemini API Keys
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleValidateAll()}
                      disabled={validatingAll || geminiKeys.length === 0}
                      className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 disabled:cursor-not-allowed disabled:text-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white dark:disabled:text-slate-600"
                    >
                      {validatingAll ? <Loader2 size={14} className="animate-spin" /> : <RefreshCcw size={14} />}
                      <span>Validate all</span>
                    </button>
                  </div>

                  {geminiKeys.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-5 text-sm font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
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
                            className="rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                          >
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                              <div className="min-w-0 flex-1 space-y-3">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span
                                    className={cn(
                                      'rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-widest',
                                      getStatusTone(key.status),
                                    )}
                                  >
                                    {getGeminiPublicStatusLabel(key.status)}
                                  </span>
                                  {key.isDefault && (
                                    <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-300">
                                      Default
                                    </span>
                                  )}
                                  {isActive && (
                                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-300">
                                      Active
                                    </span>
                                  )}
                                </div>

                                <label className="block space-y-1">
                                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                    Label
                                  </span>
                                  <input
                                    defaultValue={key.label}
                                    onBlur={(event) => {
                                      if (event.target.value.trim() && event.target.value !== key.label) {
                                        void updateGeminiKey({ keyId: key.id, label: event.target.value });
                                      }
                                    }}
                                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                                  />
                                </label>

                                <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                                  <KeyRound size={15} className="text-slate-400" />
                                  <span>{key.maskedKey}</span>
                                  {key.cooldownUntil && (
                                    <span className="text-xs font-medium text-amber-600 dark:text-amber-300">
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
                                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-slate-600 dark:border-slate-700 dark:text-slate-300"
                                  >
                                    <Star size={13} />
                                    Default
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => void handleValidateKey(key.id)}
                                  disabled={isValidating}
                                  className="inline-flex items-center gap-2 rounded-2xl border border-emerald-100 bg-emerald-50 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-emerald-700 disabled:text-emerald-300 dark:border-emerald-900/40 dark:bg-emerald-900/20 dark:text-emerald-300"
                                >
                                  {isValidating ? <Loader2 size={13} className="animate-spin" /> : <CheckCircle2 size={13} />}
                                  Validate
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void removeGeminiKey(key.id)}
                                  className="inline-flex items-center gap-2 rounded-2xl border border-rose-100 bg-rose-50 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-rose-600 dark:border-rose-900/40 dark:bg-rose-900/20 dark:text-rose-300"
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

                <section className="space-y-4 rounded-3xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      Add key
                    </p>
                    <h3 className="mt-1 text-lg font-black tracking-tight text-slate-900 dark:text-white">
                      Save a Gemini API key
                    </h3>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-[0.8fr_1.2fr]">
                    <label className="block space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        Label
                      </span>
                      <input
                        value={keyLabel}
                        onChange={(event) => {
                          setKeyLabel(event.target.value);
                          setFeedback(null);
                        }}
                        placeholder={geminiKeys.length === 0 ? 'Main key' : `Backup key ${geminiKeys.length}`}
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-bold text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </label>

                    <label className="block space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        Gemini API key
                      </span>
                      <div className="flex items-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm focus-within:border-indigo-500 dark:border-slate-700 dark:bg-slate-950">
                        <div className="pl-4 text-slate-400 dark:text-slate-500">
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
                          className="min-w-0 flex-1 bg-transparent px-3 py-4 text-sm font-bold text-slate-900 outline-none placeholder:text-slate-300 dark:text-white dark:placeholder:text-slate-600"
                        />
                        <button
                          type="button"
                          onClick={() => setShowKey((current) => !current)}
                          className="pr-4 text-slate-400 transition-colors hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200"
                          aria-label={showKey ? 'Hide key' : 'Show key'}
                        >
                          {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                      {apiKey && (
                        <p
                          className={cn(
                            'text-xs font-medium',
                            keyValidation.state === 'valid' && 'text-emerald-600 dark:text-emerald-400',
                            keyValidation.state === 'warning' && 'text-amber-600 dark:text-amber-400',
                            keyValidation.state === 'invalid' && 'text-rose-500 dark:text-rose-400',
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
                        'rounded-2xl px-4 py-3 text-sm font-medium',
                        feedback.tone === 'success' &&
                          'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-200',
                        feedback.tone === 'warning' &&
                          'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-200',
                        feedback.tone === 'error' &&
                          'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-200',
                        feedback.tone === 'neutral' &&
                          'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
                      )}
                    >
                      {feedback.text}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => void handleAddKey()}
                    disabled={saving || keyValidation.state === 'invalid'}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-black disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
                  >
                    {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                    <span>{saving ? 'Saving and validating...' : 'Save key'}</span>
                  </button>
                </section>

                <section className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      Storage
                    </p>
                    <p className="mt-2 text-sm font-bold text-slate-800 dark:text-slate-100">{storageLocationLabel}</p>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                      Raw keys stay on this device only. Firestore stores only non-sensitive Gemini metadata.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-4 dark:border-indigo-900/40 dark:bg-indigo-950/20">
                    <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-300">
                      <ShieldCheck size={16} />
                      <p className="text-[10px] font-bold uppercase tracking-widest">Responsible usage</p>
                    </div>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-indigo-700 dark:text-indigo-200">
                      {RESPONSIBLE_USAGE_NOTE}
                    </p>
                  </div>
                </section>
              </div>
            </div>

            <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 dark:border-slate-800 dark:bg-slate-950/60 sm:px-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Static learning mode keeps working without Gemini.
                </p>
                <div className="flex gap-3">
                  {canClose && (
                    <button
                      type="button"
                      onClick={closeSetup}
                      className="rounded-2xl border border-slate-200 px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-500 transition-all hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white"
                    >
                      Close
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      void skipAISetup();
                    }}
                    className="rounded-2xl border border-slate-200 px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-600 transition-all hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white"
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
