/**
 * Turning a finished round into something you can send to a friend.
 *
 * The encode/decode helpers for this have existed in gameTypes.ts since the
 * challenge feature was first written and nothing ever imported them — the
 * feature was designed and abandoned. This is the missing half.
 *
 * The code carries everything a round needs: which game, the seed, the score
 * to beat and who set it. That means the person receiving it does not need an
 * account, or a friendship, or even to be signed in — they open the link, play
 * the identical round, and see whether they won. Signing in only matters if
 * they want it recorded.
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Copy, Share2 } from 'lucide-react';
import { encodeChallengeCode, gameTypeToCode, DEFAULT_GAME_LEVEL } from '../../lib/games/gameTypes';
import type { GameDifficulty, GameType, KapitelScope } from '../../lib/games/gameTypes';

interface ShareChallengeProps {
  gameType: GameType;
  seed: number;
  score: number;
  playerName: string;
  /** The band the round was drawn from; the recipient must match it. */
  difficulty: GameDifficulty;
  /** The chapter scope, for a Kapitel game; the recipient must match it too. */
  kapitel?: KapitelScope;
}

export function buildChallengeUrl(
  gameType: GameType,
  seed: number,
  score: number,
  playerName: string,
  difficulty: GameDifficulty = DEFAULT_GAME_LEVEL,
  kapitel: KapitelScope = 'all',
): string {
  const code = encodeChallengeCode({
    v: 1,
    t: gameTypeToCode(gameType),
    s: seed,
    sc: score,
    // Kept short so the link stays pasteable into a chat message.
    n: playerName.slice(0, 15),
    d: difficulty,
    k: kapitel,
  });
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return `${origin}/duell/${code}`;
}

export function ShareChallenge({ gameType, seed, score, playerName, difficulty, kapitel }: ShareChallengeProps) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const url = buildChallengeUrl(gameType, seed, score, playerName, difficulty, kapitel);

  const share = async () => {
    const text = t('games.shareText', { score });
    // The native share sheet is the right thing on a phone and simply is not
    // there on most desktops, so the clipboard is the fallback rather than an
    // afterthought.
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Sprako', text, url });
        return;
      } catch {
        /* dismissed — fall through to copying */
      }
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard blocked; the code is on screen to copy by hand */
    }
  };

  return (
    <div className="rounded-3xl border border-df-line bg-df-s1 p-5">
      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-df-tx4">
        {t('games.shareTitle')}
      </p>
      <p className="mt-1.5 text-sm font-medium leading-relaxed text-df-tx3">
        {t('games.shareDesc', { score })}
      </p>

      {/* Shown, not just copied — a link that cannot be read cannot be checked,
          and on a locked-down browser the clipboard call simply fails. */}
      <p className="mt-3 truncate rounded-xl bg-df-s2 px-3 py-2 font-mono text-[11px] text-df-tx3">
        {url}
      </p>

      <button
        onClick={() => void share()}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0E2547] px-5 py-3.5 text-sm font-black text-white transition-colors hover:bg-[#1a3a6b]"
      >
        {copied ? <Check size={16} /> : navigator.share ? <Share2 size={16} /> : <Copy size={16} />}
        {copied ? t('games.shareCopied') : t('games.shareAction')}
      </button>
    </div>
  );
}
