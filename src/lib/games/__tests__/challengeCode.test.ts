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
  isKapitelScope,
  KAPITEL_SCOPES,
} from '../gameTypes';
import { GAME_TYPES } from '../gameCatalog';

/**
 * Taken from the catalogue rather than written out here.
 *
 * This list used to be a literal, so a game added to the union was not covered
 * by any of the checks below until someone remembered to add it twice. That is
 * the same drift that once left three shipped games missing from the hub and
 * absent from the backend's allow-list; deriving it means an eighth game is
 * tested the moment it is registered.
 */
const GAMES = GAME_TYPES;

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

/**
 * The payload carries a display name straight from the user's Google account,
 * and btoa is Latin-1 only. A single emoji or CJK character used to throw
 * InvalidCharacterError — from a call in the result screen's render body, so it
 * took the whole screen down rather than just failing to make a link.
 */
describe('names outside Latin-1', () => {
  const NAMES = [
    'Ankit 🎮',        // emoji — the common case, people put them in Google names
    '李明',            // CJK
    'Ольга',           // Cyrillic
    'Ünal Öztürk',     // Latin-1, must keep working
    'Ánh Nguyễn',      // Latin Extended + combining marks
    '👩‍👩‍👧‍👦 family',  // ZWJ sequence
  ];

  for (const n of NAMES) {
    it(`round-trips ${n}`, () => {
      const code = encodeChallengeCode({ v: 1, t: 'WD', s: 42, sc: 900, n });
      expect(code).not.toMatch(/[+/=]/);
      expect(decodeChallengeCode(code)?.n).toBe(n);
    });
  }

  it('does not throw while building a code', () => {
    expect(() => encodeChallengeCode({ v: 1, t: 'WD', s: 1, sc: 1, n: '🎮🎯🔥' })).not.toThrow();
  });
});

/**
 * Difficulty selects the CEFR band the seeded games draw from. Without it in
 * the payload the landing page forced 'medium', so a sender who played on
 * 'hard' and their recipient answered different questions from one seed.
 */
describe('difficulty travels with the link', () => {
  for (const d of ['easy', 'medium', 'hard'] as const) {
    it(`round-trips ${d}`, () => {
      const code = encodeChallengeCode({ v: 1, t: 'AD', s: 7, sc: 5, n: 'A', d });
      expect(decodeChallengeCode(code)?.d).toBe(d);
    });
  }

  it('a link from an older build still opens, with no difficulty', () => {
    const code = encodeChallengeCode({ v: 1, t: 'AD', s: 7, sc: 5, n: 'A' });
    const p = decodeChallengeCode(code);
    expect(p).not.toBeNull();
    expect(p?.d).toBeUndefined();
  });
});

/**
 * The chapter scope travels for exactly the reason the difficulty does.
 *
 * A Kapitel-1 round and a mixed round are different games from the same seed —
 * different sentences, different wrong answers — so a sender who played one
 * chapter and a recipient handed the mixed pool would compare two scores earned
 * on two different sets of questions, with nothing anywhere reporting an error.
 */
describe('chapter scope travels with the link', () => {
  for (const k of KAPITEL_SCOPES) {
    it(`round-trips ${k}`, () => {
      const code = encodeChallengeCode({ v: 1, t: 'SL', s: 7, sc: 5, n: 'A', k });
      expect(decodeChallengeCode(code)?.k).toBe(k);
    });
  }

  it('carries the scope alongside the difficulty, not instead of it', () => {
    const code = encodeChallengeCode({ v: 1, t: 'SL', s: 11, sc: 3, n: 'Lena', d: 'hard', k: 'k2' });
    const p = decodeChallengeCode(code);
    expect(p?.d).toBe('hard');
    expect(p?.k).toBe('k2');
  });

  it('a link from before the Kapitel games still opens, with no scope', () => {
    // Those rounds were drawn from the whole pool, so 'all' is what the reader
    // falls back to — see ChallengeLandingPage and GamesHub.
    const code = encodeChallengeCode({ v: 1, t: 'WD', s: 7, sc: 5, n: 'A', d: 'easy' });
    const p = decodeChallengeCode(code);
    expect(p).not.toBeNull();
    expect(p?.k).toBeUndefined();
  });

  it('stays URL-safe and short enough to paste with a scope attached', () => {
    const code = encodeChallengeCode({ v: 1, t: 'SL', s: 999999, sc: 1800, n: 'Änne Müller', d: 'hard', k: 'k3' });
    expect(code).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(code.length).toBeLessThan(120);
    expect(decodeChallengeCode(code)?.k).toBe('k3');
  });

  it('recognises a valid scope and rejects anything else', () => {
    expect(isKapitelScope('k2')).toBe(true);
    expect(isKapitelScope('all')).toBe(true);
    expect(isKapitelScope('k9')).toBe(false);
    expect(isKapitelScope(undefined)).toBe(false);
  });
});
