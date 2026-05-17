import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Check, ClipboardCopy, Gamepad2, Swords, Pencil, Shuffle, Trophy, Users } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../hooks/useAuth';
import { useSRSDeck } from '../../hooks/useSRSDeck';
import {
  type GameType,
  type GameDifficulty,
  type GameMode,
  type ChallengePayload,
  encodeChallengeCode,
  decodeChallengeCode,
  gameTypeFromCode,
  gameTypeToCode,
} from '../../lib/games/gameTypes';
import { buildGamePool, GAME_WORD_POOL } from '../../lib/games/wordPool';
import type { GameWord } from '../../lib/games/gameTypes';
import { WordDuel } from './WordDuel';
import { SpellingBee } from './SpellingBee';
import { WordScramble } from './WordScramble';
import type { AppView } from '../../types';

interface GamesHubProps {
  setView: (view: AppView) => void;
}

type Screen = 'hub' | 'playing' | 'result' | 'join';

interface GameSession {
  gameType: GameType;
  mode: GameMode;
  difficulty: GameDifficulty;
  words: GameWord[];
  seed: number;
  opponentName?: string;
  opponentScore?: number;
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
  const { profile } = useAuth();
  const { items } = useSRSDeck();

  const [screen, setScreen] = useState<Screen>('hub');
  const [session, setSession] = useState<GameSession | null>(null);
  const [lastScore, setLastScore] = useState(0);
  const [challengeCode, setChallengeCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [joinInput, setJoinInput] = useState('');
  const [joinError, setJoinError] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Record<GameType, GameDifficulty>>({
    'word-duel': 'medium',
    'spelling-bee': 'medium',
    'word-scramble': 'medium',
  });

  const startGame = useCallback((gameType: GameType, mode: GameMode) => {
    const seed = mode === 'challenge' ? Math.floor(Math.random() * 999999) : Date.now();
    const meta = GAME_META[gameType];
    const words = buildGamePool(items, meta.wordCount, seed);
    const difficulty = selectedDifficulty[gameType];

    setSession({ gameType, mode, difficulty, words, seed });
    setScreen('playing');
  }, [items, selectedDifficulty]);

  const handleComplete = useCallback((score: number) => {
    if (!session) return;
    setLastScore(score);

    const creatorName = (profile?.displayName ?? 'Player').slice(0, 15);
    const payload: ChallengePayload = {
      v: 1,
      t: gameTypeToCode(session.gameType),
      s: session.seed,
      sc: score,
      n: creatorName,
    };
    setChallengeCode(encodeChallengeCode(payload));
    setCopied(false);
    setScreen('result');
  }, [session, profile]);

  const handleJoin = useCallback(() => {
    setJoinError('');
    const payload = decodeChallengeCode(joinInput.trim());
    if (!payload) {
      setJoinError(t('games.invalidCode'));
      return;
    }
    const gameType = gameTypeFromCode(payload.t);
    const meta = GAME_META[gameType];
    const words = buildGamePool(items, meta.wordCount, payload.s);

    setSession({
      gameType,
      mode: 'challenge',
      difficulty: 'medium',
      words,
      seed: payload.s,
      opponentName: payload.n,
      opponentScore: payload.sc,
    });
    setScreen('playing');
  }, [joinInput, items, t]);

  const copyCode = useCallback(() => {
    void navigator.clipboard.writeText(challengeCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  }, [challengeCode]);

  // ── Result screen ──────────────────────────────────────────────────────────
  if (screen === 'result' && session) {
    const meta = GAME_META[session.gameType];
    const Icon = meta.icon;
    const isChallenge = session.mode === 'challenge';
    const opponentScore = session.opponentScore ?? 0;

    return (
      <div className="flex flex-col gap-5 max-w-lg mx-auto pb-6">
        <div className="flex items-center justify-between">
          <button onClick={() => setScreen('hub')} className="flex items-center gap-1.5 text-slate-400 hover:text-slate-600 text-sm font-bold transition-colors">
            <ArrowLeft size={16} />
            {t('games.backToGames')}
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-3xl bg-gradient-to-br from-[#0E2547] to-[#0b1d39] p-8 text-center shadow-xl"
        >
          <Trophy size={40} className="mx-auto text-[#C9A24E] mb-4" />
          <p className="text-xs font-black uppercase tracking-[0.3em] text-white/50 mb-1">{t('games.gameOver')}</p>
          <p className="text-5xl font-black text-white mb-1">{lastScore}</p>
          <p className="text-sm font-bold text-white/60">{t('games.points')}</p>

          {isChallenge && (
            <div className="mt-6 rounded-2xl bg-white/10 p-4">
              <div className="flex items-center justify-between">
                <div className="text-left">
                  <p className="text-xs text-white/50 font-bold">{t('games.you')}</p>
                  <p className="text-2xl font-black text-white">{lastScore}</p>
                </div>
                <div className="text-white/30 font-black text-lg">VS</div>
                <div className="text-right">
                  <p className="text-xs text-white/50 font-bold">{session.opponentName ?? t('games.opponent')}</p>
                  <p className="text-2xl font-black text-white">{opponentScore}</p>
                </div>
              </div>
              {lastScore > opponentScore ? (
                <p className="mt-3 text-emerald-300 font-black text-sm">{t('games.youWon')}</p>
              ) : lastScore === opponentScore ? (
                <p className="mt-3 text-amber-300 font-black text-sm">{t('games.draw')}</p>
              ) : (
                <p className="mt-3 text-rose-300 font-black text-sm">{t('games.youLost')}</p>
              )}
            </div>
          )}
        </motion.div>

        <div className="rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <Icon size={18} className={meta.accentClass} />
            <p className="font-black text-slate-800 dark:text-white">{t('games.shareChallenge')}</p>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{t('games.shareChallengeDesc')}</p>
          <div className="flex gap-2">
            <div className="flex-1 rounded-2xl bg-slate-100 dark:bg-slate-700 px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300 truncate">
              {challengeCode}
            </div>
            <button
              onClick={copyCode}
              className="rounded-2xl bg-[#0E2547] text-white px-4 py-3 font-black flex items-center gap-2 transition-all active:scale-95 hover:bg-[#1a3a6b]"
            >
              {copied ? <Check size={16} /> : <ClipboardCopy size={16} />}
              {copied ? t('games.copied') : t('games.copy')}
            </button>
          </div>
        </div>

        <button
          onClick={() => { if (session) startGame(session.gameType, 'computer'); }}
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

    return (
      <div className="pt-2 pb-6">
        {session.gameType === 'word-duel' && (
          <WordDuel
            words={session.words}
            allWords={allWords}
            mode={session.mode}
            difficulty={session.difficulty}
            opponentName={session.opponentName}
            opponentScore={session.opponentScore}
            onComplete={handleComplete}
            onBack={() => setScreen('hub')}
          />
        )}
        {session.gameType === 'spelling-bee' && (
          <SpellingBee
            words={session.words}
            mode={session.mode}
            difficulty={session.difficulty}
            opponentName={session.opponentName}
            opponentScore={session.opponentScore}
            onComplete={handleComplete}
            onBack={() => setScreen('hub')}
          />
        )}
        {session.gameType === 'word-scramble' && (
          <WordScramble
            words={session.words}
            mode={session.mode}
            difficulty={session.difficulty}
            opponentName={session.opponentName}
            opponentScore={session.opponentScore}
            onComplete={handleComplete}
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
              className={cn(
                'rounded-3xl bg-[#0E2547] overflow-hidden shadow-lg shadow-[#0E2547]/20',
              )}
            >
              <div className={cn('p-5 bg-gradient-to-br', meta.gradientClass)}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={cn('rounded-2xl bg-white/10 p-3', meta.accentClass)}>
                      <Icon size={22} />
                    </div>
                    <div>
                      <p className="font-black text-white text-lg leading-tight">{t(meta.labelKey)}</p>
                      <p className="text-sm text-white/60 font-medium">{t(meta.descKey)}</p>
                    </div>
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

      {/* Join challenge */}
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-5 space-y-3"
        >
          <div className="flex items-center gap-2">
            <Users size={18} className="text-[#0E2547] dark:text-[#C9A24E]" />
            <p className="font-black text-slate-800 dark:text-white">{t('games.joinChallenge')}</p>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{t('games.joinChallengeDesc')}</p>
          <div className="flex gap-2">
            <input
              type="text"
              value={joinInput}
              onChange={(e) => { setJoinInput(e.target.value); setJoinError(''); }}
              onKeyDown={(e) => { if (e.key === 'Enter') handleJoin(); }}
              placeholder={t('games.pasteChallengeCode')}
              className="flex-1 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm font-mono text-slate-800 dark:text-white placeholder-slate-300 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-[#0E2547]"
            />
            <button
              onClick={handleJoin}
              disabled={!joinInput.trim()}
              className="rounded-2xl bg-[#0E2547] text-white px-5 py-3 font-black text-sm transition-all active:scale-95 hover:bg-[#1a3a6b] disabled:bg-slate-200 dark:disabled:bg-slate-700 disabled:text-slate-400"
            >
              {t('games.join')}
            </button>
          </div>
          {joinError && (
            <p className="text-xs font-bold text-rose-500">{joinError}</p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
