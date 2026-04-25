/**
 * Strip a leading German article so "die Beziehung" becomes "Beziehung".
 * Covers definite and indefinite articles. Case-insensitive.
 */
export function stripGermanArticle(word: string): string {
  return word
    .trim()
    .replace(
      /^(der|die|das|den|dem|des|ein|eine|einen|einem|eines|einer|kein|keine)\s+/i,
      '',
    )
    .trim();
}

function capitalizeGermanWord(word: string): string {
  if (!word) {
    return word;
  }

  return word.charAt(0).toUpperCase() + word.slice(1);
}

/**
 * Build practical lookup variants for free German sources.
 * Example: "das Auto" -> ["Auto", "auto"]
 */
export function buildGermanLookupVariants(word: string): string[] {
  const stripped = stripGermanArticle(word).replace(/\s+/g, ' ').trim();
  if (!stripped) {
    return [];
  }

  const variants: string[] = [];
  const seen = new Set<string>();

  const pushVariant = (value: string) => {
    const normalizedValue = value.replace(/\s+/g, ' ').trim();
    if (!normalizedValue) {
      return;
    }

    if (seen.has(normalizedValue)) {
      return;
    }

    seen.add(normalizedValue);
    variants.push(normalizedValue);
  };

  pushVariant(capitalizeGermanWord(stripped));
  pushVariant(stripped);
  pushVariant(stripped.toLocaleLowerCase());

  return variants;
}

/**
 * Canonical form used for cache keys and API lookups.
 * Strips articles, lowercases, preserves umlauts and ss.
 */
export function normalizeGermanWord(word: string): string {
  return stripGermanArticle(word).toLowerCase().replace(/\s+/g, ' ');
}

/** Heuristic: a word is likely a verb if POS data says so, or it ends in -en/-ern/-eln. */
export function isLikelyVerb(word: string, partOfSpeech?: string[]): boolean {
  if (partOfSpeech?.some((p) => p.toLowerCase().includes('verb'))) return true;
  const lower = word.toLowerCase();
  return lower.endsWith('en') || lower.endsWith('ern') || lower.endsWith('eln');
}

/** Remove duplicate objects using a string key extractor. */
export function deduplicateBy<T>(items: T[], keyFn: (item: T) => string): T[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = keyFn(item).toLowerCase().trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
