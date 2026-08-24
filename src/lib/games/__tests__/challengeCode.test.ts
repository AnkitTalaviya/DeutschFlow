/**
 * Challenge codes travel in a URL someone pastes into a chat, so they have to
 * survive the round trip exactly. These helpers sat unused in the codebase from
 * the day they were written, which is how a padding bug lived in them: every
 * code whose length happened to be a multiple of four failed to decode.
 */
import { describe, it, expect } from 'vitest';
import {
  decodeChallengeCode,
  encodeChallengeCode,
  gameTypeFromCode,
  gameTypeToCode,
} from '../gameTypes';
import type { GameType } from '../gameTypes';

const GAMES: GameType[] = [
  'word-duel', 'spelling-bee', 'word-scramble',
  'artikel-duell', 'plural-meister', 'wortsuche', 'satzbau',
];

describe('challenge codes', () => {
  it('round-trips every game', () => {
    for (const game of GAMES) {
      const code = encodeChallengeCode({ v: 1, t: gameTypeToCode(game), s: 4242, sc: 9, n: 'Lena' });
      const back = decodeChallengeCode(code);
      expect(back, game).not.toBeNull();
      expect(gameTypeFromCode(back!.t)).toBe(game);
      expect(back!.s).toBe(4242);
      expect(back!.sc).toBe(9);
      expect(back!.n).toBe('Lena');
    }
  });

  it('round-trips at every payload length, padded or not', () => {
    // The regression. Name length shifts the base64 length through all four
    // residues, and one of them used to be un-decodable.
    for (let len = 1; len <= 15; len += 1) {
      const name = 'x'.repeat(len);
      const code = encodeChallengeCode({ v: 1, t: 'AD', s: 1, sc: 1, n: name });
      expect(decodeChallengeCode(code)?.n, `name length ${len}`).toBe(name);
    }
  });

  it('survives seeds and scores at the edges', () => {
    const code = encodeChallengeCode({ v: 1, t: 'WG', s: 999999, sc: 0, n: '' });
    const back = decodeChallengeCode(code);
    expect(back?.s).toBe(999999);
    expect(back?.sc).toBe(0);
  });

  it('stays URL-safe', () => {
    for (let seed = 0; seed < 200; seed += 7) {
      const code = encodeChallengeCode({ v: 1, t: 'PM', s: seed, sc: seed % 13, n: 'Änne Müller' });
      expect(code, String(seed)).toMatch(/^[A-Za-z0-9_-]+$/);
    }
  });

  it('refuses a code that is not one of ours', () => {
    expect(decodeChallengeCode('ZZZnotarealcode')).toBeNull();
    expect(decodeChallengeCode('')).toBeNull();
    expect(decodeChallengeCode('!!!!')).toBeNull();
  });

  it('refuses a code for a game this build does not have', () => {
    const code = encodeChallengeCode({ v: 1, t: 'XX', s: 1, sc: 1, n: 'a' });
    expect(decodeChallengeCode(code)).toBeNull();
  });

  it('refuses a truncated code rather than starting a round with a NaN seed', () => {
    const code = encodeChallengeCode({ v: 1, t: 'AD', s: 4242, sc: 9, n: 'Lena' });
    expect(decodeChallengeCode(code.slice(0, code.length - 8))).toBeNull();
  });
});
