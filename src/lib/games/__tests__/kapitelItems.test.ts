import { describe, expect, it } from 'vitest';

import en from '../../../locales/en.json';
import de from '../../../locales/de.json';
import { SORT_MODES } from '../../../data/games/kapitelItems';
import { buildSortRound, sortModesFor } from '../kapitelRounds';
import { KAPITEL_SCOPES } from '../gameTypes';

/**
 * Hand-authored data, so the compiler guarantees the shape and nothing
 * guarantees the content. A Sortierduell item on the wrong side of its own
 * contrast marks a learner wrong for being right, and the only symptom is
 * confusion — there is no other place that would notice.
 */

describe('Sortierduell items', () => {
  it('offers four sorts, each labelled', () => {
    expect(SORT_MODES).toHaveLength(4);
    const modes = SORT_MODES.map((m) => m.mode);
    expect(new Set(modes).size).toBe(4);
  });

  for (const spec of SORT_MODES) {
    describe(spec.mode, () => {
      it('has enough on both sides to fill a balanced round', () => {
        // A round takes half from each basket. Ten a side means a 20-item round
        // never repeats and never leans one way.
        const left = spec.items.filter((i) => !i.right);
        const right = spec.items.filter((i) => i.right);
        expect(`left ${left.length >= 10}`).toBe('left true');
        expect(`right ${right.length >= 10}`).toBe('right true');
      });

      it('never lists the same item twice', () => {
        const texts = spec.items.map((i) => i.text);
        const dupes = texts.filter((tx, i) => texts.indexOf(tx) !== i);
        expect([...new Set(dupes)]).toEqual([]);
      });

      it('explains every item', () => {
        const thin = spec.items.filter((i) => i.why.trim().length < 15).map((i) => i.text);
        expect(thin).toEqual([]);
      });

      it('names chapters that exist', () => {
        expect(spec.kapitel.length).toBeGreaterThan(0);
        for (const k of spec.kapitel) expect(['k1', 'k2', 'k3']).toContain(k);
      });
    });
  }

  it('puts the subordinators left and the rest right', () => {
    /**
     * The one that would be silently wrong. Every word in the left basket must
     * genuinely send the verb to the end, and every word on the right must
     * genuinely leave the main clause alone — this is the whole contrast, and
     * getting one item backwards teaches the opposite of the rule.
     */
    const spec = SORT_MODES.find((m) => m.mode === 'verbstellung')!;
    const SUBORDINATORS = new Set([
      'weil', 'da', 'wenn', 'falls', 'obwohl', 'sofern', 'damit',
      'bevor', 'nachdem', 'während', 'sodass', 'seitdem',
    ]);
    const wrong: string[] = [];
    for (const item of spec.items) {
      const isSub = SUBORDINATORS.has(item.text);
      if (isSub === item.right) wrong.push(`${item.text} is on the ${item.right ? 'right' : 'left'}`);
    }
    expect(wrong).toEqual([]);
  });

  it('puts Partizip I left and Partizip II right', () => {
    /**
     * Partizip I is the infinitive plus d, and every German infinitive ends in
     * n — so the attribute always ends -nd plus an adjective ending. Not -end:
     * plaudern is an -ern verb and gives plaudernde, which an -end test rejects.
     *
     * No Partizip II lands there. They end -t or -en plus an ending
     * (festgelegten, gewachsenen), never -nd.
     */
    const spec = SORT_MODES.find((m) => m.mode === 'partizip')!;
    const wrong: string[] = [];
    for (const item of spec.items) {
      // The participle is the word directly before the noun.
      const words = item.text.split(/\s+/);
      const participle = words[words.length - 2] ?? '';
      const looksLikeP1 = /nd(e|en|er|es)?$/.test(participle);
      if (looksLikeP1 === item.right) {
        wrong.push(`${item.text} — "${participle}" on the ${item.right ? 'right' : 'left'}`);
      }
    }
    expect(wrong).toEqual([]);
  });

  it('never puts a genitive preposition in the dative basket', () => {
    const spec = SORT_MODES.find((m) => m.mode === 'kasus')!;
    const GENITIVE = new Set([
      'aufgrund', 'wegen', 'dank', 'trotz', 'während',
      'statt', 'innerhalb', 'außerhalb', 'anlässlich', 'infolge',
    ]);
    const wrong = spec.items
      .filter((i) => GENITIVE.has(i.text) === i.right)
      .map((i) => `${i.text} → ${i.right ? 'Dativ' : 'Genitiv'}`);
    expect(wrong).toEqual([]);
  });

  it('has a translation for every label it names', () => {
    // A missing key renders as the raw key — "games.sortVerbEnd" — on a button.
    // Not Record<string, string>: the games block also holds a nested
    // `difficulty` object, so the value type has to stay open.
    const games = en.games as Record<string, unknown>;
    const gamesDe = de.games as Record<string, unknown>;
    const missing: string[] = [];
    for (const spec of SORT_MODES) {
      for (const key of [spec.titleKey, spec.leftKey, spec.rightKey]) {
        const short = key.replace(/^games\./, '');
        if (typeof games[short] !== 'string') missing.push(`en:${key}`);
        if (typeof gamesDe[short] !== 'string') missing.push(`de:${key}`);
      }
    }
    expect(missing).toEqual([]);
  });
});

describe('Sortierduell rounds', () => {
  it('gives two players the same round from one seed', () => {
    expect(buildSortRound(20, 4242, 'all')).toEqual(buildSortRound(20, 4242, 'all'));
  });

  it('gives different seeds different rounds', () => {
    const a = buildSortRound(20, 1, 'all').items.map((i) => i.text);
    const b = buildSortRound(20, 2, 'all').items.map((i) => i.text);
    expect(a).not.toEqual(b);
  });

  it('never repeats an item within a round', () => {
    for (const seed of [1, 99, 12345]) {
      const texts = buildSortRound(20, seed, 'all').items.map((i) => i.text);
      expect(new Set(texts).size).toBe(texts.length);
    }
  });

  it('balances the two baskets, so tapping one side cannot win', () => {
    /**
     * The check that protects the exercise. A round that came out 18 left and
     * 2 right would be beaten by tapping left eighteen times, which drills the
     * opposite of a contrast.
     */
    for (const seed of [1, 7, 500, 90210]) {
      const items = buildSortRound(20, seed, 'all').items;
      const right = items.filter((i) => i.right).length;
      expect(`${seed}: ${right}`).toBe(`${seed}: ${Math.floor(items.length / 2)}`);
    }
  });

  it('fills the round it was asked for', () => {
    for (const n of [10, 16, 20]) {
      expect(buildSortRound(n, 33, 'all').items).toHaveLength(n);
    }
  });

  it('offers only sorts that belong to the chosen chapter', () => {
    expect(sortModesFor('k1').map((m) => m.mode)).toEqual(['anrede']);
    expect(sortModesFor('k2').map((m) => m.mode)).toEqual(['verbstellung']);
    // Verb position runs through both Kapitel 2 and 3, so Kapitel 3 offers it
    // alongside its own two contrasts.
    expect(sortModesFor('k3').map((m) => m.mode)).toEqual(['verbstellung', 'partizip', 'kasus']);
    expect(sortModesFor('all')).toHaveLength(4);
  });

  it('never leaves a chapter with nothing to play', () => {
    for (const scope of KAPITEL_SCOPES) {
      const round = buildSortRound(20, 5, scope);
      expect(`${scope}: ${round.items.length}`).toBe(`${scope}: 20`);
    }
  });
});
