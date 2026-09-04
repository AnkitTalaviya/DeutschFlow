import { useEffect, useState } from 'react';

import { grammarApi, type PracticeConcept } from '../lib/api/index.js';

/**
 * What the learner keeps getting wrong, newest evidence weighted heaviest.
 *
 * Degrades silently to an empty list on ANY failure, and that is load-bearing rather
 * than lazy: the `topic_mastery` table ships in a migration that applies on the next
 * release, so until that deploy this endpoint answers with an error for everyone. A
 * dashboard card must not break because an enhancement is not live yet — the caller
 * simply falls back to what it showed before.
 *
 * The same applies to a learner with no history: no signals means nothing to say, which
 * is a legitimate answer, not an error state.
 */
export function usePracticePriorities(limit = 4) {
  const [concepts, setConcepts] = useState<PracticeConcept[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    grammarApi.practiceNext(limit)
      .then((res) => {
        if (!cancelled) setConcepts(Array.isArray(res?.concepts) ? res.concepts : []);
      })
      .catch(() => {
        // Deliberately silent. Nothing here is worth a console error on every load
        // between now and the migration landing.
        if (!cancelled) setConcepts([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [limit]);

  return { concepts, loading };
}
