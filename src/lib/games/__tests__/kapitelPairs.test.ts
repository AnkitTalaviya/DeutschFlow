import { describe, expect, it } from 'vitest';

import { PAIR_ITEMS } from '../../../data/games/kapitelPairs';
import { TREND_ITEMS } from '../../../data/games/kapitelTrends';
import { buildPaarjagdRound, buildTrendRound } from '../kapitelRounds';
import { KAPITEL_SCOPES } from '../gameTypes';

/**
 * Both games are authored data, so the compiler guarantees the shape and
 * nothing guarantees the sense. The failure mode in each is the same: a
 * question with two right answers, which marks one of them wrong and gives the
 * learner no way to know why.
 */

describe('Paarjagd pairs', () => {
  it('covers all three chapters with room to spare', () => {
    for (const k of ['k1', 'k2', 'k3'] as const) {
      const n = PAIR_ITEMS.filter((p) => p.kapitel === k).length;
      // A round is 6. Twelve means a chapter can be played twice without
      // repeating itself.
      expect(`${k}: ${n >= 12}`).toBe(`${k}: true`);
    }
  });

  it('never lists the same complement twice', () => {
    const lefts = PAIR_ITEMS.map((p) => p.left);
    const dupes = lefts.filter((l, i) => lefts.indexOf(l) !== i);
    expect([...new Set(dupes)]).toEqual([]);
  });

  it('gives every pair a translation', () => {
    const thin = PAIR_ITEMS.filter((p) => p.english.trim().length < 5).map((p) => p.left);
    expect(thin).toEqual([]);
  });

  it('never leaves half a pair empty', () => {
    const bad = PAIR_ITEMS
      .filter((p) => !p.left.trim() || !p.right.trim())
      .map((p) => `${p.left}|${p.right}`);
    expect(bad).toEqual([]);
  });

  it('never puts two pairs sharing a verb in one round', () => {
    /**
     * The check this game exists on. `gehen` belongs to "in Erfüllung gehen"
     * and "auf die Nerven gehen", `sein` to four pairs. With two of them on
     * screen there are two right answers for one tile, and whichever the
     * learner picks, one of them is marked wrong.
     */
    for (const seed of [1, 42, 500, 7777, 90210]) {
      for (const scope of KAPITEL_SCOPES) {
        const round = buildPaarjagdRound(6, seed, scope);
        const verbs = round.pairs.map((p) => p.right);
        expect(`${scope}/${seed}: ${new Set(verbs).size}`).toBe(`${scope}/${seed}: ${verbs.length}`);
      }
    }
  });

  it('gives two players the same round from one seed', () => {
    expect(buildPaarjagdRound(6, 4242, 'all')).toEqual(buildPaarjagdRound(6, 4242, 'all'));
  });

  it('never puts a pair on the same row', () => {
    /**
     * Two independent shuffles align a row about one time in six, and half a
     * board roughly one round in sixteen — often enough for a learner to notice
     * that reading straight across sometimes works and start matching by
     * position instead of by German. The builder deranges the second column, so
     * this is a guarantee rather than a probability.
     */
    const aligned: string[] = [];
    for (let seed = 1; seed <= 120; seed += 1) {
      for (const scope of KAPITEL_SCOPES) {
        const round = buildPaarjagdRound(6, seed, scope);
        round.left.forEach((l, i) => {
          const partner = round.pairs.find((p) => p.left === l)?.right;
          if (partner === round.right[i]) aligned.push(`${scope}/${seed}: "${l}" faces "${partner}"`);
        });
      }
    }
    expect(aligned).toEqual([]);
  });

  it('still shows every half exactly once after the derangement', () => {
    // The swap must move tiles around, never drop or duplicate one.
    for (let seed = 1; seed <= 60; seed += 1) {
      const round = buildPaarjagdRound(6, seed, 'all');
      expect([...round.right].sort()).toEqual(round.pairs.map((p) => p.right).sort());
      expect([...round.left].sort()).toEqual(round.pairs.map((p) => p.left).sort());
    }
  });

  it('fills the round from the chapter that was asked for', () => {
    for (const scope of ['k1', 'k2', 'k3'] as const) {
      const round = buildPaarjagdRound(6, 11, scope);
      expect(round.pairs).toHaveLength(6);
      expect(round.pairs.every((p) => p.kapitel === scope)).toBe(true);
      expect(round.left).toHaveLength(6);
      expect(round.right).toHaveLength(6);
    }
  });
});

describe('Trendpfeil items', () => {
  it('offers enough curves for a round without repeating', () => {
    expect(TREND_ITEMS.length).toBeGreaterThanOrEqual(16);
  });

  it('gives every item exactly three wrong answers, none of them the right one', () => {
    for (const item of TREND_ITEMS) {
      expect(item.wrong, item.answer).toHaveLength(3);
      expect(item.wrong, item.answer).not.toContain(item.answer);
      expect(new Set(item.wrong).size, item.answer).toBe(3);
    }
  });

  it('draws a line from at least three points', () => {
    // Two points is a straight segment, which cannot show a trend changing
    // direction — and half these descriptions are about it changing.
    for (const item of TREND_ITEMS) {
      expect(item.series.length, item.answer).toBeGreaterThanOrEqual(3);
      expect(item.series.every((n) => Number.isFinite(n)), item.answer).toBe(true);
    }
  });

  it('matches the direction it claims', () => {
    /**
     * A curve filed under the wrong description is the one error nothing else
     * would notice. Only the unambiguous cases are checked — a phrase naming a
     * rise must actually end higher than it started, and one naming a flat
     * line must not move at all.
     */
    const wrongWay: string[] = [];
    for (const item of TREND_ITEMS) {
      const first = item.series[0];
      const last = item.series[item.series.length - 1];
      const a = item.answer;
      const risesInWords = /(angestiegen|gestiegen|Anstieg|steigende|verdoppelt|steigt)/.test(a)
        && !/(zuerst|am Ende|abwechselnd|schwankt)/.test(a);
      const fallsInWords = /(zurückgegangen|gefallen|Rückgang|abnehmende|halbiert|fällt|eingebrochen)/.test(a)
        && !/(zuerst|am Ende|abwechselnd|schwankt)/.test(a);
      const flatInWords = /(gleich geblieben|unverändert|konstant)/.test(a)
        && !/(zuerst|am Ende|abwechselnd|schwankt)/.test(a);

      if (risesInWords && last <= first) wrongWay.push(`${a} — ${item.series.join(',')} does not rise`);
      if (fallsInWords && last >= first) wrongWay.push(`${a} — ${item.series.join(',')} does not fall`);
      if (flatInWords && new Set(item.series).size !== 1) {
        wrongWay.push(`${a} — ${item.series.join(',')} is not flat`);
      }
    }
    expect(wrongWay).toEqual([]);
  });

  it('gives two players the same round from one seed', () => {
    expect(buildTrendRound(10, 4242)).toEqual(buildTrendRound(10, 4242));
  });

  it('always offers four options with the answer among them', () => {
    for (const seed of [1, 99, 12345]) {
      for (const q of buildTrendRound(10, seed)) {
        expect(q.options).toHaveLength(4);
        expect(q.options).toContain(q.answer);
        expect(new Set(q.options).size).toBe(4);
      }
    }
  });

  it('never repeats a curve within a round', () => {
    const seen = buildTrendRound(16, 606).map((q) => q.series.join(','));
    expect(new Set(seen).size).toBe(seen.length);
  });
});
