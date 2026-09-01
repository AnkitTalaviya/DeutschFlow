import { describe, expect, it } from 'vitest';

import { lookupLocal, lookupEnglish } from '../localDictionary';
import { LOCAL_DICTIONARY, DICT_DECKS, POS_NAMES } from '../../../data/search/localDictionary.generated';
import { REVERSE_INDEX } from '../../../data/search/localDictionaryReverse.generated';
import { norm } from '../germanStem';

/**
 * The local-first dictionary layer.
 *
 * Its whole value is being right often enough to be worth consulting. A layer
 * that answers rarely is a wasted download; one that answers *wrongly* is worse
 * than no layer at all, because it silently replaces a real dictionary with a
 * bad guess and the learner has no way to tell.
 */

describe('the local dictionary index', () => {
  it('covers the app’s whole vocabulary', () => {
    // 14,337 cards across every deck the app serves collapse to this many
    // distinct headwords. A sharp drop means a source stopped being ingested.
    expect(Object.keys(LOCAL_DICTIONARY).length).toBeGreaterThan(8000);
    expect(DICT_DECKS.length).toBeGreaterThan(100);
  });

  it('gives every entry a word and a meaning', () => {
    const broken: string[] = [];
    for (const [key, entry] of Object.entries(LOCAL_DICTIONARY)) {
      if (!entry.w?.trim()) broken.push(`${key}: no word`);
      else if (!entry.t?.trim()) broken.push(`${key}: no translation`);
      else if (!entry.lv) broken.push(`${key}: no level`);
    }
    expect(broken.slice(0, 20)).toEqual([]);
  });

  it('keys every entry the way the runtime looks it up', () => {
    /**
     * The failure this prevents is silent: a key built differently from the one
     * the lookup computes returns nothing, and the dictionary just quietly
     * never uses its own vocabulary.
     */
    const mismatched: string[] = [];
    for (const [key, entry] of Object.entries(LOCAL_DICTIONARY)) {
      if (norm(entry.w) !== key) mismatched.push(`${entry.w} keyed as ${key}`);
    }
    expect(mismatched.slice(0, 20)).toEqual([]);
  });

  it('resolves every part of speech and deck reference', () => {
    const dangling: string[] = [];
    for (const [key, entry] of Object.entries(LOCAL_DICTIONARY)) {
      if (entry.pos !== undefined && !POS_NAMES[entry.pos]) dangling.push(`${key}: pos ${entry.pos}`);
      for (const d of entry.d) if (!DICT_DECKS[d]) dangling.push(`${key}: deck ${d}`);
    }
    expect(dangling.slice(0, 20)).toEqual([]);
  });

  it('never indexes a rule card as a word', () => {
    /**
     * The decks that teach a pattern carry cards whose headword is a
     * demonstration — "leisten → die Leistung", "Vogel ↔ Vögel · Apfel ↔ Äpfel",
     * "-ung" — and whose translation is an explanation. Indexed, they answer
     * dictionary queries: searching "change" returned a card about umlaut
     * plurals, because the word change appeared in its rule text.
     *
     * A dictionary result has to be a word.
     */
    const notWords = Object.values(LOCAL_DICTIONARY)
      .filter((e) => /[→↔]/.test(e.w) || e.w.startsWith('-') || e.w.includes(' · ') || e.w.length > 40)
      .map((e) => e.w);
    expect(notWords.slice(0, 20)).toEqual([]);
  });

  it('never answers an English query with a rule explanation', async () => {
    // The reverse index is built from translations, so a rule card's prose was
    // reachable from any common word inside it.
    for (const query of ['change', 'work', 'person', 'time', 'make']) {
      const hit = await lookupLocal(query);
      if (!hit) continue;
      expect(hit.entry.t.slice(0, 5), query).not.toBe('RULE ');
      expect(hit.entry.w.startsWith('-'), query).toBe(false);
    }
  });

  it('points every English key at an entry that exists', () => {
    const dangling: string[] = [];
    for (const [word, keys] of Object.entries(REVERSE_INDEX)) {
      for (const key of keys) if (!LOCAL_DICTIONARY[key]) dangling.push(`${word} -> ${key}`);
    }
    expect(dangling.slice(0, 20)).toEqual([]);
  });
});

describe('looking a word up locally', () => {
  it('finds a word the learner has in a deck', async () => {
    const hit = await lookupLocal('Stammgast');
    expect(hit).not.toBeNull();
    expect(hit!.entry.t.toLowerCase()).toContain('regular');
    expect(hit!.via).toBe('exact');
    expect(hit!.decks.length).toBeGreaterThan(0);
  });

  it('does not care about capitalisation or a leading article', async () => {
    // A learner types what they saw, and what they saw may have had "die" in
    // front of it. All three must land on the same entry.
    const bare = await lookupLocal('Arbeit');
    const lower = await lookupLocal('arbeit');
    const withArticle = await lookupLocal('die Arbeit');
    expect(bare?.entry.w).toBe(lower?.entry.w);
    expect(bare?.entry.w).toBe(withArticle?.entry.w);
  });

  it('finds an inflected form through the stem', async () => {
    const hit = await lookupLocal('Stammgäste');
    expect(hit).not.toBeNull();
    expect(hit!.via).toBe('stem');
  });

  it('returns null for a word the app does not teach, so the chain runs', async () => {
    /**
     * The important negative. A local layer that guessed would replace PONS and
     * Gemini with something worse, and the learner would never know why the
     * dictionary had got vague.
     */
    for (const nonsense of ['xyzzyfoo', 'qwertzuiop', 'zzzzz']) {
      expect(await lookupLocal(nonsense), nonsense).toBeNull();
    }
  });

  it('ignores a query too short to mean anything', async () => {
    expect(await lookupLocal('')).toBeNull();
    expect(await lookupLocal('a')).toBeNull();
    expect(await lookupLocal('   ')).toBeNull();
  });

  it('answers an English query from the reverse index', async () => {
    const hits = await lookupEnglish('work');
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.every((h) => h.via === 'english')).toBe(true);
  });

  it('carries enough to be worth showing instead of a network call', async () => {
    /**
     * If a local hit showed less than the learner needs they would tap "search
     * online" every time, and the layer would have cost a download to save
     * nothing. A noun should arrive with its article and an example.
     */
    const hit = await lookupLocal('Arbeit');
    expect(hit).not.toBeNull();
    expect(hit!.entry.a).toBeTruthy();
    expect(hit!.entry.ex).toBeTruthy();
    expect(hit!.partOfSpeech).toBeTruthy();
  });

  it('answers a large share of the words the app itself teaches', async () => {
    /**
     * The measurement that decides whether any of this was worth building.
     * Sampled across the index rather than from the front, because the keys are
     * alphabetical and the first hundred are all A-words.
     */
    const keys = Object.keys(LOCAL_DICTIONARY);
    const step = Math.floor(keys.length / 200);
    let found = 0;
    for (let i = 0; i < keys.length; i += step) {
      if (await lookupLocal(LOCAL_DICTIONARY[keys[i]].w)) found += 1;
    }
    const sampled = Math.ceil(keys.length / step);
    expect(`${Math.round((found / sampled) * 100)}% >= 99%`).toBe('100% >= 99%');
  });
});
