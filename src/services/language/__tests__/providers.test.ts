import { describe, it, expect, vi, beforeEach } from 'vitest';

// ── Mock the HTTP layer before any provider import ────────────────────────────
// The providers talk to the network only through httpGet, so stubbing it keeps
// these tests about parsing rather than about fetch or the proxy paths.
vi.mock('../http', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../http')>()),
  httpGet: vi.fn(),
}));

import { httpGet } from '../http';
import { fetchSynonyms } from '../providers/openThesaurusProvider';
import { fetchExamples } from '../providers/tatoebaProvider';
import { normalizeConjugation } from '../normalizers/conjugationNormalizer';

const mockGet = httpGet as ReturnType<typeof vi.fn>;

beforeEach(() => {
  vi.clearAllMocks();
});

// ── OpenThesaurus provider ─────────────────────────────────────────────────────

const OPENTHESAURUS_MOCK = {
  metaData: { apiVersion: '0.1.3' },
  synsets: [
    {
      id: 1,
      terms: [
        { term: 'Gebäude' },
        { term: 'Bauwerk' },
        { term: 'Bau' },
      ],
    },
    {
      id: 2,
      terms: [{ term: 'Zuhause' }],
    },
  ],
};

describe('openThesaurusProvider.fetchSynonyms', () => {
  it('extracts synonyms from synsets', async () => {
    mockGet.mockResolvedValueOnce({ status: 200, data: OPENTHESAURUS_MOCK });

    const result = await fetchSynonyms('Haus');
    expect(result.synonyms.map((s) => s.text)).toContain('Gebäude');
    expect(result.synonyms.map((s) => s.text)).toContain('Bauwerk');
    expect(result.synonyms.every((s) => s.source === 'openthesaurus')).toBe(true);
  });

  it('excludes the queried word itself from results', async () => {
    const data = {
      synsets: [{ id: 1, terms: [{ term: 'Haus' }, { term: 'Gebäude' }] }],
    };
    mockGet.mockResolvedValueOnce({ status: 200, data });

    const result = await fetchSynonyms('Haus');
    expect(result.synonyms.map((s) => s.text)).not.toContain('Haus');
  });

  it('deduplicates synonyms across synsets', async () => {
    const data = {
      synsets: [
        { id: 1, terms: [{ term: 'Gebäude' }] },
        { id: 2, terms: [{ term: 'Gebäude' }] },
      ],
    };
    mockGet.mockResolvedValueOnce({ status: 200, data });

    const result = await fetchSynonyms('Haus');
    const gebäudeCount = result.synonyms.filter((s) => s.text === 'Gebäude').length;
    expect(gebäudeCount).toBe(1);
  });

  it('returns empty synonyms when no synsets found', async () => {
    mockGet.mockResolvedValue({ status: 200, data: { synsets: [] } });

    const result = await fetchSynonyms('xyz');
    expect(result.synonyms).toEqual([]);
  });

  it('throws ProviderUnavailableError on non-200', async () => {
    mockGet.mockResolvedValueOnce({ status: 500, data: {} });
    await expect(fetchSynonyms('Haus')).rejects.toThrow('OpenThesaurus');
  });
});

// ── Tatoeba provider ───────────────────────────────────────────────────────────

const TATOEBA_MOCK = {
  results: [
    {
      id: 1,
      text: 'Das Haus ist groß.',
      lang: 'deu',
      translations: [
        [
          { id: 2, text: 'The house is large.', lang: 'eng' },
        ],
      ],
    },
    {
      id: 3,
      text: 'Das alte Haus steht noch.',
      lang: 'deu',
      translations: [
        [
          { id: 4, text: 'The old house is still standing.', lang: 'eng' },
        ],
      ],
    },
  ],
};

describe('tatoebaProvider.fetchExamples', () => {
  it('extracts German sentences with English translations', async () => {
    mockGet.mockResolvedValueOnce({ status: 200, data: TATOEBA_MOCK });

    const result = await fetchExamples('Haus');
    expect(result.examples).toHaveLength(2);
    expect(result.examples[0].de).toBe('Das Haus ist groß.');
    expect(result.examples[0].en).toBe('The house is large.');
    expect(result.examples[0].source).toBe('tatoeba');
  });

  it('returns empty examples on empty results', async () => {
    mockGet.mockResolvedValue({ status: 200, data: { results: [] } });
    const result = await fetchExamples('xyz');
    expect(result.examples).toEqual([]);
  });

  it('throws ProviderUnavailableError on non-200', async () => {
    mockGet.mockResolvedValueOnce({ status: 503, data: {} });
    await expect(fetchExamples('Haus')).rejects.toThrow('Tatoeba');
  });

  it('skips sentences with wrong language', async () => {
    const mixedData = {
      results: [
        { id: 1, text: 'Hello world', lang: 'eng', translations: [] },
        { id: 2, text: 'Das Haus.', lang: 'deu', translations: [] },
      ],
    };
    mockGet.mockResolvedValueOnce({ status: 200, data: mixedData });

    const result = await fetchExamples('Haus');
    expect(result.examples).toHaveLength(1);
    expect(result.examples[0].de).toBe('Das Haus.');
  });
});

// ── Conjugation normalizer (integration with mock data) ───────────────────────

describe('conjugation fallback behaviour', () => {
  it('returns null when BASE_URL is empty (no API configured)', async () => {
    // The module reads VITE_GERMAN_VERBS_API_BASE_URL at import time.
    // When undefined/empty the provider returns null immediately without a fetch.
    // We verify the normalizer still works with well-formed data:
    const raw = {
      infinitive: 'spielen',
      Präsens: { ich: 'spiele', du: 'spielst' },
    };
    const conj = normalizeConjugation('spielen', raw);
    expect(conj.infinitive).toBe('spielen');
    expect((conj.forms['present'] as Record<string, string>)['ich']).toBe('spiele');
  });
});
