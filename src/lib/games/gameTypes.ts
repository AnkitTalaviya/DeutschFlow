export const GAME_CHALLENGE_ACCEPT_KEY = 'sprako:game:acceptedChallenge';

export type GameType =
  | 'word-duel'
  | 'spelling-bee'
  | 'word-scramble'
  | 'artikel-duell'
  | 'plural-meister'
  | 'wortsuche'
  | 'satzbau';
export type GameDifficulty = 'easy' | 'medium' | 'hard';
export type GameMode = 'computer' | 'challenge';

export interface AcceptedChallengeIntent {
  challengeId: string;
  challengerId: string;
  gameType: GameType;
  seed: number;
  difficulty: GameDifficulty;
  challengerScore: number;
  challengerName: string;
}

export interface GameWord {
  de: string;
  en: string;
}

/**
 * Short codes keep a shared link small enough to paste into a chat message.
 * They are persisted inside challenge codes, so a code is never reused for a
 * different game.
 */
const GAME_CODES: Record<GameType, string> = {
  'word-duel':      'WD',
  'spelling-bee':   'SB',
  'word-scramble':  'WS',
  'artikel-duell':  'AD',
  'plural-meister': 'PM',
  'wortsuche':      'WG',
  'satzbau':        'SZ',
};

const GAME_BY_CODE: Record<string, GameType> = Object.fromEntries(
  Object.entries(GAME_CODES).map(([game, code]) => [code, game as GameType]),
);

export interface ChallengePayload {
  v: 1;
  t: string;  // game code, see GAME_CODES
  s: number;  // seed
  sc: number; // creator score
  n: string;  // creator name (max 15 chars)
}

export function encodeChallengeCode(payload: ChallengePayload): string {
  return btoa(JSON.stringify(payload)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

export function decodeChallengeCode(code: string): ChallengePayload | null {
  try {
    const urlSafe = code.replace(/-/g, '+').replace(/_/g, '/');
    // Restore the '=' padding that encodeChallengeCode strips to keep links
    // short. The previous arithmetic — '==='.slice((len * 3) % 4) — added three
    // '=' whenever the length was already a multiple of four, so every code of
    // that length failed to decode. This was never noticed because nothing
    // imported these helpers until now.
    const padding = (4 - (urlSafe.length % 4)) % 4;
    const json = atob(urlSafe + '='.repeat(padding));
    const p = JSON.parse(json) as ChallengePayload;
    // A hand-typed or truncated code must fail cleanly rather than start a
    // round with a NaN seed, which would desync the two players silently.
    if (p.v !== 1) return null;
    if (!gameTypeFromCode(p.t)) return null;
    if (!Number.isFinite(p.s) || !Number.isFinite(p.sc)) return null;
    return p;
  } catch { return null; }
}

/** null for an unknown code — a link from a newer build, or a typo. */
export function gameTypeFromCode(t: string): GameType | null {
  return GAME_BY_CODE[t] ?? null;
}

export function gameTypeToCode(gt: GameType): string {
  return GAME_CODES[gt];
}

export function seededShuffle<T>(arr: T[], seed: number): T[] {
  let s = seed;
  const rng = () => { s = (s * 1664525 + 1013904223) & 0xffffffff; return (s >>> 0) / 0xffffffff; };
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
