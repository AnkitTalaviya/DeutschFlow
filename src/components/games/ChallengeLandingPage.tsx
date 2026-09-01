/**
 * What a shared challenge link opens.
 *
 * Deliberately standalone: no sidebar, no tab bar, no account. Someone sent
 * this to a friend, and the friend should be playing within a tap of arriving,
 * not signing up first. Everything the round needs is in the code itself —
 * which game, the seed, the score to beat, who set it — so this page can run
 * the identical round with no backend call at all.
 *
 * Signing in matters only afterwards, if they want the result kept.
 */
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowRight, Trophy } from 'lucide-react';
import logo from '../../assets/icon-mark.svg?url';
import { decodeChallengeCode, gameTypeFromCode, normaliseDifficulty } from '../../lib/games/gameTypes';
import { GAME_ROUND_SIZE, GAME_LABEL_KEY } from '../../lib/games/gameCatalog';
import { GameRunner } from './GameRunner';
import type { GameType } from '../../lib/games/gameTypes';

type Phase = 'briefing' | 'playing' | 'result';

export function ChallengeLandingPage({ code, onSignIn }: { code: string; onSignIn: () => void }) {
  const { t } = useTranslation();
  const [phase, setPhase] = useState<Phase>('briefing');
  const [score, setScore] = useState(0);

  const payload = useMemo(() => decodeChallengeCode(code), [code]);
  const gameType: GameType | null = payload ? gameTypeFromCode(payload.t) : null;

  // A truncated or hand-mangled link should say so, not start a round with a
  // nonsense seed that silently produces a different game from the sender's.
  if (!payload || !gameType) {
    return (
      <Shell>
        <h1 className="font-display text-3xl tracking-tight text-df-tx">{t('games.linkBrokenTitle')}</h1>
        <p className="mt-3 text-df-tx3">{t('games.linkBrokenDesc')}</p>
        <a
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-df-coral px-6 py-3.5 text-sm font-bold text-white"
        >
          {t('games.linkBrokenAction')}
          <ArrowRight size={16} />
        </a>
      </Shell>
    );
  }

  const target = payload.sc;
  const rounds = GAME_ROUND_SIZE[gameType];

  if (phase === 'playing') {
    return (
      <Shell wide>
        <GameRunner
          gameType={gameType}
          seed={payload.s}
          count={rounds}
          mode="challenge"
          // Older links carry the old easy/medium/hard, or no difficulty at
          // all. normaliseDifficulty maps both onto a CEFR level, so a link
          // sent before the six levels existed still opens and still plays
          // roughly the round it described.
          difficulty={normaliseDifficulty(payload.d)}
          // Same story for the chapter scope: a link made before the Kapitel
          // games existed was a mixed round, so 'all' is the honest default.
          kapitel={payload.k ?? 'all'}
          opponentName={payload.n}
          opponentScore={target}
          onComplete={(final) => { setScore(final); setPhase('result'); }}
          onBack={() => setPhase('briefing')}
        />
      </Shell>
    );
  }

  if (phase === 'result') {
    const won = score > target;
    const tied = score === target;
    return (
      <Shell>
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <p className="text-5xl">{won ? '🏆' : tied ? '🤝' : '😅'}</p>
          <h1 className="mt-4 font-display text-3xl tracking-tight text-df-tx">
            {won ? t('games.youWon') : tied ? t('games.draw') : t('games.youLost')}
          </h1>
          <p className="mt-2 text-df-tx3">
            {t('games.finalScore', { you: score, them: target, name: payload.n })}
          </p>
        </motion.div>

        {/* The pitch, and it is an honest one: they just played the app. */}
        <div className="mt-8 rounded-3xl border border-df-line bg-df-s1 p-5 text-left">
          <p className="text-sm font-medium leading-relaxed text-df-tx3">
            {t('games.linkSignupPitch')}
          </p>
          <button
            onClick={onSignIn}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-df-coral px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#ff7f5f]"
          >
            {t('games.linkSignupAction')}
            <ArrowRight size={16} />
          </button>
        </div>

        <button
          onClick={() => { setScore(0); setPhase('playing'); }}
          className="mt-3 text-sm font-bold text-df-tx4 transition-colors hover:text-df-tx2"
        >
          {t('games.playAgain')}
        </button>
      </Shell>
    );
  }

  return (
    <Shell>
      <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-coral">
        {t('games.challengeFrom', { name: payload.n })}
      </p>
      <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight text-df-tx">
        {t(GAME_LABEL_KEY[gameType])}
      </h1>

      <div className="mt-6 flex items-center justify-center gap-3 rounded-3xl border border-df-line bg-df-s1 px-6 py-5">
        <Trophy size={18} className="text-df-amber" />
        <span className="text-df-tx3">{t('games.scoreToBeat')}</span>
        <span className="font-mono text-2xl font-bold text-df-tx">{target}</span>
      </div>

      <p className="mt-4 text-sm text-df-tx4">{t('games.sameRoundPromise')}</p>

      <button
        onClick={() => setPhase('playing')}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-df-coral px-6 py-4 text-base font-bold text-white shadow-xl shadow-df-coral/25 transition-colors hover:bg-[#ff7f5f]"
      >
        {t('games.acceptChallenge')}
        <ArrowRight size={18} />
      </button>
      <p className="mt-3 text-xs text-df-tx4">{t('games.noAccountNeeded')}</p>
    </Shell>
  );
}

function Shell({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="min-h-dvh bg-df-bg px-5 py-10 text-center font-body">
      <a href="/" className="mx-auto mb-8 flex w-fit items-center gap-2.5">
        <img src={logo} alt="" aria-hidden className="h-7 w-7 object-contain" />
        <span className="font-display text-lg tracking-tight text-df-tx">
          Sprako<span className="text-df-coral">.</span>
        </span>
      </a>
      <div className={wide ? 'mx-auto w-full max-w-2xl' : 'mx-auto w-full max-w-md'}>{children}</div>
    </div>
  );
}
