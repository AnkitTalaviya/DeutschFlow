import { useState, useCallback, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowLeft, Loader2, Users } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../hooks/useAuth';
import { useSRSDeck } from '../../hooks/useSRSDeck';
import { useLearningSession } from '../../hooks/useLearningSession';
import { recordActivity } from '../../lib/progress/activityRewards';
import {
  type GameType,
  type GameDifficulty,
  type GameMode,
  type AcceptedChallengeIntent,
  GAME_CHALLENGE_ACCEPT_KEY,
} from '../../lib/games/gameTypes';
import { buildChallengePool, buildGamePool, GAME_WORD_POOL } from '../../lib/games/wordPool';
import { ArtikelDuell } from './ArtikelDuell';
import { PluralMeister } from './PluralMeister';
import { Wortsuche } from './Wortsuche';
import { Satzbau } from './Satzbau';
import { completeChallenge, sendGameReaction } from '../../lib/games/challengeService';
import type { GameWord } from '../../lib/games/gameTypes';
import { WordDuel } from './WordDuel';
import { SpellingBee } from './SpellingBee';
import { WordScramble } from './WordScramble';
import { ChallengeFriendPicker } from './ChallengeFriendPicker';
import type { AppView } from '../../types';

interface GamesHubProps {
  setView: (view: AppView) => void;
  onBack?: () => void;
}

type Screen = 'hub' | 'playing' | 'result';

interface GameSession {
  gameType: GameType;
  mode: GameMode;
  difficulty: GameDifficulty;
  words: GameWord[];
  seed: number;
  // Set when accepting a friend's challenge
  acceptedChallenge?: AcceptedChallengeIntent;
}

const DIFFICULTY_EMOJI: Record<GameDifficulty, string> = {
  easy: '🟢',
  medium: '🟡',
  hard: '🔴',
};

const GAME_META: Record<GameType, {
  labelKey: string;
  emoji: string;
  bgClass: string;
  wordCount: number;
}> = {
  'word-duel': {
    labelKey: 'games.wordDuel',
    emoji: '⚔️',
    bgClass: 'from-indigo-500 to-indigo-800',
    wordCount: 10,
  },
  'spelling-bee': {
    labelKey: 'games.spellingBee',
    emoji: '🐝',
    bgClass: 'from-amber-400 to-amber-700',
    wordCount: 8,
  },
  'artikel-duell': {
    labelKey: 'games.artikelDuell',
    emoji: '🎯',
    bgClass: 'from-violet-500 to-violet-800',
    wordCount: 12,
  },
  'plural-meister': {
    labelKey: 'games.pluralMeister',
    emoji: '➕',
    bgClass: 'from-sky-500 to-sky-800',
    wordCount: 10,
  },
  'wortsuche': {
    labelKey: 'games.wortsuche',
    emoji: '🔎',
    bgClass: 'from-rose-500 to-rose-800',
    wordCount: 7,
  },
  'satzbau': {
    labelKey: 'games.satzbau',
    emoji: '🧩',
    bgClass: 'from-teal-500 to-teal-800',
    wordCount: 8,
  },
  'word-scramble': {
    labelKey: 'games.wordScramble',
    emoji: '🔀',
    bgClass: 'from-emerald-500 to-emerald-800',
    wordCount: 8,
  },
};

// Derived from the registry, so adding a game to GAME_META is the only step —
// this list used to be a second hand-written copy, and three new games landed
// in the registry without ever appearing on the hub.
const GAME_TYPES = Object.keys(GAME_META) as GameType[];
const DIFFICULTIES: GameDifficulty[] = ['easy', 'medium', 'hard'];

export function GamesHub({ setView, onBack }: GamesHubProps) {
  const { t } = useTranslation();
  const { profile, user } = useAuth();
  const { items } = useSRSDeck();
  const ls = useLearningSession();

  const [screen, setScreen] = useState<Screen>('hub');
  const [session, setSession] = useState<GameSession | null>(null);
  const [lastScore, setLastScore] = useState(0);
  const [savingChallenge, setSavingChallenge] = useState(false);
  const [reactionSent, setReactionSent] = useState(false);
  const [sendingReaction, setSendingReaction] = useState(false);
  const challengeCompletedRef = useRef(false);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Record<GameType, GameDifficulty>>({
    'word-duel': 'medium',
    'spelling-bee': 'medium',
    'word-scramble': 'medium',
    'artikel-duell': 'medium',
    'plural-meister': 'medium',
    'wortsuche': 'medium',
    'satzbau': 'medium',
  });

  // On mount: check if we're arriving from a PendingChallengeModal "Accept & Play"
  useEffect(() => {
    const raw = window.sessionStorage.getItem(GAME_CHALLENGE_ACCEPT_KEY);
    if (!raw) return;
    window.sessionStorage.removeItem(GAME_CHALLENGE_ACCEPT_KEY);

    let intent: AcceptedChallengeIntent;
    try { intent = JSON.parse(raw) as AcceptedChallengeIntent; }
    catch { return; }

    const meta = GAME_META[intent.gameType];
    // Shared pool, not the player's own deck — both sides must get the same round.
    const words = buildChallengePool(meta.wordCount, intent.seed);
    challengeCompletedRef.current = false;
    setReactionSent(false);
    setSession({
      gameType: intent.gameType,
      mode: 'challenge',
      difficulty: intent.difficulty,
      words,
      seed: intent.seed,
      acceptedChallenge: intent,
    });
    setScreen('playing');
  }, [items]);

  const startGame = useCallback((gameType: GameType, mode: GameMode) => {
    const seed = Math.floor(Math.random() * 999999);
    const meta = GAME_META[gameType];
    // A challenge round has to be reproducible on someone else's device, so it
    // cannot include this player's saved words. Solo play still gets them.
    const words = mode === 'challenge'
      ? buildChallengePool(meta.wordCount, seed)
      : buildGamePool(items, meta.wordCount, seed);
    const difficulty = selectedDifficulty[gameType];
    challengeCompletedRef.current = false;
    setReactionSent(false);
    setSession({ gameType, mode, difficulty, words, seed });
    setScreen('playing');
  }, [items, selectedDifficulty]);

  const handleComplete = useCallback(async (score: number) => {
    if (!session) return;
    setLastScore(score);

    // Award XP — kept low since games are supplementary
    const xpEvent =
      score >= 300 ? 'game_great_score' :
      score >= 150 ? 'game_good_score' :
      'game_completed';
    const award = ls.trackEvent(xpEvent);
    if (award && user) {
      void recordActivity({
        uid: user.uid,
        activityType: 'game',
        theme: `game:${session.gameType}`,
        xpEarned: award.finalXp,
      });
    }

    // If this was an accepted challenge, persist the result (guard against double-call)
    if (session.acceptedChallenge && user && profile && !challengeCompletedRef.current) {
      challengeCompletedRef.current = true;
      console.log('[GamesHub] completing challenge, intent:', session.acceptedChallenge);
      setSavingChallenge(true);
      try {
        await completeChallenge({
          challengeId: session.acceptedChallenge.challengeId,
          challengeeScore: score,
          challenge: {
            id: session.acceptedChallenge.challengeId,
            challengerId: session.acceptedChallenge.challengerId,
            challengerName: session.acceptedChallenge.challengerName,
            challengerPhotoURL: '',
            challengeeId: user.uid,
            gameType: session.acceptedChallenge.gameType,
            difficulty: session.acceptedChallenge.difficulty,
            seed: session.acceptedChallenge.seed,
            challengerScore: session.acceptedChallenge.challengerScore,
            status: 'pending',
            createdAt: '',
          },
          challengee: {
            uid: user.uid,
            displayName: profile.displayName ?? user.uid,
            photoURL: profile.photoURL ?? '',
          },
        });
      } catch (err) {
        console.error('[GamesHub] completeChallenge failed:', err);
      }
      setReactionSent(false);
      setSavingChallenge(false);
    }

    setScreen('result');
  }, [session, user, profile]);

  // ── Result screen ──────────────────────────────────────────────────────────
  if (screen === 'result' && session) {
    const meta = GAME_META[session.gameType];
    const accepted = session.acceptedChallenge;
    const opponentScore = accepted?.challengerScore;
    const won = opponentScore !== undefined && lastScore > opponentScore;
    const tied = opponentScore !== undefined && lastScore === opponentScore;

    return (
      <div className="flex flex-col gap-4 max-w-lg mx-auto pb-6">
        <button onClick={() => setScreen('hub')} className="flex items-center gap-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 text-sm font-bold transition-colors self-start pt-1">
          <ArrowLeft size={16} />
          {t('games.backToGames')}
        </button>

        {/* Score card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-3xl bg-gradient-to-br from-[#0E2547] to-[#1a3a6b] p-7 text-center shadow-xl shadow-[#0E2547]/30"
        >
          <div className="text-4xl mb-2">{meta.emoji}</div>
          <p className="text-5xl font-black text-white">{lastScore}</p>
          <p className="text-xs font-bold text-white/50 mt-1 uppercase tracking-widest">{t('games.points')}</p>

          {/* VS result — challenge games only */}
          {accepted && opponentScore !== undefined && (
            <div className="mt-5 rounded-2xl bg-white/10 px-4 py-3 flex items-center justify-between gap-4">
              <div className="flex-1 text-left">
                <p className="text-[10px] text-white/40 font-black uppercase">{t('games.you')}</p>
                <p className="text-2xl font-black text-white">{lastScore}</p>
              </div>
              <span className={cn(
                'text-sm font-black px-3 py-1 rounded-full',
                won ? 'bg-emerald-400/20 text-emerald-300' : tied ? 'bg-amber-400/20 text-amber-300' : 'bg-rose-400/20 text-rose-300',
              )}>
                {won ? '🏆 Won' : tied ? '🤝 Draw' : '😅 Lost'}
              </span>
              <div className="flex-1 text-right">
                <p className="text-[10px] text-white/40 font-black uppercase truncate">{accepted.challengerName}</p>
                <p className="text-2xl font-black text-white">{opponentScore}</p>
              </div>
            </div>
          )}

          {savingChallenge && (
            <div className="mt-3 flex items-center justify-center gap-2 text-white/40 text-xs">
              <Loader2 size={12} className="animate-spin" />
              {t('games.savingResult')}
            </div>
          )}
        </motion.div>

        {/* Auto challenge prompt — solo games only */}
        {!accepted && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-4 space-y-3"
          >
            <p className="font-black text-slate-800 dark:text-white text-center">
              🎯 Dare a friend to beat {lastScore}?
            </p>
            <ChallengeFriendPicker
              score={lastScore}
              gameType={session.gameType}
              seed={session.seed}
              difficulty={session.difficulty}
            />
          </motion.div>
        )}

        {/* Reaction button — challenge games only */}
        {accepted && user && profile && (
          <button
            type="button"
            disabled={reactionSent || sendingReaction}
            onClick={async () => {
              setSendingReaction(true);
              try {
                await sendGameReaction({
                  from: { uid: user.uid, displayName: profile.displayName ?? user.uid, photoURL: profile.photoURL ?? '' },
                  toUid: accepted.challengerId,
                  type: won ? 'boo' : tied ? 'highfive' : 'congrats',
                });
                setReactionSent(true);
              } catch (err) {
                console.error('[GamesHub] sendGameReaction failed:', err);
              } finally {
                setSendingReaction(false);
              }
            }}
            className={cn(
              'w-full rounded-2xl py-3.5 font-black text-sm transition-all active:scale-95',
              reactionSent || sendingReaction
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default'
                : 'bg-[#0E2547] text-white hover:bg-[#1a3a6b]',
            )}
          >
            {reactionSent ? '✓ Sent!' : sendingReaction ? 'Sending…' : won ? 'Send a Boo 👎' : tied ? 'High Five 🤝' : 'Send Congrats 🎉'}
          </button>
        )}

        <button
          onClick={() => startGame(session.gameType, 'computer')}
          className="w-full rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-3.5 font-black text-sm transition-all active:scale-95 hover:bg-slate-200 dark:hover:bg-slate-700"
        >
          {t('games.playAgain')}
        </button>
      </div>
    );
  }

  // ── Playing screen ─────────────────────────────────────────────────────────
  if (screen === 'playing' && session) {
    const allWords = [...session.words, ...GAME_WORD_POOL].filter(
      (w, i, arr) => arr.findIndex((x) => x.de === w.de) === i,
    );
    const accepted = session.acceptedChallenge;

    return (
      <div className="pt-2 pb-6">
        {session.gameType === 'word-duel' && (
          <WordDuel
            words={session.words}
            allWords={allWords}
            mode={session.mode}
            difficulty={session.difficulty}
            opponentName={accepted?.challengerName}
            opponentScore={accepted?.challengerScore}
            onComplete={(score) => void handleComplete(score)}
            onBack={() => setScreen('hub')}
          />
        )}
        {session.gameType === 'spelling-bee' && (
          <SpellingBee
            words={session.words}
            mode={session.mode}
            difficulty={session.difficulty}
            opponentName={accepted?.challengerName}
            opponentScore={accepted?.challengerScore}
            onComplete={(score) => void handleComplete(score)}
            onBack={() => setScreen('hub')}
          />
        )}
        {session.gameType === 'artikel-duell' && (
          <ArtikelDuell
            seed={session.seed}
            questionCount={GAME_META['artikel-duell'].wordCount}
            mode={session.mode}
            difficulty={session.difficulty}
            opponentName={accepted?.challengerName}
            opponentScore={accepted?.challengerScore}
            onComplete={(score) => void handleComplete(score)}
            onBack={() => setScreen('hub')}
          />
        )}
        {session.gameType === 'plural-meister' && (
          <PluralMeister
            seed={session.seed}
            questionCount={GAME_META['plural-meister'].wordCount}
            mode={session.mode}
            difficulty={session.difficulty}
            opponentName={accepted?.challengerName}
            opponentScore={accepted?.challengerScore}
            onComplete={(score) => void handleComplete(score)}
            onBack={() => setScreen('hub')}
          />
        )}
        {session.gameType === 'wortsuche' && (
          <Wortsuche
            seed={session.seed}
            wordCount={GAME_META['wortsuche'].wordCount}
            mode={session.mode}
            difficulty={session.difficulty}
            opponentName={accepted?.challengerName}
            opponentScore={accepted?.challengerScore}
            onComplete={(score) => void handleComplete(score)}
            onBack={() => setScreen('hub')}
          />
        )}
        {session.gameType === 'satzbau' && (
          <Satzbau
            seed={session.seed}
            questionCount={GAME_META['satzbau'].wordCount}
            mode={session.mode}
            difficulty={session.difficulty}
            opponentName={accepted?.challengerName}
            opponentScore={accepted?.challengerScore}
            onComplete={(score) => void handleComplete(score)}
            onBack={() => setScreen('hub')}
          />
        )}
        {session.gameType === 'word-scramble' && (
          <WordScramble
            words={session.words}
            mode={session.mode}
            difficulty={session.difficulty}
            opponentName={accepted?.challengerName}
            opponentScore={accepted?.challengerScore}
            onComplete={(score) => void handleComplete(score)}
            onBack={() => setScreen('hub')}
          />
        )}
      </div>
    );
  }

  // ── Hub screen ─────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col gap-4 max-w-lg mx-auto pb-6">
      {/* Header */}
      <div className="flex items-center justify-between pt-1">
        <button onClick={() => (onBack ? onBack() : setView('dashboard'))} className="flex items-center gap-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 text-sm font-bold transition-colors">
          <ArrowLeft size={16} />
          {t('common.back')}
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xl">🎮</span>
          <span className="font-black text-slate-900 dark:text-white">{t('games.title')}</span>
        </div>
        <div className="w-16" />
      </div>

      {/* 2-column square grid */}
      <div className="grid grid-cols-2 gap-3">
        {GAME_TYPES.map((gameType, idx) => {
          const meta = GAME_META[gameType];
          const diff = selectedDifficulty[gameType];

          return (
            <motion.div
              key={gameType}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.06 }}
              className={cn(
                'relative aspect-square rounded-3xl bg-gradient-to-br shadow-lg overflow-hidden flex flex-col',
                meta.bgClass,
              )}
            >
              {/* Tap zone — plays game */}
              <button
                onClick={() => startGame(gameType, 'computer')}
                className="flex flex-1 flex-col items-center justify-center gap-2 active:brightness-90 transition-all"
              >
                <span className="text-5xl leading-none drop-shadow">{meta.emoji}</span>
                <span className="text-sm font-black text-white text-center px-3 leading-tight">
                  {t(meta.labelKey)}
                </span>
              </button>

              {/* Difficulty row — bottom strip */}
              <div className="flex justify-center gap-2 pb-3">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d}
                    onClick={() => setSelectedDifficulty((prev) => ({ ...prev, [gameType]: d }))}
                    className={cn(
                      'text-base leading-none transition-all',
                      diff === d ? 'scale-125 opacity-100' : 'scale-90 opacity-40',
                    )}
                  >
                    {DIFFICULTY_EMOJI[d]}
                  </button>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
