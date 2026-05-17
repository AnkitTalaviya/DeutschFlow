import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  CirclePlay,
  ClipboardPaste,
  ExternalLink,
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
  WandSparkles,
  X,
} from 'lucide-react';

import { useTranslation } from 'react-i18next';
import { useAIProvider } from '../hooks/useAIProvider';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { getGeminiPublicStatusLabel } from '../lib/ai/geminiKeyManager';
import { AI_PROVIDERS, resolveProviderModel } from '../lib/ai/providers';
import { validateGeminiApiKeyFormat } from '../lib/ai/validation';
import { cn } from '../lib/utils';

const GOOGLE_AI_STUDIO_API_KEYS_URL = 'https://aistudio.google.com/app/apikey';
const GEMINI_API_KEY_DOCS_URL = 'https://ai.google.dev/gemini-api/docs/api-key';
const GEMINI_API_KEY_SHORT_URL = 'https://www.youtube.com/watch?v=Wl_LL-jAf3k';
const GOOGLE_API_KEY_PATTERN = /^AIza[0-9A-Za-z_-]{35}$/;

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
  const { t } = useTranslation();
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
  const [showKey, setShowKey] = useState(true);
  const [saving, setSaving] = useState(false);
  const [validatingAll, setValidatingAll] = useState(false);
  const [validatingKeyId, setValidatingKeyId] = useState<string | null>(null);
  const [showKeyHelp, setShowKeyHelp] = useState(false);
  const [feedback, setFeedback] = useState<{
    tone: 'neutral' | 'success' | 'error' | 'warning';
    text: string;
  } | null>(null);

  const isOpen = setupState !== 'hidden';
  const canClose = setupState === 'manual';
  const models = AI_PROVIDERS.gemini.models;
  const keyValidation = validateGeminiApiKeyFormat(apiKey);
  const suggestedKeyLabel = geminiKeys.length === 0 ? t('aiSetup.mainKeyLabel') : t('aiSetup.backupKeyLabel', { n: geminiKeys.length });
  const saveButtonRef = useRef<HTMLButtonElement>(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) {
      setShowKeyHelp(false);
      return;
    }

    setSelectedModel(resolveProviderModel('gemini', storedConfig?.selectedModel ?? storedSelectedModel));
    setKeyLabel(suggestedKeyLabel);
    setApiKey('');
    setShowKey(true);
    setFeedback(null);
  }, [isOpen, storedConfig?.selectedModel, storedSelectedModel, suggestedKeyLabel]);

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
        apiKey: keyValidation.normalizedValue ?? apiKey.trim(),
        label: keyLabel.trim() || suggestedKeyLabel,
        selectedModel,
        validate: true,
      });

      setFeedback({
        tone: result.ok ? (result.warning ? 'warning' : 'success') : 'error',
        text: result.message,
      });

      if (result.ok || result.warning) {
        setApiKey('');
        setKeyLabel(suggestedKeyLabel);
        setShowKey(true);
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

  const handlePasteFromClipboard = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard?.readText) {
      setFeedback({ tone: 'warning', text: t('aiSetup.clipboardUnavailable') });
      return;
    }

    try {
      const pastedText = (await navigator.clipboard.readText()).trim();

      if (!pastedText) {
        setFeedback({ tone: 'warning', text: t('aiSetup.clipboardEmpty') });
        return;
      }

      if (!GOOGLE_API_KEY_PATTERN.test(pastedText)) {
        setFeedback({ tone: 'warning', text: t('aiSetup.clipboardNoKey') });
        return;
      }

      setApiKey(pastedText);
      setShowKey(true);
      setKeyLabel((current) => current.trim() || suggestedKeyLabel);
      setFeedback({ tone: 'success', text: t('aiSetup.clipboardPasteSuccess') });
      window.requestAnimationFrame(() => saveButtonRef.current?.focus());
    } catch {
      setFeedback({ tone: 'warning', text: t('aiSetup.clipboardPermissionDenied') });
    }
  };

  const title =
    setupState === 'reconnect'
      ? t('aiSetup.reconnectTitle')
      : setupState === 'required'
        ? t('aiSetup.addTitle')
        : t('aiSetup.keysTitle');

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
                aria-label={t('aiSetup.closeGeminiSettings')}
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
                      {t('aiSetup.googleGenAI')}
                    </span>
                  </div>
                  <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">{title}</h2>
                  <p className="text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                    {t('aiSetup.setupDesc')}
                  </p>
                </div>

                <section className="rounded-3xl border border-indigo-100 bg-indigo-50/70 p-4 dark:border-indigo-900/40 dark:bg-indigo-950/20">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-300">
                        <WandSparkles size={19} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-300">
                          {t('aiSetup.keyHelpEyebrow')}
                        </p>
                        <h3 className="mt-1 text-base font-black text-slate-950 dark:text-white">{t('aiSetup.keyHelpTitle')}</h3>
                        <p className="mt-1 max-w-xl text-xs font-medium leading-relaxed text-slate-600 dark:text-slate-300">
                          {t('aiSetup.keyHelpDesc')}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <a
                        href={GOOGLE_AI_STUDIO_API_KEYS_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-white transition-colors hover:bg-black dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
                      >
                        <ExternalLink size={14} />
                        {t('aiSetup.openAIStudio')}
                      </a>
                      <button
                        type="button"
                        onClick={() => void handlePasteFromClipboard()}
                        className="inline-flex items-center gap-2 rounded-2xl border border-indigo-200 bg-white px-4 py-3 text-[10px] font-black uppercase tracking-widest text-indigo-700 transition-colors hover:border-indigo-300 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-200"
                      >
                        <ClipboardPaste size={14} />
                        {t('aiSetup.pasteCopiedKey')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowKeyHelp(true)}
                        className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
                      >
                        <CirclePlay size={14} />
                        {t('aiSetup.showSteps')}
                      </button>
                    </div>
                  </div>
                </section>

                <section className="grid gap-4 md:grid-cols-[1fr_auto]">
                  <label className="block space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      {t('aiSetup.geminiModel')}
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
                        {t('aiSetup.fallbackLabel')}
                      </p>
                      <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                        {t('aiSetup.autoKeyRotation')}
                      </p>
                      <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                        {fallbackEnabled ? t('aiSetup.fallbackEnabledDesc') : t('aiSetup.fallbackDisabledDesc')}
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
                      aria-label={t('aiSetup.toggleFallback')}
                    >
                      <span className="text-[10px] font-black uppercase tracking-widest">
                        {fallbackEnabled ? t('aiSetup.enabled') : t('aiSetup.off')}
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
                        {t('aiSetup.savedKeys')}
                      </p>
                      <h3 className="mt-1 text-lg font-black tracking-tight text-slate-900 dark:text-white">
                        {t('aiSetup.keysTitle')}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleValidateAll()}
                      disabled={validatingAll || geminiKeys.length === 0}
                      className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 disabled:cursor-not-allowed disabled:text-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white dark:disabled:text-slate-600"
                    >
                      {validatingAll ? <Loader2 size={14} className="animate-spin" /> : <RefreshCcw size={14} />}
                      <span>{t('aiSetup.validateAll')}</span>
                    </button>
                  </div>

                  {geminiKeys.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-5 text-sm font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
                      {t('aiSetup.noKeysSaved')}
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
                                      {t('aiSetup.defaultBadge')}
                                    </span>
                                  )}
                                  {isActive && (
                                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-300">
                                      {t('aiSetup.activeBadge')}
                                    </span>
                                  )}
                                </div>

                                <label className="block space-y-1">
                                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                    {t('aiSetup.labelField')}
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
                                      {t('aiSetup.cooldownUntil', { time: new Date(key.cooldownUntil).toLocaleTimeString() })}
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
                                    {t('aiSetup.makeDefault')}
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => void handleValidateKey(key.id)}
                                  disabled={isValidating}
                                  className="inline-flex items-center gap-2 rounded-2xl border border-emerald-100 bg-emerald-50 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-emerald-700 disabled:text-emerald-300 dark:border-emerald-900/40 dark:bg-emerald-900/20 dark:text-emerald-300"
                                >
                                  {isValidating ? <Loader2 size={13} className="animate-spin" /> : <CheckCircle2 size={13} />}
                                  {t('aiSetup.validate')}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void removeGeminiKey(key.id)}
                                  className="inline-flex items-center gap-2 rounded-2xl border border-rose-100 bg-rose-50 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-rose-600 dark:border-rose-900/40 dark:bg-rose-900/20 dark:text-rose-300"
                                >
                                  <Trash2 size={13} />
                                  {t('aiSetup.remove')}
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
                      {t('aiSetup.addKey')}
                    </p>
                    <h3 className="mt-1 text-lg font-black tracking-tight text-slate-900 dark:text-white">
                      {t('aiSetup.saveAKey')}
                    </h3>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-[0.8fr_1.2fr]">
                    <label className="block space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        {t('aiSetup.labelField')}
                      </span>
                      <input
                        value={keyLabel}
                        onChange={(event) => {
                          setKeyLabel(event.target.value);
                          setFeedback(null);
                        }}
                        placeholder={geminiKeys.length === 0 ? t('aiSetup.mainKeyLabel') : t('aiSetup.backupKeyLabel', { n: geminiKeys.length })}
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-bold text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </label>

                    <label className="block space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                          {t('aiSetup.geminiAPIKeyField')}
                        </span>
                        <button
                          type="button"
                          onClick={() => void handlePasteFromClipboard()}
                          className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-indigo-600 transition-colors hover:text-indigo-800 dark:text-indigo-300 dark:hover:text-indigo-200"
                        >
                          <ClipboardPaste size={12} />
                          {t('aiSetup.paste')}
                        </button>
                      </div>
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
                          aria-label={showKey ? t('aiSetup.hideKey') : t('aiSetup.showKey')}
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
                          {keyValidation.message ?? t('aiSetup.keyFormatGood')}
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
                    ref={saveButtonRef}
                    type="button"
                    onClick={() => void handleAddKey()}
                    disabled={saving || keyValidation.state !== 'valid'}
                    className={cn(
                      'inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-4 text-sm font-black uppercase tracking-widest transition-all focus:outline-none focus:ring-4',
                      keyValidation.state === 'valid'
                        ? 'bg-[#0E2547] text-white shadow-lg shadow-[#0E2547]/20 hover:bg-[#091a33] focus:ring-[#0E2547]/25 dark:bg-[#C9A24E] dark:text-slate-950 dark:hover:bg-[#d7b75f] dark:focus:ring-[#C9A24E]/25'
                        : 'bg-slate-200 text-slate-400 dark:bg-slate-700 dark:text-slate-400',
                      (saving || keyValidation.state !== 'valid') && 'cursor-not-allowed shadow-none',
                    )}
                  >
                    {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                    <span>{saving ? t('aiSetup.savingValidating') : t('aiSetup.saveKey')}</span>
                  </button>
                </section>

                <section className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      {t('aiSetup.storage')}
                    </p>
                    <p className="mt-2 text-sm font-bold text-slate-800 dark:text-slate-100">{storageLocationLabel}</p>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                      {t('aiSetup.storageDesc')}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-4 dark:border-indigo-900/40 dark:bg-indigo-950/20">
                    <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-300">
                      <ShieldCheck size={16} />
                      <p className="text-[10px] font-bold uppercase tracking-widest">{t('aiSetup.responsibleUsage')}</p>
                    </div>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-indigo-700 dark:text-indigo-200">
                      {t('aiSetup.responsibleUsageNote')}
                    </p>
                  </div>
                </section>
              </div>
            </div>

            <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 dark:border-slate-800 dark:bg-slate-950/60 sm:px-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t('aiSetup.staticModeNote')}
                </p>
                <div className="flex gap-3">
                  {canClose && (
                    <button
                      type="button"
                      onClick={closeSetup}
                      className="rounded-2xl border border-slate-200 px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-500 transition-all hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white"
                    >
                      {t('common.close')}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      void skipAISetup();
                    }}
                    className="rounded-2xl border border-slate-200 px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-600 transition-all hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white"
                  >
                    {t('aiSetup.continueWithoutAI')}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          <AnimatePresence>
            {showKeyHelp && (
              <div className="fixed inset-0 z-[80] flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-4">
                <motion.div
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 18, scale: 0.98 }}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="gemini-key-help-title"
                  className="relative w-full max-w-xl overflow-hidden rounded-t-[2rem] bg-white shadow-2xl dark:bg-slate-900 sm:rounded-[2rem]"
                >
                  <button
                    type="button"
                    onClick={() => setShowKeyHelp(false)}
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 transition-colors hover:text-slate-900 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-white"
                    aria-label={t('aiSetup.closeKeyHelp')}
                  >
                    <X size={18} />
                  </button>

                  <div className="space-y-5 p-5 sm:p-6">
                    <div className="pr-12">
                      <p className="text-[10px] font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-300">
                        {t('aiSetup.keyHelpEyebrow')}
                      </p>
                      <h3 id="gemini-key-help-title" className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-white">
                        {t('aiSetup.keyHelpDialogTitle')}
                      </h3>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                        {t('aiSetup.keyHelpDialogDesc')}
                      </p>
                    </div>

                    <div className="grid gap-3">
                      {[
                        {
                          step: '1',
                          title: t('aiSetup.keyHelpStep1Title'),
                          desc: t('aiSetup.keyHelpStep1Desc'),
                        },
                        {
                          step: '2',
                          title: t('aiSetup.keyHelpStep2Title'),
                          desc: t('aiSetup.keyHelpStep2Desc'),
                        },
                        {
                          step: '3',
                          title: t('aiSetup.keyHelpStep3Title'),
                          desc: t('aiSetup.keyHelpStep3Desc'),
                        },
                      ].map((item) => (
                        <div
                          key={item.step}
                          className="grid grid-cols-[2.5rem_1fr] gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-sm font-black text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-300">
                            {item.step}
                          </div>
                          <div>
                            <p className="text-sm font-black text-slate-900 dark:text-white">{item.title}</p>
                            <p className="mt-1 text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">
                      <a
                        href={GOOGLE_AI_STUDIO_API_KEYS_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-black dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
                      >
                        <ExternalLink size={14} />
                        {t('aiSetup.openAIStudio')}
                      </a>
                      <a
                        href={GEMINI_API_KEY_SHORT_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-xs font-black uppercase tracking-widest text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white"
                      >
                        <CirclePlay size={14} />
                        {t('aiSetup.watchShortGuide')}
                      </a>
                      <button
                        type="button"
                        onClick={() => void handlePasteFromClipboard()}
                        className="inline-flex items-center justify-center gap-2 rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-xs font-black uppercase tracking-widest text-indigo-700 transition-colors hover:border-indigo-300 dark:border-indigo-800 dark:bg-indigo-950/30 dark:text-indigo-200"
                      >
                        <ClipboardPaste size={14} />
                        {t('aiSetup.pasteCopiedKey')}
                      </button>
                      <a
                        href={GEMINI_API_KEY_DOCS_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-xs font-black uppercase tracking-widest text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white"
                      >
                        <ExternalLink size={14} />
                        {t('aiSetup.googleHelp')}
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>
  );
}
