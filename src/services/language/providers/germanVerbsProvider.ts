import { CapacitorHttp } from '@capacitor/core';
import type { ConjugationProviderResult } from '../types';
import { ProviderUnavailableError, ProviderTimeoutError } from '../types';
import { normalizeConjugation } from '../normalizers/conjugationNormalizer';
import { buildGermanLookupVariants } from '../normalizers/wordNormalizer';

const BASE_URL =
  (import.meta.env.VITE_GERMAN_VERBS_API_BASE_URL as string | undefined) ?? '';

const TIMEOUT = 8000;

export async function fetchConjugation(verb: string): Promise<ConjugationProviderResult | null> {
  if (!BASE_URL) {
    return null;
  }

  const lookup = buildGermanLookupVariants(verb).at(-1) ?? verb.trim().toLocaleLowerCase();
  const url = `${BASE_URL}/conjugate/${encodeURIComponent(lookup)}`;

  let response: Awaited<ReturnType<typeof CapacitorHttp.get>>;
  try {
    response = await CapacitorHttp.get({ url, readTimeout: TIMEOUT, connectTimeout: TIMEOUT });
  } catch (err) {
    if ((err as Error).name === 'AbortError') throw new ProviderTimeoutError('GermanVerbsAPI');
    throw new ProviderUnavailableError('GermanVerbsAPI', (err as Error).message);
  }

  if (response.status === 404) return null;
  if (response.status !== 200) {
    throw new ProviderUnavailableError('GermanVerbsAPI', `HTTP ${response.status}`);
  }

  const raw = response.data as Record<string, unknown>;
  return { conjugation: normalizeConjugation(lookup, raw) };
}
