import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Palette,
  Save,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';

import { useAuth } from '../../hooks/useAuth';
import { useAIProvider } from '../../hooks/useAIProvider';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useSuggestedUsers } from '../../hooks/useSuggestedUsers';
import { validateUsername, normalizeUsername, changeUsernameOnce, suggestUsernameFromIdentity } from '../../lib/social/usernameService';
import { validateGeminiApiKeyFormat } from '../../lib/ai/validation';
import { resolveProviderModel } from '../../lib/ai/providers';
import { CEFR_LEVELS, CEFR_LEVEL_DETAILS } from '../../data/cefrLevels';
import { COLLECTIONS, DATABASE_ID, databases } from '../../lib/appwrite';
import { FollowButton } from '../social/FollowButton';
import { AvatarPicker, buildAvatarOptions } from '../settings/AvatarPicker';
import { cn } from '../../lib/utils';
import type { CEFRLevel } from '../../types';
import logo from '../../assets/icon-mark.svg?url';

interface OnboardingFlowProps {
  onComplete: () => void;
}

// ── Step 1: Username ──────────────────────────────────────────────────────────

function UsernameStep({ onNext }: { onNext: () => void }) {
  const { t } = useTranslation();
  const { user, profile } = useAuth();
  const [username, setUsername] = useState(() =>
    profile?.username || suggestUsernameFromIdentity(profile?.displayName, profile?.email),
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!username.trim() && profile) {
      setUsername(profile.username || suggestUsernameFromIdentity(profile.displayName, profile.email));
    }
  }, [profile, username]);

  const normalized = normalizeUsername(username);
  const validationError = username ? validateUsername(normalized) : null;
  const savedUsername = normalizeUsername(profile?.username ?? '');
  const canContinueWithSavedUsername = Boolean(profile?.usernameLocked && savedUsername && normalized === savedUsername);

  const handleSubmit = async () => {
    if (!user || !profile) return;
    const err = validateUsername(normalized);
    if (err) { setError(err); return; }

    if (canContinueWithSavedUsername) {
      onNext();
      return;
    }

    setSaving(true);
    setError(null);
    try {
      await changeUsernameOnce({ uid: user.uid, currentUsername: profile.username, nextUsername: normalized });
      onNext();
    } catch (e: any) {
      setError(e.message ?? t('onboarding.usernameSaveFailed'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-indigo-500 dark:text-indigo-400">
          {t('onboarding.step', { current: 1, total: 5 })}
        </p>
        <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          {t('onboarding.chooseUsername')}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">
          {t('onboarding.usernameDesc')}
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm focus-within:border-indigo-500 dark:border-slate-700 dark:bg-slate-800">
          <span className="pl-5 text-slate-400 dark:text-slate-500 font-bold text-sm select-none">@</span>
          <input
            ref={inputRef}
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setError(null);
            }}
            onKeyDown={(e) => { if (e.key === 'Enter') void handleSubmit(); }}
            placeholder="yourname"
            className="flex-1 bg-transparent px-3 py-4 text-lg font-bold text-slate-900 outline-none placeholder:text-slate-300 dark:text-white dark:placeholder:text-slate-600"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
        </div>

        {username && !validationError && (
          <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 size={13} />
            {t('onboarding.usernameLooksGood', { username: normalized })}
          </p>
        )}
        {(validationError || error) && (
          <p className="text-xs font-medium text-rose-500 dark:text-rose-400">
            {validationError ?? error}
          </p>
        )}

        <p className="text-[10px] font-medium text-slate-400 dark:text-slate-600">
          {t('onboarding.usernameRules')}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <button
          onClick={() => void handleSubmit()}
          disabled={saving || Boolean(validationError) || !username.trim()}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-700 dark:disabled:text-slate-500"
        >
          {saving ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
          {saving ? t('common.saving') : canContinueWithSavedUsername ? t('onboarding.continueWith', { username: savedUsername }) : t('onboarding.saveUsername')}
        </button>
      </div>
    </div>
  );
}

// ── Step 2: Level ─────────────────────────────────────────────────────────────

function AvatarStep({ onNext }: { onNext: () => void }) {
  const { t } = useTranslation();
  const { user, profile } = useAuth();
  const fallbackAvatar = user ? buildAvatarOptions(user.uid)[0] : '';
  const [selectedAvatar, setSelectedAvatar] = useState(profile?.photoURL || fallbackAvatar);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedAvatar && (profile?.photoURL || fallbackAvatar)) {
      setSelectedAvatar(profile?.photoURL || fallbackAvatar);
    }
  }, [fallbackAvatar, profile?.photoURL, selectedAvatar]);

  const saveAvatar = async (photoURL: string) => {
    if (!user) return;
    await databases.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.users,
      documentId: user.uid,
      data: {
        photoURL,
        updatedAt: new Date().toISOString(),
      },
    });
    setSelectedAvatar(photoURL);
  };

  const handleContinue = async () => {
    if (!user || !selectedAvatar) return;
    setSaving(true);
    setError(null);
    try {
      if (selectedAvatar !== profile?.photoURL) {
        await saveAvatar(selectedAvatar);
      }
      onNext();
    } catch {
      setError(t('onboarding.avatarSaveFailed'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="space-y-8">
        <div className="space-y-2">
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-indigo-500 dark:text-indigo-400">
            {t('onboarding.step', { current: 2, total: 5 })}
          </p>
          <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            {t('onboarding.setAvatar')}
          </h2>
          <p className="text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            {t('onboarding.avatarDesc')}
          </p>
        </div>

        <div className="flex flex-col items-center gap-5 rounded-[2rem] border border-slate-100 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="relative">
            <img
              src={selectedAvatar}
              alt={t('onboarding.selectedAvatar')}
              className="h-32 w-32 rounded-[2rem] border-4 border-white object-cover shadow-xl dark:border-slate-800"
            />
            <div className="absolute -bottom-2 -right-2 rounded-2xl bg-indigo-600 p-3 text-white shadow-lg ring-4 ring-white dark:ring-slate-900">
              <Palette size={18} />
            </div>
          </div>

          <div>
            <p className="text-sm font-black text-slate-900 dark:text-white">
              {t('onboarding.makeItYours')}
            </p>
            <p className="mt-1 text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              {t('onboarding.avatarStudioDesc')}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 text-xs font-black uppercase tracking-widest text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Palette size={16} />
            {t('onboarding.editAvatar')}
          </button>
        </div>

        {error && (
          <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-600 dark:bg-rose-950/30 dark:text-rose-400">
            {error}
          </p>
        )}

        <button
          onClick={() => void handleContinue()}
          disabled={saving || !selectedAvatar}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-700 dark:disabled:text-slate-500"
        >
          {saving ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
          {saving ? t('common.saving') : t('onboarding.saveAvatar')}
        </button>
      </div>

      {pickerOpen && user && (
        <AvatarPicker
          uid={user.uid}
          currentPhotoURL={selectedAvatar}
          onSelect={saveAvatar}
          onClose={() => setPickerOpen(false)}
        />
      )}
    </>
  );
}

function LevelStep({ onNext }: { onNext: () => void }) {
  const { t } = useTranslation();
  const { user, profile } = useAuth();
  const [selected, setSelected] = useState<CEFRLevel>((profile?.level as CEFRLevel) ?? 'A1');
  const [saving, setSaving] = useState(false);

  const handleNext = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await databases.updateDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.users,
        documentId: user.uid,
        data: { level: selected },
      });
      onNext();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-indigo-500 dark:text-indigo-400">
          {t('onboarding.step', { current: 3, total: 5 })}
        </p>
        <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          {t('onboarding.whatsYourLevel')}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">
          {t('onboarding.levelDesc')}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {CEFR_LEVELS.map((level) => {
          const detail = CEFR_LEVEL_DETAILS[level];
          const isSelected = selected === level;
          return (
            <button
              key={level}
              onClick={() => setSelected(level)}
              className={cn(
                'flex flex-col items-start gap-1 rounded-2xl border-2 p-4 text-left transition-all',
                isSelected
                  ? 'border-indigo-600 bg-indigo-50 dark:border-indigo-500 dark:bg-indigo-950/30'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-600',
              )}
            >
              <span className={cn('text-lg font-black', isSelected ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-900 dark:text-white')}>
                {level}
              </span>
              <span className={cn('text-[11px] font-bold', isSelected ? 'text-indigo-500 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400')}>
                {detail.label}
              </span>
            </button>
          );
        })}
      </div>

      {selected && (
        <p className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-xs font-medium leading-relaxed text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          {CEFR_LEVEL_DETAILS[selected].summary}
        </p>
      )}

      <button
        onClick={() => void handleNext()}
        disabled={saving}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-indigo-700 disabled:opacity-70"
      >
        {saving ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
        {saving ? t('common.saving') : t('onboarding.continueAsLevel', { level: selected })}
      </button>
    </div>
  );
}

// ── Step 3: API Keys ──────────────────────────────────────────────────────────

function KeysStep({ onNext }: { onNext: () => void }) {
  const { t } = useTranslation();
  const { addGeminiKey, geminiKeys, storedConfig, removeGeminiKey, skipAISetup } = useAIProvider();
  const selectedModel = resolveProviderModel('gemini', storedConfig?.selectedModel ?? null);

  const [apiKey, setApiKey] = useState('');
  const [keyLabel, setKeyLabel] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const keyValidation = validateGeminiApiKeyFormat(apiKey);

  const handleAdd = async () => {
    setSaving(true);
    setFeedback(null);
    try {
      const result = await addGeminiKey({ apiKey, label: keyLabel || `Key ${geminiKeys.length + 1}`, selectedModel, validate: true });
      setFeedback({ ok: result.ok, text: result.message });
      if (result.ok || result.warning) {
        setApiKey('');
        setKeyLabel('');
        setShowKey(false);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSkip = async () => {
    await skipAISetup();
    onNext();
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-indigo-500 dark:text-indigo-400">
          {t('onboarding.step', { current: 4, total: 5 })}
        </p>
        <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          {t('onboarding.addGeminiKeys')}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">
          {t('onboarding.geminiDesc')}
        </p>
      </div>

      {/* Saved keys */}
      {geminiKeys.length > 0 && (
        <div className="space-y-2">
          {geminiKeys.map((key) => (
            <div key={key.id} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2 min-w-0">
                <CheckCircle2 size={15} className="shrink-0 text-emerald-500" />
                <span className="text-sm font-bold text-slate-800 dark:text-white truncate">{key.label}</span>
                <span className="text-xs text-slate-400 shrink-0">{key.maskedKey}</span>
              </div>
              <button
                onClick={() => void removeGeminiKey(key.id)}
                className="text-xs font-bold text-rose-400 hover:text-rose-600 transition-colors shrink-0"
              >
                {t('common.remove')}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Add key form */}
      <div className="space-y-3 rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          {geminiKeys.length === 0 ? t('onboarding.addFirstKey') : t('onboarding.addAnotherKey')}
        </p>

        <input
          value={keyLabel}
          onChange={(e) => setKeyLabel(e.target.value)}
          placeholder={geminiKeys.length === 0 ? t('onboarding.mainKey') : t('onboarding.backupKey', { n: geminiKeys.length })}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />

        <div className="flex items-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm focus-within:border-indigo-500 dark:border-slate-700 dark:bg-slate-950">
          <div className="pl-4 text-slate-400 dark:text-slate-500">
            <KeyRound size={16} />
          </div>
          <input
            type={showKey ? 'text' : 'password'}
            value={apiKey}
            onChange={(e) => { setApiKey(e.target.value); setFeedback(null); }}
            placeholder="AIza..."
            className="min-w-0 flex-1 bg-transparent px-3 py-3.5 text-sm font-bold text-slate-900 outline-none placeholder:text-slate-300 dark:text-white dark:placeholder:text-slate-600"
          />
          <button
            type="button"
            onClick={() => setShowKey((v) => !v)}
            className="pr-4 text-slate-400 transition-colors hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200"
          >
            {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        {feedback && (
          <p className={cn('text-xs font-medium', feedback.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400')}>
            {feedback.text}
          </p>
        )}

        <button
          onClick={() => void handleAdd()}
          disabled={saving || keyValidation.state === 'invalid' || !apiKey.trim()}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-xs font-black uppercase tracking-widest text-white transition-all hover:bg-black disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
        >
          {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
          {saving ? t('onboarding.validating') : t('onboarding.saveKey')}
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <button
          onClick={onNext}
          disabled={geminiKeys.length === 0}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-700 dark:disabled:text-slate-500"
        >
          <ArrowRight size={16} />
          {geminiKeys.length > 0 ? t('onboarding.continueWithKeys', { count: geminiKeys.length }) : t('common.continue')}
        </button>
        <button
          onClick={() => void handleSkip()}
          className="text-sm font-bold text-slate-400 dark:text-slate-600 hover:text-slate-600 dark:hover:text-slate-400 transition-colors"
        >
          {t('onboarding.skipKeys')}
        </button>
      </div>
    </div>
  );
}

// ── Step 4: Friend Suggestions ────────────────────────────────────────────────

function FriendsStep({ onComplete }: { onComplete: () => void }) {
  const { t } = useTranslation();
  const { profile } = useAuth();
  const { users, loading } = useSuggestedUsers(profile);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-indigo-500 dark:text-indigo-400">
          {t('onboarding.step', { current: 5, total: 5 })}
        </p>
        <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          {t('onboarding.findYourPeople')}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">
          {t('onboarding.findDesc')}
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-8">
          <Loader2 size={24} className="animate-spin text-indigo-400" />
        </div>
      ) : users.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 py-10 text-center">
          <Users size={28} className="mx-auto text-slate-300 dark:text-slate-700" />
          <p className="mt-3 text-sm font-medium text-slate-400 dark:text-slate-600">
            {t('onboarding.noSuggestions')}
          </p>
        </div>
      ) : (
        <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-1">
          {users.slice(0, 8).map((suggestion) => (
            <div
              key={suggestion.uid}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-3 min-w-0">
                {suggestion.photoURL ? (
                  <img
                    src={suggestion.photoURL}
                    alt={suggestion.displayName}
                    className="h-9 w-9 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <div className="h-9 w-9 rounded-full bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center shrink-0">
                    <UserCheck size={16} className="text-indigo-500" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{suggestion.displayName}</p>
                  <p className="text-[10px] font-medium text-slate-400 dark:text-slate-500">
                    {suggestion.username ? `@${suggestion.username}` : ''}{suggestion.username && suggestion.level ? ' · ' : ''}{suggestion.level ?? ''}
                  </p>
                </div>
              </div>
              <FollowButton targetUid={suggestion.uid} compact />
            </div>
          ))}
        </div>
      )}

      <button
        onClick={onComplete}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-indigo-700"
      >
        <Sparkles size={16} />
        {t('onboarding.startLearning')}
      </button>
    </div>
  );
}

// ── Main flow ─────────────────────────────────────────────────────────────────

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  useBodyScrollLock(true);

  const [step, setStep] = useState(1);

  const steps = [
    { label: 'Username' },
    { label: 'Avatar' },
    { label: 'Level' },
    { label: 'API Keys' },
    { label: 'Friends' },
  ];

  return (
    <div className="fixed inset-0 z-[80] flex flex-col overflow-y-auto overscroll-contain bg-white dark:bg-slate-950">
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-[calc(env(safe-area-inset-top)+1.25rem)] pb-4 shrink-0">
        <img src={logo} alt="DeutschFlow AI" className="h-8 w-8 object-contain dark:brightness-0 dark:invert" />

        {/* Step dots */}
        <div className="flex items-center gap-2">
          {steps.map((s, i) => (
            <div
              key={s.label}
              className={cn(
                'h-2 rounded-full transition-all duration-300',
                i + 1 === step
                  ? 'w-6 bg-indigo-600'
                  : i + 1 < step
                    ? 'w-2 bg-indigo-300 dark:bg-indigo-700'
                    : 'w-2 bg-slate-200 dark:bg-slate-800',
              )}
            />
          ))}
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 flex items-start justify-center px-6 py-8">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.22 }}
            >
              {step === 1 && <UsernameStep onNext={() => setStep(2)} />}
              {step === 2 && <AvatarStep onNext={() => setStep(3)} />}
              {step === 3 && <LevelStep onNext={() => setStep(4)} />}
              {step === 4 && <KeysStep onNext={() => setStep(5)} />}
              {step === 5 && <FriendsStep onComplete={onComplete} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
