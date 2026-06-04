import { useEffect, useMemo, useState } from 'react';

import { useAuth } from './useAuth';
import { followUser, getFollowRelationshipState, unfollowUser } from '../lib/social/followService';
import type { FollowState } from '../lib/social/socialTypes';

const EMPTY_STATE: FollowState = {
  isSelf: false,
  isFollowing: false,
  followsMe: false,
  isMutual: false,
};

export function useFollowState(targetUid?: string) {
  const { user } = useAuth();
  const [followingDocExists, setFollowingDocExists] = useState(false);
  const [followerDocExists, setFollowerDocExists] = useState(false);
  const [relationshipLoading, setRelationshipLoading] = useState(Boolean(targetUid));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentUid = user?.uid ?? null;

  useEffect(() => {
    if (!currentUid || !targetUid || currentUid === targetUid) {
      setFollowingDocExists(false);
      setFollowerDocExists(false);
      setRelationshipLoading(false);
      return;
    }

    let cancelled = false;
    setRelationshipLoading(true);

    getFollowRelationshipState(currentUid, targetUid)
      .then((result) => {
        if (cancelled) return;
        setFollowingDocExists(result.isFollowing);
        setFollowerDocExists(result.followsMe);
      })
      .catch((err) => {
        console.error('Follow relationship check failed:', err);
      })
      .finally(() => {
        if (!cancelled) setRelationshipLoading(false);
      });

    return () => { cancelled = true; };
  }, [currentUid, targetUid]); // strings only — stable across profile polls

  const state = useMemo<FollowState>(() => {
    if (!currentUid || !targetUid) return EMPTY_STATE;

    const isSelf       = currentUid === targetUid;
    const isFollowing  = !isSelf && followingDocExists;
    const followsMe    = !isSelf && followerDocExists;

    return { isSelf, isFollowing, followsMe, isMutual: isFollowing && followsMe };
  }, [currentUid, followerDocExists, followingDocExists, targetUid]);

  const follow = async () => {
    if (!currentUid || !targetUid || state.isSelf) return;
    setPending(true);
    setError(null);
    try {
      await followUser(currentUid, targetUid);
      setFollowingDocExists(true);
    } catch (err) {
      console.error('Follow failed:', err);
      setError('Could not follow this learner right now.');
    } finally {
      setPending(false);
    }
  };

  const unfollow = async () => {
    if (!currentUid || !targetUid || state.isSelf) return;
    setPending(true);
    setError(null);
    try {
      await unfollowUser(currentUid, targetUid);
      setFollowingDocExists(false);
    } catch (err) {
      console.error('Unfollow failed:', err);
      setError('Could not update this follow right now.');
    } finally {
      setPending(false);
    }
  };

  return {
    ...state,
    loading: relationshipLoading,
    pending,
    error,
    follow,
    unfollow,
  };
}
