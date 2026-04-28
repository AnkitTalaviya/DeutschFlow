import { Capacitor, CapacitorHttp } from '@capacitor/core';
import type { AIDictionaryEntry } from './ai/types';
import { buildGermanDictionaryQueryCandidates, normalizeLookupQuery } from './dictionaryQueries';

const PONS_API_BASE = 'https://api.pons.com/v1/dictionary';
const DEV_PONS_PROXY_PATH = '/api/pons';
const PONS_PROXY_URL = import.meta.env.VITE_PONS_PROXY_URL as string | undefined;

interface PonsTranslation {
  source: string;
  target: string;
}

interface PonsArab {
  header?: string;
  translations: PonsTranslation[];
}

interface PonsRom {
  headword: string;
  headword_full?: string;
  wordclass?: string;
  arabs: PonsArab[];
}

interface PonsHit {
  type: string;
  opendict?: boolean;
  roms?: PonsRom[];
  source?: string;
  target?: string;
}

interface PonsResult {
  lang: string;
  hits: PonsHit[];
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function mapWordclass(wordclass?: string): string {
  if (!wordclass) return 'word';
  const map: Record<string, string> = {
    noun: 'noun',
    verb: 'verb',
    adjective: 'adjective',
    adverb: 'adverb',
    preposition: 'preposition',
    conjunction: 'conjunction',
    pronoun: 'pronoun',
    interjection: 'interjection',
    article: 'article',
    numeral: 'numeral',
  };
  return map[wordclass.toLowerCase()] ?? wordclass.toLowerCase();
}

// Extract IPA from headword_full — it sits inside <span class="phonetics">...</span>
function extractPhonetics(headwordFull: string): string {
  const match = headwordFull.match(/<span class="phonetics">([\s\S]*?)<\/span>/);
  if (!match) return '';
  return stripHtml(match[1]).trim();
}

// Each arab's first "headword"-tagged translation is the main word meaning.
// Subsequent entries are collocations and examples.
function getHeadwordTranslation(arab: PonsArab): string | null {
  for (const t of arab.translations ?? []) {
    if (t.source.includes('class="headword"')) {
      const clean = stripHtml(t.target).trim();
      return clean || null;
    }
  }
  return null;
}

// Collect distinct main meanings (one per meaning group), skipping the Phrases section.
function collectMainMeanings(rom: PonsRom, maxCount = 5): string[] {
  const seen = new Set<string>();
  const out: string[] = [];

  for (const arab of rom.arabs ?? []) {
    if (arab.header && stripHtml(arab.header).startsWith('Phrases')) continue;

    const meaning = getHeadwordTranslation(arab);
    if (!meaning) continue;

    const key = meaning.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(meaning);
    }

    if (out.length >= maxCount) break;
  }

  return out;
}

// Pick the first clean example sentence from any meaning group.
function extractExample(rom: PonsRom): string {
  for (const arab of rom.arabs ?? []) {
    for (const t of arab.translations ?? []) {
      if (!t.source.includes('class="example"')) continue;

      const german = stripHtml(t.source).trim();
      const english = stripHtml(t.target).trim();

      // Keep it short enough to display nicely
      if (german && english && german.length < 120 && english.length < 120) {
        return `${german} — ${english}`;
      }
    }
  }
  return '';
}

function collectTranslationHitMeanings(hits: PonsHit[], maxCount = 5) {
  const seen = new Set<string>();
  const translations: string[] = [];

  for (const hit of hits) {
    if (hit.type !== 'translation' || !hit.target) {
      continue;
    }

    const cleanTarget = stripHtml(hit.target).trim();
    if (!cleanTarget) {
      continue;
    }

    const normalizedKey = cleanTarget.toLocaleLowerCase();
    if (seen.has(normalizedKey)) {
      continue;
    }

    seen.add(normalizedKey);
    translations.push(cleanTarget);

    if (translations.length >= maxCount) {
      break;
    }
  }

  return translations;
}

function extractTranslationHitWord(
  hits: PonsHit[],
  allowedSources: Set<string>,
): string | null {
  for (const hit of hits) {
    if (hit.type !== 'translation' || !hit.source) {
      continue;
    }

    const cleanSource = stripHtml(hit.source).trim();
    if (!cleanSource) {
      continue;
    }

    const sourceCandidates = buildGermanDictionaryQueryCandidates(cleanSource);
    const isAllowed = sourceCandidates.some((candidate) =>
      allowedSources.has(normalizeLookupQuery(candidate).toLocaleLowerCase()),
    );

    if (isAllowed) {
      return cleanSource;
    }
  }

  return null;
}

export interface PonsDictionaryEntry extends AIDictionaryEntry {
  allTranslations: string[];
}

export function isPonsSearchConfigured(apiKey?: string) {
  if (Capacitor.isNativePlatform()) {
    return Boolean(apiKey);
  }

  return import.meta.env.DEV || Boolean(PONS_PROXY_URL);
}

async function performPonsRequest(
  query: string,
  apiKey: string | undefined,
  lang: string,
): Promise<{ status: number; data: unknown } | null> {
  const params = new URLSearchParams({
    l: lang,
    q: query,
    in: 'de',
    fm: '1',
    ref: 'true',
  });

  if (Capacitor.isNativePlatform()) {
    if (!apiKey) {
      return null;
    }

    const response = await CapacitorHttp.get({
      url: `${PONS_API_BASE}?${params.toString()}`,
      headers: { 'X-Secret': apiKey },
    });

    return {
      status: response.status,
      data: response.data,
    };
  }

  const proxyBaseUrl = import.meta.env.DEV ? DEV_PONS_PROXY_PATH : PONS_PROXY_URL;
  if (!proxyBaseUrl) {
    return null;
  }

  const response = await fetch(`${proxyBaseUrl}?${params.toString()}`, {
    headers: {
      Accept: 'application/json',
    },
  });

  if (response.status === 204 || response.status === 404) {
    return {
      status: response.status,
      data: null,
    };
  }

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  return {
    status: response.status,
    data,
  };
}

async function searchPonsSingleQuery(
  query: string,
  apiKey: string | undefined,
  lang: string,
): Promise<PonsDictionaryEntry | null> {
  const allowedTranslationSources = new Set(
    buildGermanDictionaryQueryCandidates(query).map((candidate) => normalizeLookupQuery(candidate).toLocaleLowerCase()),
  );
  let status: number;
  let data: PonsResult[];
  try {
    const response = await performPonsRequest(query, apiKey, lang);
    if (!response) {
      return null;
    }

    status = response.status;
    data = response.data as PonsResult[];
  } catch (networkError) {
    console.error('PONS network error:', networkError);
    return null;
  }

  if (status === 204 || status === 404) return null;

  if (status < 200 || status >= 300) {
    console.error(`PONS API responded with ${status}`);
    return null;
  }

  if (!Array.isArray(data)) {
    console.error('PONS response was not an array:', typeof data, JSON.stringify(data).slice(0, 200));
    return null;
  }

  if (data.length === 0) return null;

  for (const result of data) {
    const translationMeanings = collectTranslationHitMeanings(result.hits ?? []);

    for (const hit of result.hits ?? []) {
      // Prefer official entries over opendict crowdsourced ones
      if (hit.type !== 'entry' || !hit.roms?.length) continue;

      const rom = hit.roms[0];
      const allTranslations = collectMainMeanings(rom);

      if (allTranslations.length === 0) continue;

      const phonetics = rom.headword_full ? extractPhonetics(rom.headword_full) : '';
      const example = extractExample(rom);

      return {
        word: rom.headword,
        translation: allTranslations[0],
        allTranslations,
        pronunciation: phonetics,
        example,
        examples: example ? [{ german: example, english: '' }] : [],
        synonyms: [],
        antonyms: [],
        grammar: mapWordclass(rom.wordclass),
      };
    }

    if (translationMeanings.length > 0) {
      const translationWord = extractTranslationHitWord(result.hits ?? [], allowedTranslationSources);

      if (!translationWord) {
        continue;
      }

      return {
        word: translationWord,
        translation: translationMeanings[0],
        allTranslations: translationMeanings,
        pronunciation: '',
        example: '',
        examples: [],
        synonyms: [],
        antonyms: [],
        grammar: 'word',
      };
    }
  }

  return null;
}

export async function searchPons(
  word: string,
  apiKey?: string,
  lang = 'deen',
): Promise<PonsDictionaryEntry | null> {
  const queryCandidates = buildGermanDictionaryQueryCandidates(word);

  for (const queryCandidate of queryCandidates) {
    const result = await searchPonsSingleQuery(queryCandidate, apiKey, lang);

    if (result) {
      return result;
    }
  }

  return null;
}
