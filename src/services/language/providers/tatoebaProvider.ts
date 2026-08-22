import { httpGet, serviceBase, type HttpResponse } from '../http';
import type { ExampleProviderResult, ExampleSentence } from '../types';
import { ProviderUnavailableError, ProviderTimeoutError } from '../types';
import { buildGermanLookupVariants } from '../normalizers/wordNormalizer';

// Tatoeba sends no CORS headers, so the browser cannot call it directly.
// serviceBase() returns the same-origin path that is proxied to tatoeba.org
// by the Vite dev server in development and by Express in production.
const BASE_URL = serviceBase('tatoeba');

const TIMEOUT = 8000;
const MAX_RESULTS = 5;

interface TatoebaSentenceRaw {
  id: number;
  text: string;
  lang: string;
  translations?: TatoebaSentenceRaw[][];
}

interface TatoebaSearchResponse {
  results?: TatoebaSentenceRaw[];
}

export async function fetchExamples(word: string): Promise<ExampleProviderResult> {
  const examples: ExampleSentence[] = [];

  for (const lookup of buildGermanLookupVariants(word)) {
    const url =
      `${BASE_URL}/en/api_v0/search` +
      `?query=${encodeURIComponent(lookup)}` +
      `&from=deu&to=eng` +
      `&orphans=no&unapproved=no` +
      `&limit=${MAX_RESULTS}`;

    let response: HttpResponse;
    try {
      response = await httpGet(url, { timeout: TIMEOUT });
    } catch (err) {
      if ((err as Error).name === 'AbortError') throw new ProviderTimeoutError('Tatoeba');
      throw new ProviderUnavailableError('Tatoeba', (err as Error).message);
    }

    if (response.status !== 200) {
      throw new ProviderUnavailableError('Tatoeba', `HTTP ${response.status}`);
    }

    const data = response.data as TatoebaSearchResponse;
    if (!data?.results?.length) {
      continue;
    }

    for (const sentence of data.results) {
      if (sentence.lang !== 'deu') continue;
      const de = sentence.text.trim();
      if (!de) continue;

      let en: string | undefined;
      for (const group of sentence.translations ?? []) {
        const eng = group.find((t) => t.lang === 'eng');
        if (eng?.text) {
          en = eng.text.trim();
          break;
        }
      }

      examples.push({ de, en, source: 'tatoeba' });
    }

    if (examples.length > 0) {
      break;
    }
  }

  return { examples };
}
