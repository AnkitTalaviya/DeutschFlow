import { useState, useCallback, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Gamepad2, Loader2, Pencil, Shuffle, Swords, Trophy, Users } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../hooks/useAuth';
import { useSRSDeck } from '../../hooks/useSRSDeck';
import {
  type GameType,
  type GameDifficulty,
  type GameMode,
  type AcceptedChallengeIntent,
  GAME_CHALLENGE_ACCEPT_KEY,
} from '../../lib/games/gameTypes';
import { buildGamePool, GAME_WORD_POOL } from '../../lib/games/wordPool';
import { completeChallenge, sendGameReaction } from '../../lib/games/challengeService';
import type { GameWord } from '../../lib/games/gameTypes';
import { WordDuel } from './WordDuel';
import { SpellingBee } from './SpellingBee';
import { WordScramble } from './WordScramble';
import { ChallengeFriendPicker } from './ChallengeFriendPicker';
import type { AppView } from '../../types';

interface GamesHubProps {
  setView: (view: AppView) => void;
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

const GAME_META: Record<GameType, {
  icon: React.ComponentType<{ size: number; className?: string }>;
  labelKey: string;
  descKey: string;
  accentClass: string;
  gradientClass: string;
  wordCount: number;
}> = {
  'word-duel': {
    icon: Swords,
    labelKey: 'games.wordDuel',
    descKey: 'games.wordDuelDesc',
    accentClass: 'text-indigo-400',
    gradientClass: 'from-indigo-600/20 to-indigo-900/20',
    wordCount: 10,
  },
  'spelling-bee': {
    icon: Pencil,
    labelKey: 'games.spellingBee',
    descKey: 'games.spellingBeeDesc',
    accentClass: 'text-amber-400',
    gradientClass: 'from-amber-600/20 to-amber-900/20',
    wordCount: 8,
  },
  'word-scramble': {
    icon: Shuffle,
    labelKey: 'games.wordScramble',
    descKey: 'games.wordScrambleDesc',
    accentClass: 'text-emerald-400',
    gradientClass: 'from-emerald-600/20 to-emerald-900/20',
    wordCount: 8,
  },
};

const GAME_TYPES: GameType[] = ['word-duel', 'spelling-bee', 'word-scramble'];
const DIFFICULTIES: GameDifficulty[] = ['easy', 'medium', 'hard'];

export function GamesHub({ setView }: GamesHubProps) {
  const { t } = useTranslation();
  const { profile, user } = useAuth();
  const { items } = useSRSDeck();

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
    const words = buildGamePool(items, meta.wordCount, intent.seed);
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
    const words = buildGamePool(items, meta.wordCount, seed);
    const difficulty = selectedDifficulty[gameType];
    challengeCompletedRef.current = false;
    setReactionSent(false);
    setSession({ gameType, mode, difficulty, words, seed });
    setScreen('playing');
  }, [items, selectedDifficulty]);

  const handleComplete = useCallback(async (score: number) => {
    if (!session) return;
    setLastScore(score);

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
    const Icon = meta.icon;
    const accepted = session.acceptedChallenge;
    const opponentScore = accepted?.challengerScore;
    const won = opponentScore !== undefined && lastScore > opponentScore;
    const tied = opponentScore !== undefined && lastScore === opponentScore;

    return (
      <div className="flex flex-col gap-5 max-w-lg mx-auto pb-6">
        <div className="flex items-center justify-between">
          <button onClick={() => setScreen('hub')} className="flex items-center gap-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 text-sm font-bold transition-colors">
            <ArrowLeft size={16} />
            {t('games.backToGames')}
          </button>
        </div>

        {/* Score card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-3xl bg-gradient-to-br from-[#0E2547] to-[#1a3a6b] p-8 text-center shadow-xl shadow-[#0E2547]/30"
        >
          <Trophy size={40} className="mx-auto text-[#C9A24E] mb-4" />
          <p className="text-xs font-black uppercase tracking-[0.3em] text-white/50 mb-1">{t('games.gameOver')}</p>
          <p className="text-5xl font-black text-white mb-1">{lastScore}</p>
          <p className="text-sm font-bold text-white/60">{t('games.points')}</p>

          {/* Challenge comparison — only when playing someone's challenge */}
          {accepted && opponentScore !== undefined && (
            <div className="mt-6 rounded-2xl bg-white/10 p-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1 text-left">
                  <p className="text-xs text-white/50 font-bold">{t('games.you')}</p>
                  <p className="text-3xl font-black text-white">{lastScore}</p>
                </div>
                <p className="text-white/30 font-black text-lg">VS</p>
                <div className="flex-1 text-right">
                  <p className="text-xs text-white/50 font-bold truncate">{accepted.challengerName}</p>
                  <p className="text-3xl font-black text-white">{opponentScore}</p>
                </div>
              </div>
              <p className={cn(
                'mt-3 font-black text-sm',
                won ? 'text-emerald-300' : tied ? 'text-amber-300' : 'text-rose-300',
              )}>
                {won ? t('games.youWon') : tied ? t('games.draw') : t('games.youLost')}
              </p>
            </div>
          )}

          {savingChallenge && (
            <div className="mt-3 flex items-center justify-center gap-2 text-white/50 text-xs">
              <Loader2 size={12} className="animate-spin" />
              {t('games.savingResult')}
            </div>
          )}
        </motion.div>

        {/* Challenge a friend section — shown only for solo games */}
        {!accepted && (
          <div className="rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Users size={18} className="text-[#0E2547] dark:text-[#C9A24E]" />
              <p className="font-black text-slate-800 dark:text-white">{t('games.challengeAFriend')}</p>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {t('games.challengeAFriendDesc', { score: lastScore, game: t(meta.labelKey) })}
            </p>
            <ChallengeFriendPicker
              score={lastScore}
              gameType={session.gameType}
              seed={session.seed}
              difficulty={session.difficulty}
            />
          </div>
        )}

        {/* Reaction button — shown when finishing a friend's challenge */}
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
              'w-full rounded-3xl py-4 font-black text-base transition-all active:scale-95',
              reactionSent || sendingReaction
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default'
                : won
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                : tied
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                : 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 hover:bg-amber-100',
            )}
          >
            {reactionSent ? 'Sent! ✓' : sendingReaction ? 'Sending…' : won ? 'Send a Boo! 👎' : tied ? 'Send a High Five! 🤝' : 'Send Congratulations! 🎉'}
          </button>
        )}

        <button
          onClick={() => startGame(session.gameType, 'computer')}
          className="w-full rounded-3xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 py-4 font-black text-base transition-all active:scale-95 hover:bg-slate-200 dark:hover:bg-slate-700"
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
    <div className="flex flex-col gap-5 max-w-lg mx-auto pb-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={() => setView('dashboard')} className="flex items-center gap-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 text-sm font-bold transition-colors">
          <ArrowLeft size={16} />
          {t('common.back')}
        </button>
        <div className="flex items-center gap-2">
          <Gamepad2 size={20} className="text-[#0E2547] dark:text-[#C9A24E]" />
          <span className="font-black text-slate-900 dark:text-white">{t('games.title')}</span>
        </div>
        <div className="w-16" />
      </div>

      <p className="text-sm text-slate-400 dark:text-slate-500 font-medium text-center -mt-2">
        {t('games.subtitle')}
      </p>

      {/* Game cards */}
      <div className="space-y-4">
        {GAME_TYPES.map((gameType) => {
          const meta = GAME_META[gameType];
          const Icon = meta.icon;
          const diff = selectedDifficulty[gameType];

          return (
            <motion.div
              key={gameType}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl bg-[#0E2547] overflow-hidden shadow-lg shadow-[#0E2547]/20"
            >
              <div className={cn('p-5 bg-gradient-to-br', meta.gradientClass)}>
                <div className="flex items-start gap-3 mb-4">
                  <div className={cn('rounded-2xl bg-white/10 p-3 flex-shrink-0', meta.accentClass)}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <p className="font-black text-white text-lg leading-tight">{t(meta.labelKey)}</p>
                    <p className="text-sm text-white/60 font-medium">{t(meta.descKey)}</p>
                  </div>
                </div>

                {/* Difficulty selector */}
                <div className="flex gap-1.5 mb-4">
                  {DIFFICULTIES.map((d) => (
                    <button
                      key={d}
                      onClick={() => setSelectedDifficulty((prev) => ({ ...prev, [gameType]: d }))}
                      className={cn(
                        'flex-1 rounded-xl py-1.5 text-xs font-black uppercase tracking-wide transition-all',
                        diff === d
                          ? 'bg-white text-[#0E2547]'
                          : 'bg-white/10 text-white/60 hover:bg-white/20',
                      )}
                    >
                      {t(`games.difficulty.${d}`)}
                    </button>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => startGame(gameType, 'computer')}
                    className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-white text-[#0E2547] py-3 font-black text-sm transition-all active:scale-95 hover:bg-slate-100"
                  >
                    <Gamepad2 size={15} />
                    {t('games.vsComputer')}
                  </button>
                  <button
                    onClick={() => startGame(gameType, 'challenge')}
                    className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-white/15 hover:bg-white/25 text-white py-3 font-black text-sm transition-all active:scale-95 border border-white/20"
                  >
                    <Users size={15} />
                    {t('games.challengeFriend')}
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* How challenges work */}
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-5"
        >
          <div className="flex items-center gap-2 mb-2">
            <Users size={16} className="text-[#0E2547] dark:text-[#C9A24E]" />
            <p className="font-black text-sm text-slate-800 dark:text-white">{t('games.howChallengesWork')}</p>
          </div>
          <ol className="space-y-1.5 text-sm text-slate-500 dark:text-slate-400">
            <li className="flex gap-2"><span className="font-black text-[#0E2547] dark:text-[#C9A24E]">1.</span>{t('games.howStep1')}</li>
            <li className="flex gap-2"><span className="font-black text-[#0E2547] dark:text-[#C9A24E]">2.</span>{t('games.howStep2')}</li>
            <li className="flex gap-2"><span className="font-black text-[#0E2547] dark:text-[#C9A24E]">3.</span>{t('games.howStep3')}</li>
          </ol>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
