export const GAME_CHALLENGE_ACCEPT_KEY = 'deutschflow:game:acceptedChallenge';

export type GameType = 'word-duel' | 'spelling-bee' | 'word-scramble';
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

export interface ChallengePayload {
  v: 1;
  t: 'WD' | 'SB' | 'WS';
  s: number;  // seed
  sc: number; // creator score
  n: string;  // creator name (max 15 chars)
}

export function encodeChallengeCode(payload: ChallengePayload): string {
  return btoa(JSON.stringify(payload)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

export function decodeChallengeCode(code: string): ChallengePayload | null {
  try {
    const padded = code.replace(/-/g, '+').replace(/_/g, '/');
    const json = atob(padded + '==='.slice((padded.length * 3) % 4));
    const p = JSON.parse(json) as ChallengePayload;
    if (p.v !== 1) return null;
    return p;
  } catch { return null; }
}

export function gameTypeFromCode(t: ChallengePayload['t']): GameType {
  return t === 'WD' ? 'word-duel' : t === 'SB' ? 'spelling-bee' : 'word-scramble';
}

export function gameTypeToCode(gt: GameType): ChallengePayload['t'] {
  return gt === 'word-duel' ? 'WD' : gt === 'spelling-bee' ? 'SB' : 'WS';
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
