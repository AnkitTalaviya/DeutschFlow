const LEADING_GERMAN_ARTICLES = new Set([
  'der',
  'die',
  'das',
  'den',
  'dem',
  'des',
  'ein',
  'eine',
  'einen',
  'einem',
  'einer',
  'eines',
]);

export function normalizeLookupQuery(query: string) {
  return query.replace(/\s+/g, ' ').trim();
}

function capitalizeFirstCharacter(query: string) {
  if (!query) {
    return query;
  }

  return query.charAt(0).toUpperCase() + query.slice(1);
}

export function buildGermanDictionaryQueryCandidates(query: string) {
  const normalizedQuery = normalizeLookupQuery(query);
  const candidates: string[] = [];

  const pushCandidate = (value: string) => {
    const normalizedValue = normalizeLookupQuery(value);

    if (!normalizedValue || candidates.includes(normalizedValue)) {
      return;
    }

    candidates.push(normalizedValue);
  };

  pushCandidate(normalizedQuery);
  pushCandidate(capitalizeFirstCharacter(normalizedQuery));
  pushCandidate(normalizedQuery.toLocaleLowerCase());

  const parts = normalizedQuery.split(' ');
  if (parts.length > 1 && LEADING_GERMAN_ARTICLES.has(parts[0].toLocaleLowerCase())) {
    const strippedQuery = parts.slice(1).join(' ');
    pushCandidate(strippedQuery);
    pushCandidate(capitalizeFirstCharacter(strippedQuery));
    pushCandidate(strippedQuery.toLocaleLowerCase());
  }

  return candidates;
}
