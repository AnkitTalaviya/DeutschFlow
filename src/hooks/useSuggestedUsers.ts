import { useEffect, useRef, useState } from 'react';

import { getSuggestedUsers } from '../lib/social/userSearchService';
import type { SocialUserSummary } from '../lib/social/socialTypes';
import type { UserProfile } from '../types';

export function useSuggestedUsers(profile?: UserProfile | null) {
  const [users, setUsers] = useState<SocialUserSummary[]>([]);
  const [loading, setLoading] = useState(Boolean(profile));
  const [error, setError] = useState<string | null>(null);

  // Use stable primitives as deps so the fetch only re-runs when the user
  // or their level actually changes — not on every profile object recreation.
  const profileId    = profile?.id    ?? null;
  const profileLevel = profile?.level ?? null;
  const profileRef   = useRef(profile);
  profileRef.current = profile; // always points to latest without being a dep

  useEffect(() => {
    if (!profileId) {
      setUsers([]);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    getSuggestedUsers(profileRef.current!)
      .then((result) => {
        if (!cancelled) setUsers(result);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error('Suggested users failed:', err);
        setError('No suggestions yet.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profileId, profileLevel]);

  return { users, loading, error };
}
