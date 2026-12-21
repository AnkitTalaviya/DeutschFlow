import { describe, expect, it } from 'vitest';

import { SEARCH_INDEX } from '../../../data/search/index.generated';
import { indexSize, searchContent, searchSuggestions } from '../contentSearch';

/**
 * These run against the real generated index, so they fail when the index goes
 * stale as well as when the matching breaks — the same guard the deck manifest
 * has. If a test here fails after adding content, regenerate:
 *
 *   npx tsx scripts/content/build-search-index.ts
 */

const titles = (query: string, kind: string) =>
  searchContent(query).groups.find((g) => g.kind === kind)?.hits.map((h) => h.entry.title) ?? [];

describe('search index', () => {
  it('covers every kind', () => {
    const counts = indexSize();
    expect(counts.deck).toBeGreaterThan(40);
    expect(counts.grammar).toBeGreaterThan(200);
    expect(counts.quiz).toBeGreaterThan(0);
    expect(counts.training).toBeGreaterThan(80);
    expect(counts.tool).toBeGreaterThan(10);
  });

  it('has no entry without a title, and no duplicate within a kind', () => {
    for (const entry of SEARCH_INDEX) {
      expect(entry.title.trim().length).toBeGreaterThan(0);
      expect(entry.id.trim().length).toBeGreaterThan(0);
    }
    const keys = SEARCH_INDEX.map((e) => `${e.kind}:${e.id}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('every tool id is a real app view target', () => {
    // Guards against a tool row that navigates nowhere. Kept as a literal list
    // rather than importing AppView, so a renamed view fails loudly here.
    const views = new Set([
      'dictionary', 'srs', 'quizzes', 'training', 'grammar-browser', 'phrasebook',
      'starred', 'games', 'story', 'quiz', 'sprechen', 'daily-tips', 'profile',
      'credits', 'billing', 'tutor',
    ]);
    for (const entry of SEARCH_INDEX.filter((e) => e.kind === 'tool')) {
      expect(views).toContain(entry.id);
    }
  });
});

describe('searchContent', () => {
  it('says nothing until there is something to go on', () => {
    expect(searchContent('').total).toBe(0);
    expect(searchContent('d').total).toBe(0);
  });

  it('finds a flashcard deck by name', () => {
    expect(titles('restaurant', 'deck').join(' ')).toMatch(/Restaurant/i);
  });

  it('finds a grammar topic and its quiz from the same query', () => {
    const out = searchContent('dativ');
    const kinds = out.groups.map((g) => g.kind);
    expect(kinds).toContain('grammar');
    expect(kinds).toContain('quiz');
  });

  it('finds an exam task', () => {
    expect(titles('sprachbausteine', 'training').length).toBeGreaterThan(0);
  });

  it('finds a screen by an English word for it', () => {
    expect(titles('dictionary', 'tool')).toContain('Wörterbuch');
  });

  it('survives a missing umlaut', () => {
    expect(titles('prasentation', 'deck').join(' ')).toMatch(/Präsentation/);
  });

  it('survives an outright misspelling', () => {
    const out = searchContent('prasentaton');
    expect(out.total).toBeGreaterThan(0);
  });

  it('flags when every hit needed a typo forgiven', () => {
    expect(searchContent('prasentaton').correctedOnly).toBe(true);
    expect(searchContent('restaurant').correctedOnly).toBe(false);
  });

  it('finds tasks by the format name, which appears in no title', () => {
    // How a learner actually refers to these — "the Wortbank one", "Diktat".
    expect(titles('wortbank', 'training').length).toBeGreaterThan(0);
    expect(titles('diktat', 'training').length).toBeGreaterThan(0);
    expect(titles('zuordnung', 'training').length).toBeGreaterThan(0);
    expect(titles('fehler finden', 'training').length).toBeGreaterThan(0);
  });

  it('returns nothing for a query that means nothing here', () => {
    expect(searchContent('qwertzuiop').total).toBe(0);
  });

  it('orders groups the same way every time', () => {
    const kinds = searchContent('dativ').groups.map((g) => g.kind);
    const expected = ['deck', 'grammar', 'quiz', 'training', 'tool'];
    expect(kinds).toEqual(expected.filter((k) => kinds.includes(k as never)));
  });
});

describe('searchSuggestions', () => {
  it('offers real entries before anything is typed', () => {
    const suggestions = searchSuggestions();
    expect(suggestions.length).toBeGreaterThan(3);
    for (const entry of suggestions) expect(entry.kind).toBe('tool');
  });
});
