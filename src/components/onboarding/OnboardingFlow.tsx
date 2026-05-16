import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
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
      setError(e.message ?? 'Could not save username. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-indigo-500 dark:text-indigo-400">
          Step 1 of 5
        </p>
        <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          Choose your username
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">
          This is how friends will find you. Edit the suggestion below, then save the handle you want.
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
            @{normalized} looks good
          </p>
        )}
        {(validationError || error) && (
          <p className="text-xs font-medium text-rose-500 dark:text-rose-400">
            {validationError ?? error}
          </p>
        )}

        <p className="text-[10px] font-medium text-slate-400 dark:text-slate-600">
          3–20 characters, lowercase letters, numbers, and underscores only
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <button
          onClick={() => void handleSubmit()}
          disabled={saving || Boolean(validationError) || !username.trim()}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-700 dark:disabled:text-slate-500"
        >
          {saving ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
          {saving ? 'Saving...' : canContinueWithSavedUsername ? `Continue with @${savedUsername}` : 'Save username'}
        </button>
      </div>
    </div>
  );
}

// ── Step 2: Level ─────────────────────────────────────────────────────────────

function AvatarStep({ onNext }: { onNext: () => void }) {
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
      setError('Could not save avatar. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="space-y-8">
        <div className="space-y-2">
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-indigo-500 dark:text-indigo-400">
            Step 2 of 5
          </p>
          <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            Set your avatar
          </h2>
          <p className="text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            Pick how you want to appear to friends, followers, and study partners.
          </p>
        </div>

        <div className="flex flex-col items-center gap-5 rounded-[2rem] border border-slate-100 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="relative">
            <img
              src={selectedAvatar}
              alt="Selected avatar"
              className="h-32 w-32 rounded-[2rem] border-4 border-white object-cover shadow-xl dark:border-slate-800"
            />
            <div className="absolute -bottom-2 -right-2 rounded-2xl bg-indigo-600 p-3 text-white shadow-lg ring-4 ring-white dark:ring-slate-900">
              <Palette size={18} />
            </div>
          </div>

          <div>
            <p className="text-sm font-black text-slate-900 dark:text-white">
              Make it yours
            </p>
            <p className="mt-1 text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              Use a preset or customize hair, clothes, colors, and expression in Avatar Studio.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 text-xs font-black uppercase tracking-widest text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Palette size={16} />
            Edit avatar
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
          {saving ? 'Saving...' : 'Save avatar'}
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
      {/* Header */}
      <div className="space-y-3">
        <p className="df-eyebrow">Schritt 02 · 04</p>
        <h2 className="font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]" style={{ fontSize: '36px', lineHeight: 1.1 }}>
          Wähle dein{' '}
          <em style={{ fontStyle: 'italic', color: '#C9A24E' }}>Niveau.</em>
        </h2>
        <p className="text-sm font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
          Wir passen Vokabular, Geschichten und Grammatikübungen an deinen Stand an.
        </p>
      </div>

      {/* Gold double-rule divider */}
      <div className="df-gold-rule" />

      {/* Level options list */}
      <div className="space-y-0 rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] overflow-hidden">
        {CEFR_LEVELS.map((level, idx) => {
          const detail = CEFR_LEVEL_DETAILS[level];
          const isSelected = selected === level;
          return (
            <button
              key={level}
              onClick={() => setSelected(level)}
              className={cn(
                'w-full flex items-center gap-4 px-5 py-4 text-left transition-colors',
                idx > 0 && 'border-t border-[rgba(14,37,71,0.06)] dark:border-[rgba(250,246,236,0.06)]',
                isSelected
                  ? 'bg-[rgba(201,162,78,0.08)] dark:bg-[rgba(201,162,78,0.08)]'
                  : 'hover:bg-[rgba(14,37,71,0.02)] dark:hover:bg-[rgba(250,246,236,0.02)]',
              )}
              style={isSelected ? { borderLeft: '2px solid #C9A24E' } : { borderLeft: '2px solid transparent' }}
            >
              {/* Level code */}
              <span className={cn(
                'font-serif text-xl font-semibold w-10 shrink-0',
                isSelected ? 'text-[#C9A24E]' : 'text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]'
              )}>
                {level}
              </span>
              {/* Divider */}
              <div className="w-px h-8 bg-[rgba(14,37,71,0.10)] dark:bg-[rgba(250,246,236,0.10)] shrink-0" />
              {/* Title + subtitle */}
              <div className="flex-1 min-w-0">
                <p className={cn(
                  'text-sm font-semibold leading-tight',
                  isSelected ? 'text-[#0E2547] dark:text-[#FAF6EC]' : 'text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)]'
                )}>
                  {detail.label}
                </p>
                <p className="text-[11px] font-medium text-[rgba(14,37,71,0.45)] dark:text-[rgba(250,246,236,0.45)] mt-0.5 leading-tight">
                  {detail.learnerFocus}
                </p>
              </div>
              {/* Radio circle */}
              <div className={cn(
                'h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all',
                isSelected
                  ? 'border-[#C9A24E] bg-[rgba(201,162,78,0.18)]'
                  : 'border-[rgba(14,37,71,0.20)] dark:border-[rgba(250,246,236,0.20)]'
              )}>
                {isSelected && <div className="h-2.5 w-2.5 rounded-full bg-[#C9A24E]" />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Level description */}
      {selected && (
        <p className="rounded-xl border border-[rgba(14,37,71,0.08)] dark:border-[rgba(250,246,236,0.08)] bg-white dark:bg-[#16315A] px-4 py-3 text-[11px] font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
          {CEFR_LEVEL_DETAILS[selected].summary}
        </p>
      )}

      {/* Navy pill CTA */}
      <button
        onClick={() => void handleNext()}
        disabled={saving}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0E2547] dark:bg-[#C9A24E] px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white dark:text-[#0E2547] transition-all hover:opacity-90 disabled:opacity-50"
      >
        {saving ? <Loader2 size={15} className="animate-spin" /> : <ArrowRight size={15} />}
        {saving ? 'Wird gespeichert...' : `Weiter als ${selected}`}
      </button>

      {/* Skip link */}
      <button
        onClick={onNext}
        className="block w-full text-center font-serif text-sm italic underline underline-offset-4 text-[rgba(14,37,71,0.45)] dark:text-[rgba(250,246,236,0.45)] transition-colors hover:text-[#C9A24E]"
      >
        Später anpassen
      </button>
    </div>
  );
}

// ── Step 3: API Keys ──────────────────────────────────────────────────────────

function KeysStep({ onNext }: { onNext: () => void }) {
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
          Step 4 of 5
        </p>
        <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          Add Gemini API keys
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">
          Unlock AI stories, grammar explanations, and themed flashcards. You can add multiple keys as backups — they rotate automatically if one hits a rate limit.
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
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Add key form */}
      <div className="space-y-3 rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          {geminiKeys.length === 0 ? 'Add your first key' : 'Add another key'}
        </p>

        <input
          value={keyLabel}
          onChange={(e) => setKeyLabel(e.target.value)}
          placeholder={geminiKeys.length === 0 ? 'Main key' : `Backup key ${geminiKeys.length}`}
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
          {saving ? 'Validating...' : 'Save key'}
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <button
          onClick={onNext}
          disabled={geminiKeys.length === 0}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-700 dark:disabled:text-slate-500"
        >
          <ArrowRight size={16} />
          Continue{geminiKeys.length > 0 ? ` with ${geminiKeys.length} key${geminiKeys.length > 1 ? 's' : ''}` : ''}
        </button>
        <button
          onClick={() => void handleSkip()}
          className="text-sm font-bold text-slate-400 dark:text-slate-600 hover:text-slate-600 dark:hover:text-slate-400 transition-colors"
        >
          Skip — I'll add keys later
        </button>
      </div>
    </div>
  );
}

// ── Step 4: Friend Suggestions ────────────────────────────────────────────────

function FriendsStep({ onComplete }: { onComplete: () => void }) {
  const { profile } = useAuth();
  const { users, loading } = useSuggestedUsers(profile);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-indigo-500 dark:text-indigo-400">
          Step 5 of 5
        </p>
        <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          Find your people
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">
          Follow learners at your level to stay motivated and compare progress.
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
            No suggestions yet — check back after a few sessions.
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
        Start learning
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
    <div className="fixed inset-0 z-[80] flex flex-col overflow-y-auto overscroll-contain bg-[#FAF6EC] dark:bg-[#0E2547]">
      {/* Subtle gate ornament */}
      <svg
        className="pointer-events-none absolute top-0 right-0 opacity-[0.06]"
        width="220"
        height="220"
        viewBox="0 0 220 220"
        fill="none"
        aria-hidden
      >
        <circle cx="180" cy="40" r="100" stroke="#C9A24E" strokeWidth="1.5" />
        <circle cx="180" cy="40" r="70" stroke="#C9A24E" strokeWidth="1" />
        <circle cx="180" cy="40" r="40" stroke="#C9A24E" strokeWidth="0.5" />
      </svg>

      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-[calc(env(safe-area-inset-top)+1.25rem)] pb-4 shrink-0 relative z-10">
        {/* Brandmark + wordmark */}
        <div className="flex items-center gap-2.5">
          <svg width="22" height="22" viewBox="0 0 40 40">
            <rect x="1" y="1" width="38" height="38" rx="9" fill="currentColor" className="text-[#0E2547] dark:text-[#FAF6EC]"/>
            <path d="M11 10h10c5 0 9 4.4 9 10s-4 10-9 10H11V10Zm5 4v12h4.5c2.7 0 4.7-2.6 4.7-6S23.2 14 20.5 14H16Z" fill="#C9A24E"/>
            <rect x="10" y="9" width="3" height="1.5" fill="#C9A24E"/>
            <rect x="10" y="29.5" width="3" height="1.5" fill="#C9A24E"/>
          </svg>
          <span className="font-serif text-base font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">
            Deutsch<em className="text-[#C9A24E] not-italic font-medium">Flow</em>
          </span>
        </div>

        {/* Gold progress hairline */}
        <div className="flex items-center gap-2">
          {steps.map((s, i) => (
            <div
              key={s.label}
              className="h-0.5 rounded-full transition-all duration-300"
              style={{
                width: i + 1 === step ? 24 : 8,
                backgroundColor: i + 1 <= step ? '#C9A24E' : 'rgba(14,37,71,0.15)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 flex items-start justify-center px-6 py-8 relative z-10">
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
