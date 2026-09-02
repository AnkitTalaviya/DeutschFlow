/**
 * Objective scoring. Deterministic, offline, and with no model anywhere in the path —
 * that is the whole point of the objective tier. If a question needs judgement to mark,
 * it belongs in the subjective suite with a written rubric and an independent judge,
 * not here with a fuzzy matcher.
 *
 * Normalisation is deliberately shallow. Case, surrounding quotes, trailing punctuation
 * and whitespace are noise from a chat model and get stripped. Umlauts and ß are NOT
 * folded: "schon" and "schön" are different words, and a scorer that hides that failure
 * is worse than no scorer.
 */

import type { BenchItem, ItemScore } from './types.ts';

export function normalize(value: string): string {
  return value
    .trim()
    .replace(/^["'«»„“”]+|["'«»„“”]+$/g, '')
    .replace(/[.!?,;:]+$/, '')
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .trim();
}

/** Expected plus every acceptable alternative, in dataset order. */
export function acceptedAnswers(item: BenchItem): string[] {
  return [item.expected, ...(item.acceptableAlternatives ?? [])];
}

function stripCodeFences(text: string): string {
  const trimmed = text.trim();
  if (!trimmed.startsWith('```')) return trimmed;
  return trimmed.replace(/^```(?:json)?\s*\n?/i, '').replace(/\n?```\s*$/, '').trim();
}

function containsWord(haystack: string, needle: string): boolean {
  if (!needle) return false;
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|\\W)${escaped}(\\W|$)`).test(haystack);
}

/**
 * Scores one response against one item.
 *
 * A response that recorded a provider error scores incorrect and carries the error
 * through, so a run cannot quietly turn an outage into a low accuracy score.
 */
export function scoreResponse(
  item: BenchItem,
  sampleIndex: number,
  text: string,
  error: string | null,
): ItemScore {
  const base = {
    itemId:   item.id,
    category: item.category,
    sampleIndex,
    expected: item.expected,
    error,
  };

  if (error) {
    return { ...base, correct: false, extracted: '' };
  }

  const accepted = acceptedAnswers(item);

  switch (item.scorer) {
    case 'exact': {
      const extracted = text.trim();
      return { ...base, correct: accepted.some((a) => a.trim() === extracted), extracted };
    }

    case 'contains': {
      const extracted = normalize(text);
      return {
        ...base,
        correct: accepted.some((a) => containsWord(extracted, normalize(a))),
        extracted,
      };
    }

    case 'json-field': {
      if (!item.jsonField) {
        return { ...base, correct: false, extracted: '', error: 'item is missing jsonField' };
      }
      try {
        const parsed = JSON.parse(stripCodeFences(text)) as Record<string, unknown>;
        const raw = parsed[item.jsonField];
        const extracted = normalize(typeof raw === 'string' ? raw : JSON.stringify(raw ?? ''));
        return { ...base, correct: accepted.some((a) => normalize(a) === extracted), extracted };
      } catch {
        // Unparseable JSON is a real failure of a structured-output task, not a
        // scoring accident — mark it wrong and keep the text visible for debugging.
        return { ...base, correct: false, extracted: text.trim().slice(0, 120), error: 'invalid JSON' };
      }
    }

    case 'normalized':
    default: {
      const extracted = normalize(text);
      return { ...base, correct: accepted.some((a) => normalize(a) === extracted), extracted };
    }
  }
}

/** Population standard deviation. Zero for a single sample, rather than undefined. */
export function stdDev(values: number[]): number {
  if (values.length < 2) return 0;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length;
  return Math.sqrt(variance);
}

export function mean(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}
