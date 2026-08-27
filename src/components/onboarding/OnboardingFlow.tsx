import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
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
import { SECTION_LABEL_KEY, type DFSection } from '../../lib/navigation/viewRegistry';
import { CEFR_LEVELS, CEFR_LEVEL_DETAILS } from '../../data/cefrLevels';
import { userApi } from '../../lib/api/index';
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
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-coral">
          {t('onboarding.step', { current: 1, total: 6 })}
        </p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-df-tx">
          {t('onboarding.chooseUsername')}
        </h2>
        <p className="text-sm font-medium leading-relaxed text-df-tx3">
          {t('onboarding.usernameDesc')}
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center overflow-hidden rounded-2xl border border-df-line bg-df-s2 shadow-sm focus-within:border-df-coral">
          <span className="pl-5 text-df-tx4 font-bold text-sm select-none">@</span>
          <input
            ref={inputRef}
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setError(null);
            }}
            onKeyDown={(e) => { if (e.key === 'Enter') void handleSubmit(); }}
            placeholder="yourname"
            className="flex-1 bg-transparent px-3 py-4 text-lg font-bold text-df-tx outline-none placeholder:text-df-tx4"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
        </div>

        {username && !validationError && (
          <p className="flex items-center gap-1.5 text-xs font-medium text-df-mint">
            <CheckCircle2 size={13} />
            {t('onboarding.usernameLooksGood', { username: normalized })}
          </p>
        )}
        {(validationError || error) && (
          <p className="text-xs font-medium text-df-rose">
            {validationError ?? error}
          </p>
        )}

        <p className="text-[10px] font-medium text-df-tx4">
          {t('onboarding.usernameRules')}
        </p>
      </div>

      <button
        onClick={() => void handleSubmit()}
        disabled={saving || Boolean(validationError) || !username.trim()}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-df-coral px-6 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-df-coral-dim disabled:cursor-not-allowed disabled:bg-df-s3 disabled:text-df-tx4"
      >
        {saving ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
        {saving ? t('common.saving') : canContinueWithSavedUsername ? t('onboarding.continueWith', { username: savedUsername }) : t('onboarding.saveUsername')}
      </button>
    </div>
  );
}

// ── Step 2: Avatar ────────────────────────────────────────────────────────────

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
    await userApi.updateMe({ photoURL } as Parameters<typeof userApi.updateMe>[0]);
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
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-coral">
            {t('onboarding.step', { current: 2, total: 6 })}
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-df-tx">
            {t('onboarding.setAvatar')}
          </h2>
          <p className="text-sm font-medium leading-relaxed text-df-tx3">
            {t('onboarding.avatarDesc')}
          </p>
        </div>

        <div className="flex flex-col items-center gap-5 rounded-[2rem] border border-df-line-soft bg-df-s1 p-6 text-center shadow-sm">
          <div className="relative">
            <img
              src={selectedAvatar}
              alt={t('onboarding.selectedAvatar')}
              className="h-32 w-32 rounded-[2rem] border-4 border-df-s1 object-cover shadow-xl"
            />
            <div className="absolute -bottom-2 -right-2 rounded-2xl bg-df-coral p-3 text-white shadow-lg ring-4 ring-df-s1">
              <Palette size={18} />
            </div>
          </div>

          <div>
            <p className="text-sm font-black text-df-tx">
              {t('onboarding.makeItYours')}
            </p>
            <p className="mt-1 text-xs font-medium leading-relaxed text-df-tx3">
              {t('onboarding.avatarStudioDesc')}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-df-line bg-df-s2 px-5 py-3 text-xs font-black uppercase tracking-widest text-df-tx2 transition-colors hover:bg-df-s3"
          >
            <Palette size={16} />
            {t('onboarding.editAvatar')}
          </button>
        </div>

        {error && (
          <p className="rounded-2xl bg-df-rose/10 px-4 py-3 text-sm font-bold text-df-rose">
            {error}
          </p>
        )}

        <button
          onClick={() => void handleContinue()}
          disabled={saving || !selectedAvatar}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-df-coral px-6 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-df-coral-dim disabled:cursor-not-allowed disabled:bg-df-s3 disabled:text-df-tx4"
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

// ── Step 3: Level ─────────────────────────────────────────────────────────────

function LevelStep({ onNext }: { onNext: () => void }) {
  const { t } = useTranslation();
  const { user, profile } = useAuth();
  const [selected, setSelected] = useState<CEFRLevel>((profile?.level as CEFRLevel) ?? 'A1');
  const [saving, setSaving] = useState(false);

  const handleNext = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await userApi.updateMe({ level: selected } as Parameters<typeof userApi.updateMe>[0]);
      onNext();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-coral">
          {t('onboarding.step', { current: 3, total: 6 })}
        </p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-df-tx">
          {t('onboarding.whatsYourLevel')}
        </h2>
        <p className="text-sm font-medium leading-relaxed text-df-tx3">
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
                  ? 'border-df-coral bg-df-coral/10'
                  : 'border-df-line bg-df-s1 hover:bg-df-s2',
              )}
            >
              <span className={cn('text-lg font-black', isSelected ? 'text-df-coral dark:text-df-coral' : 'text-df-tx')}>
                {level}
              </span>
              <span className={cn('text-[11px] font-bold', isSelected ? 'text-df-coral' : 'text-df-tx3')}>
                {detail.label}
              </span>
            </button>
          );
        })}
      </div>

      {selected && (
        <p className="rounded-2xl border border-df-line-soft bg-df-s1 px-4 py-3 text-xs font-medium leading-relaxed text-df-tx3">
          {CEFR_LEVEL_DETAILS[selected].summary}
        </p>
      )}

      <button
        onClick={() => void handleNext()}
        disabled={saving}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-df-coral px-6 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-df-coral-dim disabled:opacity-70"
      >
        {saving ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
        {saving ? t('common.saving') : t('onboarding.continueAsLevel', { level: selected })}
      </button>
    </div>
  );
}

// ── Step 4: what the four tabs are for ────────────────────────────────────────
//
// Onboarding collected five settings and explained nothing. A learner arrived
// at a four-tab app in German having never been told what any of the tabs
// contained, which is a large part of why the app felt confusing before they
// had done anything wrong.

const SECTIONS: { section: DFSection; emoji: string }[] = [
  { section: 'heute',    emoji: '📅' },
  { section: 'lernen',   emoji: '📚' },
  { section: 'sprechen', emoji: '🎙️' },
  { section: 'du',       emoji: '👤' },
];

function TourStep({ onNext }: { onNext: () => void }) {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-coral">
          {t('onboarding.step', { current: 4, total: 6 })}
        </p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-df-tx">
          {t('onboarding.tourTitle')}
        </h2>
        <p className="text-sm font-medium leading-relaxed text-df-tx3">
          {t('onboarding.tourDesc')}
        </p>
      </div>

      <div className="space-y-2.5">
        {SECTIONS.map(({ section, emoji }) => (
          <div
            key={section}
            className="flex items-start gap-3 rounded-2xl border border-df-line bg-df-s1 p-4"
          >
            <span className="text-xl leading-none" aria-hidden="true">{emoji}</span>
            <div className="min-w-0">
              <p className="text-sm font-black text-df-tx">{t(SECTION_LABEL_KEY[section])}</p>
              <p className="mt-0.5 text-[12px] font-medium leading-relaxed text-df-tx4">
                {t(`onboarding.tour.${section}`)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={onNext}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-df-coral px-6 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-df-coral-dim"
      >
        <ArrowRight size={16} />
        {t('common.continue')}
      </button>
    </div>
  );
}

// ── Step 4: how AI is paid for ────────────────────────────────────────────────
//
// This step used to demand a Google Gemini API key before it would let anyone
// past — Continue was literally `disabled` until one was pasted, with a
// low-contrast "skip" link as the only way out. It asked a language learner to
// reason about API key rotation and rate limits at step 4 of signing up, for
// features that already worked for them without a key: every account gets 50
// free credits and the proxy client is created for every signed-in user.
//
// So it leads with the choice instead, defaulted to the path that needs no
// setup. The key form is still here, one tap away, for people who want it.

type AiMode = 'credits' | 'key';

function KeysStep({ onNext }: { onNext: () => void }) {
  const { t } = useTranslation();
  const { addGeminiKey, geminiKeys, storedConfig, removeGeminiKey, skipAISetup } = useAIProvider();
  const selectedModel = resolveProviderModel('gemini', storedConfig?.selectedModel ?? null);

  const [mode, setMode] = useState<AiMode>(geminiKeys.length > 0 ? 'key' : 'credits');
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

  /** Continuing on credits is the default path, not an escape hatch. */
  const handleContinue = async () => {
    if (mode === 'credits' && geminiKeys.length === 0) await skipAISetup();
    onNext();
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-coral">
          {t('onboarding.step', { current: 5, total: 6 })}
        </p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-df-tx">
          {t('onboarding.aiTitle')}
        </h2>
        <p className="text-sm font-medium leading-relaxed text-df-tx3">
          {t('onboarding.aiDesc')}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {([
          { id: 'credits' as const, icon: Sparkles, title: t('billing.sprakoPro'), desc: t('billing.proDesc') },
          { id: 'key' as const, icon: KeyRound, title: t('billing.byoKey'), desc: t('billing.byoKeyDesc') },
        ]).map((option) => {
          const selected = mode === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setMode(option.id)}
              aria-pressed={selected}
              className={cn(
                'flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors',
                selected
                  ? 'border-df-coral bg-df-coral/10'
                  : 'border-df-line bg-df-s1 hover:border-df-s4',
              )}
            >
              <span className={cn('rounded-xl p-2', selected ? 'bg-df-coral text-white' : 'bg-df-s2 text-df-tx3')}>
                <option.icon size={15} />
              </span>
              <span className="flex-1">
                <span className={cn('block text-xs font-black', selected ? 'text-df-coral' : 'text-df-tx')}>
                  {option.title}
                </span>
                <span className="mt-1 block text-[11px] font-medium leading-relaxed text-df-tx4">
                  {option.desc}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {geminiKeys.length > 0 && (
        <div className="space-y-2">
          {geminiKeys.map((key) => (
            <div key={key.id} className="flex items-center justify-between gap-3 rounded-2xl border border-df-line-soft bg-df-s1 px-4 py-3">
              <div className="flex min-w-0 items-center gap-2">
                <CheckCircle2 size={15} className="shrink-0 text-df-mint" />
                <span className="truncate text-sm font-bold text-df-tx">{key.label}</span>
                <span className="shrink-0 text-xs text-df-tx4">{key.maskedKey}</span>
              </div>
              <button
                onClick={() => void removeGeminiKey(key.id)}
                className="shrink-0 text-xs font-bold text-df-rose transition-colors hover:text-df-rose"
              >
                {t('common.remove')}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Only for people who chose to bring a key. It is the same form as
          before, no longer standing between the learner and the app. */}
      {mode === 'key' && (
      <div className="space-y-3 rounded-2xl border border-df-line-soft bg-df-s1 p-4">
        <p className="text-[10px] font-black uppercase tracking-widest text-df-tx4">
          {geminiKeys.length === 0 ? t('onboarding.addFirstKey') : t('onboarding.addAnotherKey')}
        </p>

        <input
          value={keyLabel}
          onChange={(e) => setKeyLabel(e.target.value)}
          placeholder={geminiKeys.length === 0 ? t('onboarding.mainKey') : t('onboarding.backupKey', { n: geminiKeys.length })}
          className="w-full rounded-2xl border border-df-line bg-df-s2 px-4 py-3 text-sm font-bold text-df-tx outline-none placeholder:text-df-tx4 focus:border-df-coral"
        />

        <div className="flex items-center overflow-hidden rounded-2xl border border-df-line bg-df-s2 shadow-sm focus-within:border-df-coral">
          <div className="pl-4 text-df-tx4">
            <KeyRound size={16} />
          </div>
          <input
            type={showKey ? 'text' : 'password'}
            value={apiKey}
            onChange={(e) => { setApiKey(e.target.value); setFeedback(null); }}
            placeholder="AIza..."
            className="min-w-0 flex-1 bg-transparent px-3 py-3.5 text-sm font-bold text-df-tx outline-none placeholder:text-df-tx4"
          />
          <button
            type="button"
            onClick={() => setShowKey((v) => !v)}
            className="pr-4 text-df-tx4 transition-colors hover:text-df-tx2"
          >
            {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        {feedback && (
          <p className={cn('text-xs font-medium', feedback.ok ? 'text-df-mint' : 'text-df-rose')}>
            {feedback.text}
          </p>
        )}

        <button
          onClick={() => void handleAdd()}
          disabled={saving || keyValidation.state === 'invalid' || !apiKey.trim()}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-df-tx px-4 py-3 text-xs font-black uppercase tracking-widest text-df-bg transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:bg-df-s3 disabled:text-df-tx4"
        >
          {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
          {saving ? t('onboarding.validating') : t('onboarding.saveKey')}
        </button>
      </div>
      )}

      <div className="flex flex-col gap-3">
        <button
          onClick={() => void handleContinue()}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-df-coral px-6 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-df-coral-dim"
        >
          <ArrowRight size={16} />
          {geminiKeys.length > 0 ? t('onboarding.continueWithKeys', { count: geminiKeys.length }) : t('common.continue')}
        </button>
        {/* The "skip" link is gone: with the credits card selected by default,
            continuing IS the skip, and it no longer needs an escape hatch. */}
        <p className="text-center text-xs font-medium text-df-tx4">{t('onboarding.aiChangeLater')}</p>
      </div>
    </div>
  );
}

// ── Step 5: Friend Suggestions ────────────────────────────────────────────────

function FriendsStep({ onComplete }: { onComplete: () => void }) {
  const { t } = useTranslation();
  const { profile } = useAuth();
  const { users, loading, error } = useSuggestedUsers(profile);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-coral">
          {t('onboarding.step', { current: 6, total: 6 })}
        </p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-df-tx">
          {t('onboarding.findYourPeople')}
        </h2>
        <p className="text-sm font-medium leading-relaxed text-df-tx3">
          {t('onboarding.findDesc')}
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-8">
          <Loader2 size={24} className="animate-spin text-df-coral" />
        </div>
      ) : error ? (
        <div className="rounded-2xl bg-df-rose/10 px-4 py-3 text-sm font-bold text-df-rose">
          {t('common.loadError')}
        </div>
      ) : users.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-df-line py-10 text-center">
          <Users size={28} className="mx-auto text-df-tx4" />
          <p className="mt-3 text-sm font-medium text-df-tx4">
            {t('onboarding.noSuggestions')}
          </p>
        </div>
      ) : (
        <div className="max-h-[40vh] space-y-3 overflow-y-auto pr-1">
          {users.slice(0, 8).map((suggestion) => (
            <div
              key={suggestion.uid}
              className="flex items-center justify-between gap-3 rounded-2xl border border-df-line-soft bg-df-s1 px-4 py-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                {suggestion.photoURL ? (
                  <img
                    src={suggestion.photoURL}
                    alt={suggestion.displayName}
                    className="h-9 w-9 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-df-coral/15">
                    <UserCheck size={16} className="text-df-coral" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-df-tx">{suggestion.displayName}</p>
                  <p className="text-[10px] font-medium text-df-tx4">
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
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-df-coral px-6 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-df-coral-dim"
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
    { label: 'Tour' },
    { label: 'AI' },
    { label: 'Friends' },
  ];

  return (
    <div className="fixed inset-0 z-[80] flex flex-col overflow-y-auto overscroll-contain bg-df-bg">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between px-6 pb-4 pt-[calc(env(safe-area-inset-top)+1.25rem)]">
        {step > 1 ? (
          <button
            onClick={() => setStep(step - 1)}
            className="rounded-xl p-2 text-df-tx4 transition-colors hover:bg-df-s2 hover:text-df-tx2"
          >
            <ChevronLeft size={20} />
          </button>
        ) : (
          <img src={logo} alt="Sprako AI" className="h-8 w-8 object-contain dark:brightness-0 dark:invert" />
        )}

        {/* Step dots */}
        <div className="flex items-center gap-2">
          {steps.map((s, i) => (
            <div
              key={s.label}
              className={cn(
                'h-2 rounded-full transition-all duration-300',
                i + 1 === step
                  ? 'w-6 bg-df-coral'
                  : i + 1 < step
                    ? 'w-2 bg-df-coral/40'
                    : 'w-2 bg-df-s3',
              )}
            />
          ))}
        </div>
      </div>

      {/* Step content */}
      <div className="flex flex-1 items-start justify-center px-6 py-8">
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
              {step === 4 && <TourStep onNext={() => setStep(5)} />}
              {step === 5 && <KeysStep onNext={() => setStep(6)} />}
              {step === 6 && <FriendsStep onComplete={onComplete} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
