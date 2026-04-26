import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Eye, EyeOff, KeyRound, Link2, LogIn, Sparkles, X } from 'lucide-react';

import { useAIProvider } from '../hooks/useAIProvider';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { AIProviderSelector } from './AIProviderSelector';
import { AIRestrictedNotice } from './AIRestrictedNotice';
import { AI_PROVIDERS, resolveProviderModel } from '../lib/ai/providers';
import { validateProviderApiKeyFormat } from '../lib/ai/validation';
import { cn } from '../lib/utils';
import type { AIConnectionMode, AIProviderId } from '../lib/ai/types';

type SetupModeChoice = Exclude<AIConnectionMode, 'none'>;

export function AIProviderSetup() {
  const {
    setupState,
    closeSetup,
    connectWithApiKey,
    requestProviderLogin,
    skipAISetup,
    storageLocationLabel,
    providerId,
    storedConfig,
    selectedModel: storedSelectedModel,
  } = useAIProvider();

  const [selectedProviderId, setSelectedProviderId] = useState<AIProviderId>(providerId ?? 'gemini');
  const [selectedAccessMode, setSelectedAccessMode] = useState<SetupModeChoice>('api_key');
  const [apiKey, setApiKey] = useState('');
  const [selectedModel, setSelectedModel] = useState(resolveProviderModel('gemini', storedSelectedModel));
  const [saving, setSaving] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [feedback, setFeedback] = useState<{
    tone: 'neutral' | 'success' | 'error' | 'warning';
    text: string;
  } | null>(null);

  const isOpen = setupState !== 'hidden';
  const canClose = setupState === 'manual';
  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const nextProviderId = providerId ?? 'gemini';
    setSelectedProviderId(nextProviderId);
    setSelectedAccessMode('api_key');
    setSelectedModel(resolveProviderModel(nextProviderId, storedConfig?.providerId === nextProviderId ? storedConfig.selectedModel : storedSelectedModel));
    setApiKey('');
    setShowKey(false);
    setFeedback(null);
  }, [isOpen, providerId, storedConfig, storedSelectedModel]);

  useEffect(() => {
    setSelectedModel((current) => resolveProviderModel(selectedProviderId, current));
  }, [selectedProviderId]);

  const selectedProvider = AI_PROVIDERS[selectedProviderId];
  const selectedProviderModelOptions = selectedProvider.models;
  const isUpdatingCurrentProvider =
    storedConfig?.providerId === selectedProviderId && storedConfig.connectionMode === 'api_key';
  const isSwitchingProvider =
    Boolean(storedConfig?.providerId) && storedConfig?.providerId !== selectedProviderId;
  const primaryActionLabel = saving
    ? 'Validating and saving...'
    : isUpdatingCurrentProvider
      ? `Update ${selectedProvider.shortName} key`
      : isSwitchingProvider
        ? `Switch to ${selectedProvider.shortName}`
        : `Connect ${selectedProvider.shortName}`;
  const keyValidation = useMemo(
    () => validateProviderApiKeyFormat(selectedProviderId, apiKey),
    [apiKey, selectedProviderId],
  );

  const handleConnect = async () => {
    setSaving(true);
    setFeedback(null);

    try {
      const result = await connectWithApiKey({
        providerId: selectedProviderId,
        apiKey,
        selectedModel,
      });

      setFeedback({
        tone: result.ok ? (result.warning ? 'warning' : 'success') : 'error',
        text: result.message,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleProviderLogin = async () => {
    setSelectedAccessMode('provider_login');
    setFeedback(null);

    const result = await requestProviderLogin(selectedProviderId);
    setFeedback({
      tone: result.unsupported ? 'warning' : result.ok ? 'success' : 'error',
      text: result.message,
    });
  };

  const title =
    setupState === 'reconnect'
      ? 'Reconnect your AI provider'
      : setupState === 'required'
        ? 'Choose your AI provider'
        : 'AI provider settings';

  const subtitle =
    setupState === 'reconnect'
      ? 'Your profile remembers an AI provider, but this device does not have the saved credentials yet.'
      : 'DeutschFlow stays fully usable without AI, but stories, grammar generation, themed vocab, and AI enrichment require your own provider connection.';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/75 p-0 backdrop-blur-md sm:items-center sm:p-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[2.5rem] bg-white shadow-2xl dark:bg-slate-900 sm:rounded-[2.5rem]"
          >
            {canClose && (
              <button
                onClick={closeSetup}
                className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 transition-colors hover:text-slate-900 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-white"
              >
                <X size={18} />
              </button>
            )}

            <div className="overflow-y-auto p-6 sm:p-8">
              <div className="space-y-6">
                <div className="space-y-3 pr-12">
                  <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 dark:border-indigo-900/40 dark:bg-indigo-900/20">
                    <Sparkles size={14} className="text-indigo-600 dark:text-indigo-400" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-300">
                      Bring Your Own AI
                    </span>
                  </div>
                  <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">{title}</h2>
                  <p className="text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">{subtitle}</p>
                </div>

                <AIProviderSelector
                  selectedProviderId={selectedProviderId}
                  onSelect={(nextProviderId) => {
                    setSelectedProviderId(nextProviderId);
                    setSelectedAccessMode('api_key');
                    setSelectedModel(resolveProviderModel(nextProviderId));
                    setFeedback(null);
                  }}
                />

                <section className="space-y-4">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    Choose how to connect
                  </h3>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAccessMode('api_key');
                        setFeedback(null);
                      }}
                      className={cn(
                        'rounded-3xl border p-5 text-left transition-all',
                        selectedAccessMode === 'api_key'
                          ? 'border-indigo-500 bg-indigo-50 shadow-sm dark:border-indigo-400 dark:bg-indigo-900/20'
                          : 'border-slate-100 bg-white hover:border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600',
                      )}
                    >
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        Mode 1
                      </p>
                      <h3 className="mt-2 text-lg font-black tracking-tight text-slate-900 dark:text-white">
                        Use API key
                      </h3>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                        Connect your own {selectedProvider.shortName} API key and pick a model for this device.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        void handleProviderLogin();
                      }}
                      className={cn(
                        'rounded-3xl border p-5 text-left transition-all',
                        selectedAccessMode === 'provider_login'
                          ? 'border-amber-400 bg-amber-50 shadow-sm dark:border-amber-300 dark:bg-amber-900/10'
                          : 'border-slate-100 bg-white hover:border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600',
                      )}
                    >
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        Mode 2
                      </p>
                      <h3 className="mt-2 text-lg font-black tracking-tight text-slate-900 dark:text-white">
                        Sign in with provider
                      </h3>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                        Future-ready architecture. The current app shows honest availability per provider instead of faking OAuth.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        void skipAISetup();
                      }}
                      className="rounded-3xl border border-slate-100 bg-white p-5 text-left transition-all hover:border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        Mode 3
                      </p>
                      <h3 className="mt-2 text-lg font-black tracking-tight text-slate-900 dark:text-white">
                        Continue without AI
                      </h3>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                        Keep flashcards, social, profile, dashboard basics, pronunciation, and public dictionary features.
                      </p>
                    </button>
                  </div>
                </section>

                {selectedAccessMode === 'provider_login' ? (
                  <AIRestrictedNotice
                    eyebrow="Provider Login"
                    title={`Direct ${selectedProvider.shortName} sign-in is unavailable`}
                    description="This app is prepared for a future provider-login mode, but it only enables flows that are technically real and supportable today."
                    reason={selectedProvider.loginAvailabilityMessage}
                    ctaLabel="Use API key instead"
                    onCta={() => {
                      setSelectedAccessMode('api_key');
                      setFeedback(null);
                    }}
                  />
                ) : (
                  <section className="space-y-4 rounded-3xl border border-slate-100 bg-slate-50/70 p-5 dark:border-slate-700 dark:bg-slate-800/70">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        Connect with API key
                      </p>
                      <h3 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
                        {selectedProvider.name}
                      </h3>
                      <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                        {selectedProvider.formatHelp}
                      </p>
                    </div>

                    {isUpdatingCurrentProvider && (
                      <div className="rounded-2xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm font-medium text-indigo-700 dark:border-indigo-900/40 dark:bg-indigo-900/20 dark:text-indigo-200">
                        A {selectedProvider.shortName} key is already saved on this device. Paste a new key here to replace it without removing the provider first.
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <label className="block space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                          Model
                        </span>
                        <select
                          value={selectedModel}
                          onChange={(event) => {
                            setSelectedModel(event.target.value);
                            setFeedback(null);
                          }}
                          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-bold text-slate-900 outline-none transition-colors focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                        >
                          {selectedProviderModelOptions.map((model) => (
                            <option key={model.id} value={model.id}>
                              {model.label}
                            </option>
                          ))}
                        </select>
                        <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                          {selectedProviderModelOptions.find((model) => model.id === selectedModel)?.description}
                        </p>
                      </label>

                      <div className="rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                          Provider note
                        </p>
                        <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                          {selectedProvider.clientUsageNote}
                        </p>
                      </div>
                    </div>

                    <label className="block space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        {selectedProvider.credentialLabel}
                      </span>
                      <div className="flex items-center overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm focus-within:border-indigo-500 dark:border-slate-700 dark:bg-slate-900">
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
                          placeholder={selectedProvider.credentialPlaceholder}
                          className="min-w-0 flex-1 bg-transparent px-3 py-4 text-sm font-bold text-slate-900 outline-none placeholder:text-slate-300 dark:text-white dark:placeholder:text-slate-600"
                        />
                        <button
                          type="button"
                          onClick={() => setShowKey((current) => !current)}
                          className="pr-4 text-slate-400 transition-colors hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200"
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
                            'The key format looks good. We will still run a lightweight live validation before saving.'}
                        </p>
                      )}
                    </label>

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

                    <div className="rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        Storage note
                      </p>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                        Your API key is saved in {storageLocationLabel}. It stays on this device only and is never stored in
                        Firestore. This is convenient persistence, not backend-grade secret management.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        void handleConnect();
                      }}
                      disabled={saving || keyValidation.state === 'invalid'}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-black disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
                    >
                      <Link2 size={16} />
                      <span>{primaryActionLabel}</span>
                    </button>
                  </section>
                )}
              </div>
            </div>

            <div className="border-t border-slate-100 bg-slate-50 px-6 py-4 dark:border-slate-700 dark:bg-slate-950/60 sm:px-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Skip if you want the non-AI learning tools only for now.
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
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-600 transition-all hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white"
                  >
                    <LogIn size={14} />
                    <span>Continue without AI</span>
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
