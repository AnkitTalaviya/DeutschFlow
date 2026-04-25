import { CapacitorHttp } from '@capacitor/core';
import type { KaikkiProviderResult, Antonym, RelatedWord } from '../types';
import { ProviderUnavailableError } from '../types';
import { buildGermanLookupVariants } from '../normalizers/wordNormalizer';

const WIKTIONARY_REST = 'https://en.wiktionary.org/api/rest_v1/page/definition';
const WIKTIONARY_MW = 'https://en.wiktionary.org/w/api.php';
const TIMEOUT = 10_000;

interface WikDef {
  definition: string;
  examples?: string[];
  parsedExamples?: Array<{ example: string }>;
}

interface WikEntry {
  partOfSpeech: string;
  language: string;
  definitions: WikDef[];
}

type WikRestResponse = Record<string, WikEntry[]>;

function stripWikiMarkup(text: string): string {
  return text
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<a\b[^>]*>([^<]*)<\/a>/gi, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\{\{[^}]*\}\}/g, '')
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/'{2,3}/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function extractWikiTerms(block: string, exclude: string): string[] {
  const results: string[] = [];
  const seen = new Set<string>();

  const templatePattern = /\{\{l\|de\|([^|}]+)(?:\|[^}]*)?\}\}/g;
  let match: RegExpExecArray | null;
  while ((match = templatePattern.exec(block)) !== null) {
    const term = match[1].trim();
    if (term && term.toLowerCase() !== exclude.toLowerCase() && !seen.has(term.toLowerCase())) {
      seen.add(term.toLowerCase());
      results.push(term);
    }
  }

  const wikiPattern = /\[\[([^\]|:]+)(?:\|[^\]]*)?\]\]/g;
  while ((match = wikiPattern.exec(block)) !== null) {
    const term = match[1].trim();
    if (term && term.toLowerCase() !== exclude.toLowerCase() && !seen.has(term.toLowerCase())) {
      seen.add(term.toLowerCase());
      results.push(term);
    }
  }

  return results;
}

function parseGermanWikitext(
  wikitext: string,
  word: string,
): {
  antonyms: Antonym[];
  relatedWords: RelatedWord[];
} {
  const antonyms: Antonym[] = [];
  const relatedWords: RelatedWord[] = [];

  const germanMatch = wikitext.match(/==\s*German\s*==\s*([\s\S]*?)(?:\n==[^=]|\s*$)/);
  const section = germanMatch?.[1] ?? wikitext;

  const extractSection = (heading: RegExp) => section.match(heading)?.[1] ?? '';

  const antonymBlock = extractSection(/={3,4}\s*Antonyms\s*={3,4}\s*([\s\S]*?)(?:={3,4}|$)/);
  extractWikiTerms(antonymBlock, word).forEach((term) =>
    antonyms.push({ text: term, source: 'wiktionary' }),
  );

  const relatedBlock = extractSection(/={3,4}\s*Related terms\s*={3,4}\s*([\s\S]*?)(?:={3,4}|$)/);
  extractWikiTerms(relatedBlock, word).forEach((term) =>
    relatedWords.push({ text: term, relation: 'related', source: 'wiktionary' }),
  );

  const derivedBlock = extractSection(/={3,4}\s*Derived terms\s*={3,4}\s*([\s\S]*?)(?:={3,4}|$)/);
  extractWikiTerms(derivedBlock, word).forEach((term) =>
    relatedWords.push({ text: term, relation: 'derived', source: 'wiktionary' }),
  );

  return { antonyms, relatedWords };
}

async function fetchRestDetails(lookup: string, result: KaikkiProviderResult) {
  const response = await CapacitorHttp.get({
    url: `${WIKTIONARY_REST}/${encodeURIComponent(lookup)}`,
    readTimeout: TIMEOUT,
    connectTimeout: TIMEOUT,
  });

  if (response.status !== 200) {
    return false;
  }

  const data = response.data as WikRestResponse;
  const germanEntries: WikEntry[] = data.de ?? [];
  if (germanEntries.length === 0) {
    return false;
  }

  for (const entry of germanEntries) {
    if (!result.partOfSpeech.includes(entry.partOfSpeech)) {
      result.partOfSpeech.push(entry.partOfSpeech);
    }

    for (const def of entry.definitions) {
      const text = stripWikiMarkup(def.definition);
      if (!text) {
        continue;
      }

      result.definitions.push({ text, partOfSpeech: entry.partOfSpeech, source: 'wiktionary' });
      result.translations.push({ text, targetLang: 'en', source: 'wiktionary' });

      const exampleList = def.parsedExamples ?? (def.examples ?? []).map((example) => ({ example }));
      for (const example of exampleList) {
        const rawText = typeof example === 'string' ? example : example.example;
        if (rawText?.trim()) {
          result.examples.push({ de: stripWikiMarkup(rawText), source: 'wiktionary' });
        }
      }
    }
  }

  return result.definitions.length > 0 || result.partOfSpeech.length > 0;
}

async function fetchWikitextDetails(lookup: string, result: KaikkiProviderResult) {
  const url =
    `${WIKTIONARY_MW}?action=query&prop=revisions&rvprop=content` +
    `&rvslots=main&titles=${encodeURIComponent(lookup)}&format=json&origin=*`;

  const response = await CapacitorHttp.get({
    url,
    readTimeout: TIMEOUT,
    connectTimeout: TIMEOUT,
  });

  if (response.status !== 200) {
    return false;
  }

  const data = response.data as {
    query?: { pages?: Record<string, { revisions?: Array<Record<string, unknown>> }> };
  };
  const pages = data.query?.pages ?? {};
  const page = Object.values(pages)[0];
  const wikitext =
    (
      page?.revisions?.[0] as
        | { slots?: { main?: { '*': string } }; '*'?: string }
        | undefined
    )?.slots?.main?.['*'] ??
    (page?.revisions?.[0] as { '*'?: string } | undefined)?.['*'] ??
    '';

  if (!wikitext) {
    return false;
  }

  const { antonyms, relatedWords } = parseGermanWikitext(wikitext, lookup);
  result.antonyms.push(...antonyms);
  result.relatedWords.push(...relatedWords);

  return antonyms.length > 0 || relatedWords.length > 0;
}

export async function fetchWordDetails(word: string): Promise<KaikkiProviderResult> {
  const result: KaikkiProviderResult = {
    definitions: [],
    partOfSpeech: [],
    translations: [],
    antonyms: [],
    relatedWords: [],
    examples: [],
  };

  const lookupVariants = buildGermanLookupVariants(word);

  for (const lookup of lookupVariants) {
    try {
      const found = await fetchRestDetails(lookup, result);
      if (found) {
        break;
      }
    } catch {
      // Keep trying other variants.
    }
  }

  for (const lookup of lookupVariants) {
    try {
      const found = await fetchWikitextDetails(lookup, result);
      if (found) {
        break;
      }
    } catch {
      // Keep trying other variants.
    }
  }

  return result;
}

export { ProviderUnavailableError };
