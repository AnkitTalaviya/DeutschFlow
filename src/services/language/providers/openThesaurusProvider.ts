import { httpGet, serviceBase, type HttpResponse } from '../http';
import type { SynonymProviderResult, Synonym } from '../types';
import { ProviderUnavailableError, ProviderTimeoutError } from '../types';
import { buildGermanLookupVariants } from '../normalizers/wordNormalizer';

// OpenThesaurus sends no CORS headers — go through the same-origin proxy.
const BASE_URL = serviceBase('openthesaurus');

const TIMEOUT = 8000;

interface OTTerm {
  term: string;
  level?: string;
}

interface OTSynset {
  id: number;
  categories?: string[];
  terms: OTTerm[];
}

interface OTResponse {
  metaData?: { apiVersion?: string; warning?: string };
  synsets: OTSynset[];
}

export async function fetchSynonyms(word: string): Promise<SynonymProviderResult> {
  const seen = new Set<string>();
  const synonyms: Synonym[] = [];

  for (const lookup of buildGermanLookupVariants(word)) {
    const url = `${BASE_URL}/synonyme/search?q=${encodeURIComponent(lookup)}&format=application/json`;

    let response: HttpResponse;
    try {
      response = await httpGet(url, { timeout: TIMEOUT });
    } catch (err) {
      if ((err as Error).name === 'AbortError') throw new ProviderTimeoutError('OpenThesaurus');
      throw new ProviderUnavailableError('OpenThesaurus', (err as Error).message);
    }

    if (response.status !== 200) {
      throw new ProviderUnavailableError('OpenThesaurus', `HTTP ${response.status}`);
    }

    const data = response.data as OTResponse;
    if (!data?.synsets?.length) {
      continue;
    }

    const lookupLower = lookup.toLowerCase();
    for (const synset of data.synsets) {
      for (const term of synset.terms) {
        const text = term.term.trim();
        if (!text || text.toLowerCase() === lookupLower) continue;
        if (seen.has(text.toLowerCase())) continue;
        seen.add(text.toLowerCase());
        synonyms.push({ text, source: 'openthesaurus' });
      }
    }

    if (synonyms.length > 0) {
      break;
    }
  }

  return { synonyms };
}
