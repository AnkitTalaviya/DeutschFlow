import { useState, useCallback, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowLeft, Loader2, Users } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../hooks/useAuth';
import { useLearningSession } from '../../hooks/useLearningSession';
import { recordActivity } from '../../lib/progress/activityRewards';
import {
  type GameType,
  type GameDifficulty,
  type GameMode,
  type AcceptedChallengeIntent,
  GAME_CHALLENGE_ACCEPT_KEY,
} from '../../lib/games/gameTypes';
import { buildChallengePool } from '../../lib/games/wordPool';
import { GameRunner } from './GameRunner';
import { GAME_CATALOG, GAME_ROUND_SIZE, GAME_TYPES } from '../../lib/games/gameCatalog';
import { ShareChallenge } from './ShareChallenge';
import { completeChallenge, sendGameReaction } from '../../lib/games/challengeService';
import type { GameWord, KapitelScope, PracticeSettings } from '../../lib/games/gameTypes';
import { DEFAULT_PRACTICE, PRACTICE_COUNTS, GAME_LEVELS, DEFAULT_GAME_LEVEL, normaliseDifficulty } from '../../lib/games/gameTypes';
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
  /** Chapter scope for a Kapitel game; 'all' for everything else. */
  kapitel: KapitelScope;
  /** How the round was set up — see PracticeSettings. */
  practice: PracticeSettings;
  /** What `practice.count` actually came to for this game. */
  resolvedCount: number;
  // Set when accepting a friend's challenge
  acceptedChallenge?: AcceptedChallengeIntent;
}

const GAME_META = GAME_CATALOG;

// Split once, at module scope: the two grids are fixed by the catalogue, so
// re-filtering them on every render would be work for no reason.
const CLASSIC_GAMES = GAME_TYPES.filter((g) => GAME_CATALOG[g].group === 'classic');
const KAPITEL_GAMES = GAME_TYPES.filter((g) => GAME_CATALOG[g].group === 'kapitel');


const PRACTICE_KEY = 'sprako:games:practice';
const LEVEL_KEY = 'sprako:games:level';

/**
 * How many questions an unlimited round actually asks for.
 *
 * Nothing can be truly endless — every game is backed by a finite pool — so
 * this is a number large enough that no one reaches the end of it, and every
 * builder clamps it down to whatever its own material can supply. The learner
 * ends the round by leaving, which is what "until I close it" means.
 */
const ENDLESS_REQUEST = 500;

/**
 * Whether a round can fairly be set against someone else's.
 *
 * A fifty-question untimed round and a twelve-question timed one are not the
 * same game, so a round played on anything but the standard settings offers no
 * link and no challenge — the same reasoning that keeps a chapter-scoped round
 * off the friend picker.
 */
function isStandardRound(session: { practice: PracticeSettings; gameType: GameType }): boolean {
  return session.practice.timer && session.practice.count === DEFAULT_PRACTICE.count;
}

function loadPractice(): PracticeSettings {
  try {
    const raw = window.localStorage.getItem(PRACTICE_KEY);
    if (!raw) return DEFAULT_PRACTICE;
    const parsed = JSON.parse(raw) as Partial<PracticeSettings>;
    return {
      timer: typeof parsed.timer === 'boolean' ? parsed.timer : DEFAULT_PRACTICE.timer,
      count: PRACTICE_COUNTS.includes(parsed.count as never) ? parsed.count as PracticeSettings['count'] : DEFAULT_PRACTICE.count,
    };
  } catch {
    // A private window, cleared site data, or a browser refusing storage.
    return DEFAULT_PRACTICE;
  }
}

/**
 * The chapter chips, in the order the course teaches them.
 *
 * Labelled with the chapter's own German title, the same word the deck picker
 * and the grammar lessons use — a second name for one chapter would be a
 * second thing to learn.
 */
const KAPITEL_CHIPS: { scope: KapitelScope; labelKey: string }[] = [
  { scope: 'all', labelKey: 'games.kapitelAll' },
  { scope: 'k1',  labelKey: 'games.kapitel1' },
  { scope: 'k2',  labelKey: 'games.kapitel2' },
  { scope: 'k3',  labelKey: 'games.kapitel3' },
];

export function GamesHub({ setView, onBack }: GamesHubProps) {
  const { t } = useTranslation();
  const { profile, user } = useAuth();
  const ls = useLearningSession();

  const [screen, setScreen] = useState<Screen>('hub');
  const [session, setSession] = useState<GameSession | null>(null);
  const [lastScore, setLastScore] = useState(0);
  const [savingChallenge, setSavingChallenge] = useState(false);
  const [reactionSent, setReactionSent] = useState(false);
  const [sendingReaction, setSendingReaction] = useState(false);
  /**
   * A round can only be finished once.
   *
   * Every game calls onComplete from an effect that lists onComplete in its
   * deps, and this component used to hand it a fresh arrow on every render. Any
   * re-render while the game was still mounted therefore ran handleComplete
   * again — and during a live challenge useLiveRace re-renders every 1.5s. The
   * old guard covered only completeChallenge, so the XP award fired repeatedly
   * and paid out a single round several times over.
   */
  const completedRef = useRef(false);
  /**
    * One scope for all the Kapitel games rather than one each.
    *
    * The chips sit above the whole section, so a per-game value would let the
    * row disagree with the tile underneath it. A learner working through
    * Kapitel 2 wants every chapter game on Kapitel 2.
    */
  const [selectedKapitel, setSelectedKapitel] = useState<KapitelScope>('all');
  /**
   * Remembered between visits, because it is a preference rather than a choice
   * about this round: someone who wants to practise without a clock wants that
   * every time, and re-picking it on every visit is the kind of friction that
   * makes a setting not get used.
   */
  const [practice, setPractice] = useState<PracticeSettings>(loadPractice);
  /**
   * One level for every game, because it describes the learner rather than the
   * round: someone is A2 at Artikel-Duell and A2 at Wortsuche. It replaced a
   * per-game easy/medium/hard, which asked the same person the same question
   * eleven times and answered it in a vocabulary band rather than a level.
   */
  const [level, setLevel] = useState<GameDifficulty>(() => {
    try {
      const saved = window.localStorage.getItem(LEVEL_KEY);
      return (GAME_LEVELS as string[]).includes(saved ?? '') ? saved as GameDifficulty : DEFAULT_GAME_LEVEL;
    } catch {
      return DEFAULT_GAME_LEVEL;
    }
  });

  useEffect(() => {
    try { window.localStorage.setItem(LEVEL_KEY, level); } catch { /* storage can refuse */ }
  }, [level]);

  useEffect(() => {
    try { window.localStorage.setItem(PRACTICE_KEY, JSON.stringify(practice)); }
    catch { /* storage can refuse; the setting just does not survive the visit */ }
  }, [practice]);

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
    const words = buildChallengePool(meta.roundSize, intent.seed, normaliseDifficulty(intent.difficulty));
    completedRef.current = false;
    setReactionSent(false);
    setSession({
      gameType: intent.gameType,
      mode: 'challenge',
      difficulty: normaliseDifficulty(intent.difficulty),
      words,
      seed: intent.seed,
      // Challenges sent before the Kapitel games existed carry no scope, and a
      // backend-tracked challenge has nowhere to store one — see the note on
      // the friend picker below. Both cases are mixed rounds.
      kapitel: intent.kapitel ?? 'all',
      // A challenge is answered on the challenger's terms, not the recipient's
      // saved preferences — otherwise the two scores describe different rounds.
      practice: DEFAULT_PRACTICE,
      resolvedCount: meta.roundSize,
      acceptedChallenge: intent,
    });
    setScreen('playing');
  }, []);

  const startGame = useCallback((gameType: GameType, mode: GameMode) => {
    const seed = Math.floor(Math.random() * 999999);
    const meta = GAME_META[gameType];
    // Every round here is shareable — the result screen offers both "challenge a
    // friend" and a link — so every round has to be reproducible on someone
    // else's device. It builds from the shared pool alone.
    //
    // This used to be a ternary that picked buildGamePool for solo play, mixing
    // in the learner's own saved words. The branch that picked the shared pool
    // was never reached, because startGame is only ever called with 'computer'.
    // So the round a challenge was issued from came from GAME_WORD_POOL (100
    // hand-written words) while the recipient played GENERAL_POOL (900
    // generated ones) — different lists, zero overlap, same seed. Every
    // challenge ever sent compared two people on different questions.
    // Practice settings shape a solo round. A challenge is played at the
    // catalogue's own length with the clock on, because a score earned over
    // fifty untimed questions cannot be set against one earned over twelve.
    const resolvedCount = practice.count === 'unlimited' ? ENDLESS_REQUEST : practice.count;
    const words = buildChallengePool(resolvedCount, seed, level);
    const difficulty = level;
    // Only the Kapitel games read this; for everything else 'all' is inert.
    const kapitel = meta.group === 'kapitel' ? selectedKapitel : 'all';
    completedRef.current = false;
    setReactionSent(false);
    setSession({ gameType, mode, difficulty, words, seed, kapitel, practice, resolvedCount });
    setScreen('playing');
  }, [level, selectedKapitel, practice]);

  const handleComplete = useCallback(async (score: number, correctAnswers = 0) => {
    if (!session || completedRef.current) return;
    completedRef.current = true;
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
        // A round's questions, and how many were answered right. Without these
        // the weekly chart drew nothing for any game ever played.
        itemsSeen: GAME_ROUND_SIZE[session.gameType],
        itemsCorrect: correctAnswers,
      });
    }

    // If this was an accepted challenge, persist the result.
    if (session.acceptedChallenge && user && profile) {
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

        {/* Any finished round can be sent to anyone — the link carries the seed
            and the score, so the recipient plays the identical round without
            needing an account. Not shown when you were the one answering a
            challenge; that result goes back to the challenger already. */}
        {!accepted && (
          <ShareChallenge
            gameType={session.gameType}
            seed={session.seed}
            score={lastScore}
            playerName={profile?.displayName ?? 'Someone'}
            difficulty={session.difficulty}
            kapitel={session.kapitel}
          />
        )}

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

        {/*
          Friend challenges are tracked in the database, which has a column for
          the difficulty a round was played at but none for its chapter scope.
          A friend sent a Kapitel-2 round would be handed the mixed pool and the
          two scores would be compared across different sentences.

          Rather than add a column, a scoped round offers the share link above —
          which carries the scope in the code itself and needs no account — and
          says why the picker is absent. Mixed rounds challenge friends as before.
        */}
        {!accepted && !isStandardRound(session) && (
          <p className="px-6 text-center text-xs text-slate-400 dark:text-slate-500">
            {t('games.practiceRoundNote')}
          </p>
        )}

        {!accepted && isStandardRound(session) && session.kapitel !== 'all' && (
          <p className="text-center text-xs text-slate-400 dark:text-slate-500 px-6">
            {t('games.kapitelShareOnly')}
          </p>
        )}

        {/* Auto challenge prompt — solo games only */}
        {!accepted && session.kapitel === 'all' && isStandardRound(session) && (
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
    const accepted = session.acceptedChallenge;
    // A numeric id means the backend is tracking this challenge, so both sides
    // can watch each other's score move. Link challenges carry no id here.
    const liveId = accepted ? Number(accepted.challengeId) : NaN;

    return (
      <div className="pt-2 pb-6">
        <GameRunner
          gameType={session.gameType}
          seed={session.seed}
          count={session.acceptedChallenge ? GAME_ROUND_SIZE[session.gameType] : session.resolvedCount}
          mode={session.mode}
          difficulty={session.difficulty}
          kapitel={session.kapitel}
          timer={session.practice.timer}
          endless={session.practice.count === 'unlimited'}
          words={session.words}
          opponentName={accepted?.challengerName}
          opponentScore={accepted?.challengerScore}
          liveChallengeId={Number.isFinite(liveId) ? liveId : null}
          onComplete={handleComplete}
          onBack={() => setScreen('hub')}
        />
      </div>
    );
  }

  /**
   * One tile, rendered for either section.
   *
   * Extracted rather than duplicated: the difficulty strip and the tap zone
   * are identical in both grids, and this file already carries a comment
   * about what happened the last time the list of games existed twice.
   */
  const renderGrid = (types: GameType[], delayFrom: number) => (
    <div className="grid grid-cols-2 gap-3">
      {types.map((gameType, i) => {
        const idx = delayFrom + i;
        const meta = GAME_META[gameType];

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

          </motion.div>
        );
      })}
    </div>
  );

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

      {/*
        Practice settings, above both grids because they apply to every game.
        Two rows rather than a hidden menu: a learner who does not know the
        clock can be turned off will never go looking for the switch.
      */}
      <div className="flex flex-col gap-2 rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/50">
        {/*
          The level comes first because it is the setting that decides whether a
          round is playable at all. It is one choice for every game: a learner is
          A2, not A2 at one game and B1 at another.
        */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
            {t('games.level')}
          </span>
          <div className="flex flex-wrap justify-end gap-1.5">
            {GAME_LEVELS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setLevel(option)}
                className={cn(
                  'rounded-full px-2.5 py-1.5 font-mono text-xs font-bold transition-all',
                  level === option
                    ? 'bg-df-coral text-white'
                    : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400',
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
            {t('games.practiceTimer')}
          </span>
          <div className="flex gap-1.5">
            {[true, false].map((on) => (
              <button
                key={String(on)}
                type="button"
                onClick={() => setPractice((prev) => ({ ...prev, timer: on }))}
                className={cn(
                  'rounded-full px-3 py-1.5 text-xs font-bold transition-all',
                  practice.timer === on
                    ? 'bg-[#0E2547] text-white'
                    : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400',
                )}
              >
                {t(on ? 'games.practiceTimerOn' : 'games.practiceTimerOff')}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
            {t('games.practiceCount')}
          </span>
          <div className="flex gap-1.5">
            {PRACTICE_COUNTS.map((option) => (
              <button
                key={String(option)}
                type="button"
                onClick={() => setPractice((prev) => ({ ...prev, count: option }))}
                className={cn(
                  'rounded-full px-3 py-1.5 text-xs font-bold transition-all',
                  practice.count === option
                    ? 'bg-[#0E2547] text-white'
                    : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400',
                )}
              >
                {option === 'unlimited' ? t('games.practiceUnlimited') : option}
              </button>
            ))}
          </div>
        </div>

        {/* Said plainly rather than discovered when the share button is absent. */}
        {(!practice.timer || practice.count !== DEFAULT_PRACTICE.count) && (
          <p className="text-[11px] leading-snug text-slate-400 dark:text-slate-500">
            {t('games.practiceHint')}
          </p>
        )}
      </div>

      {renderGrid(CLASSIC_GAMES, 0)}

      {/*
        The Kapitel games draw on the B2.1 chapter decks rather than the general
        word pool, so they get their own section and the chips that scope them.
        Keeping them out of the first grid also keeps the seven classic tiles
        exactly where a returning player left them.
      */}
      <div className="pt-2">
        <p className="px-1 pb-2 text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          {t('games.kapitelSection')}
        </p>
        <div className="flex flex-wrap gap-2 pb-3">
          {KAPITEL_CHIPS.map(({ scope, labelKey }) => (
            <button
              key={scope}
              type="button"
              onClick={() => setSelectedKapitel(scope)}
              className={cn(
                'rounded-full px-3 py-1.5 text-xs font-bold transition-all',
                selectedKapitel === scope
                  ? 'bg-[#0E2547] text-white'
                  : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400',
              )}
            >
              {t(labelKey)}
            </button>
          ))}
        </div>
        {renderGrid(KAPITEL_GAMES, CLASSIC_GAMES.length)}
      </div>
    </div>
  );
}
