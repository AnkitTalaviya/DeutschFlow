import type { ExampleSentence } from '../types';

/** Collapse whitespace and capitalise first character. */
export function normalizeSentence(text: string): string {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

/** Drop examples that are empty, too short, or too long to display. */
export function filterExamples(examples: ExampleSentence[]): ExampleSentence[] {
  return examples.filter((ex) => {
    const de = ex.de.trim();
    if (!de || de.length < 5 || de.length > 300) return false;
    // If an English translation is present it must be non-empty
    if (typeof ex.en === 'string' && ex.en.trim().length === 0) return false;
    return true;
  });
}

/** Remove examples whose German sentence has already been seen. */
export function deduplicateExamples(examples: ExampleSentence[]): ExampleSentence[] {
  const seen = new Set<string>();
  return examples.filter((ex) => {
    const k = ex.de.toLowerCase().trim();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
