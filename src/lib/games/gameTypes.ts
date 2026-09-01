export const GAME_CHALLENGE_ACCEPT_KEY = 'sprako:game:acceptedChallenge';

export type GameType =
  | 'word-duel'
  | 'spelling-bee'
  | 'word-scramble'
  | 'artikel-duell'
  | 'plural-meister'
  | 'wortsuche'
  | 'satzbau'
  | 'praepositionsjagd'
  // Drawn from the B2.1 Kapitel 1-3 decks rather than the general word pool.
  | 'satzluecke'
  | 'sortierduell'
  | 'paarjagd'
  | 'trendpfeil';
/**
 * Difficulty is the learner's CEFR level, not a vague easy/medium/hard.
 *
 * It used to be three bands, where 'easy' meant A1 and A2 together. The pool
 * behind it was two thirds A2, so an "easy" round was A2 vocabulary — which is
 * why A1 learners reported that the easiest setting was too hard. Six levels
 * with a pool quota each means A1 asks A1 words.
 */
export type GameDifficulty = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export const GAME_LEVELS: GameDifficulty[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const DEFAULT_GAME_LEVEL: GameDifficulty = 'A2';

/**
 * Old challenge links and stored challenges carry easy/medium/hard.
 *
 * They map to the middle of the band each used to cover, so a link someone
 * sent last week still opens and still plays roughly the round it described.
 * Anything unrecognised falls to the default rather than crashing a round.
 */
export function normaliseDifficulty(value: string | null | undefined): GameDifficulty {
  if (value && (GAME_LEVELS as string[]).includes(value)) return value as GameDifficulty;
  if (value === 'easy') return 'A2';
  if (value === 'medium') return 'B1';
  if (value === 'hard') return 'B2';
  return DEFAULT_GAME_LEVEL;
}

/**
 * How well and how fast the computer plays, by level.
 *
 * One definition rather than the six near-copies that had accumulated across
 * the game components — they had already drifted apart by a few percent, and
 * an A1 learner should not meet the same opponent as a C2 one.
 */
export function cpuAccuracyFor(level: GameDifficulty): number {
  return { A1: 0.5, A2: 0.62, B1: 0.72, B2: 0.82, C1: 0.9, C2: 0.95 }[level];
}

/**
 * How long the computer takes, scaled from a base the game supplies.
 *
 * The base has to come from the caller because it is a property of the task,
 * not of the level: unscrambling a word takes far longer than tapping der or
 * die, and Word-Scramble's opponent waited ten seconds where Choice-Game's
 * waited two and a half. One flat delay would have made the scramble opponent
 * four times faster overnight.
 */
export function cpuDelayFor(level: GameDifficulty, baseMs: number): number {
  const factor = { A1: 1.7, A2: 1.35, B1: 1, B2: 0.78, C1: 0.6, C2: 0.45 }[level];
  const scaled = baseMs * factor;
  return scaled + Math.random() * scaled * 0.7;
}
export type GameMode = 'computer' | 'challenge';

/**
 * Which B2.1 chapter a Kapitel game draws from; 'all' mixes the three.
 *
 * Declared here rather than beside the round builders because it travels in a
 * challenge payload, and the payload must not depend on the generated pool.
 */
export type KapitelScope = 'all' | 'k1' | 'k2' | 'k3';

export const KAPITEL_SCOPES: KapitelScope[] = ['all', 'k1', 'k2', 'k3'];

export function isKapitelScope(value: unknown): value is KapitelScope {
  return typeof value === 'string' && (KAPITEL_SCOPES as string[]).includes(value);
}

/**
 * How long a round runs and whether it is against the clock.
 *
 * Kept apart from difficulty, which chooses *which* questions get asked. These
 * choose the shape of the session: a learner working through a chapter wants a
 * long, quiet round, and the same learner five minutes before a train wants
 * twenty questions and a timer.
 */
export interface PracticeSettings {
  /** false plays without a countdown, and without the speed bonus. */
  timer: boolean;
  /**
   * Questions per round, or 'unlimited' to keep going until the learner stops.
   *
   * Every game clamps this to what its own material can supply — Trendpfeil has
   * twenty curves, so fifty is twenty — and shows the real number in its
   * counter rather than the number that was asked for.
   */
  count: 20 | 50 | 'unlimited';
}

export const PRACTICE_COUNTS: PracticeSettings['count'][] = [20, 50, 'unlimited'];

export const DEFAULT_PRACTICE: PracticeSettings = { timer: true, count: 20 };

export interface AcceptedChallengeIntent {
  challengeId: string;
  challengerId: string;
  gameType: GameType;
  seed: number;
  difficulty: GameDifficulty;
  challengerScore: number;
  challengerName: string;
  /** Absent on challenges sent before Kapitel games existed. */
  kapitel?: KapitelScope;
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
  'praepositionsjagd': 'PR',
  'satzluecke':     'SL',
  'sortierduell':   'SD',
  'paarjagd':       'PJ',
  'trendpfeil':     'TP',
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
  /**
   * Difficulty. Optional so links made by older builds still open — they fall
   * back to 'medium', which is what the landing page used to hardcode.
   *
   * It has to travel with the link: for the four seeded games difficulty picks
   * the CEFR band the questions are drawn from, so a sender who played on
   * 'hard' and a recipient forced to 'medium' answered different questions from
   * the same seed and then compared scores.
   */
  d?: GameDifficulty;
  /**
   * Chapter scope for the Kapitel games, for exactly the same reason as `d`.
   *
   * A Kapitel 1 round and a mixed round are different games even from one
   * seed, so a sender who played Kapitel 1 and a recipient defaulted to the
   * mixed pool would answer different sentences and still compare scores.
   *
   * Optional, so every link made before this existed still opens; it falls
   * back to 'all', which is what those rounds were.
   */
  k?: KapitelScope;
  /**
   * Questions in the round, and whether it was timed.
   *
   * Same reasoning as `d` and `k`: a twenty-question timed round and a fifty
   * question untimed one are not comparable, so a link that did not carry these
   * would invite two people to compare scores earned under different rules.
   *
   * Both optional, so every link made before practice settings existed still
   * opens — those rounds were the catalogue's own length, with the clock on.
   * An unlimited round has no fixed length and is never shareable.
   */
  q?: number;
  /** 1 means the round was played without a clock. */
  nt?: 1;
}

/**
 * btoa is Latin-1 only: it throws on any code point above 255.
 *
 * The payload carries a display name straight from the user's Google account,
 * so a single emoji or CJK character in it — 'Ankit 🎮', '李明' — threw
 * InvalidCharacterError. buildChallengeUrl is called in the render body of the
 * result screen, so that took the whole screen down rather than just failing to
 * produce a link. Encoding UTF-8 to bytes first makes any name safe.
 */
export function encodeChallengeCode(payload: ChallengePayload): string {
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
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
    const binary = atob(urlSafe + '='.repeat(padding));
    // Mirror of the UTF-8 encode above; atob alone would mangle any name
    // outside Latin-1 back into replacement characters.
    const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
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
