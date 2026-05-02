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
  const { user, profile } = useAuth();
  const [followingDocExists, setFollowingDocExists] = useState(false);
  const [followerDocExists, setFollowerDocExists] = useState(false);
  const [relationshipLoading, setRelationshipLoading] = useState(Boolean(targetUid));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !targetUid || user.uid === targetUid) {
      setFollowingDocExists(false);
      setFollowerDocExists(false);
      setRelationshipLoading(false);
      return;
    }

    let cancelled = false;
    setRelationshipLoading(true);

    getFollowRelationshipState(user.uid, targetUid)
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

    return () => {
      cancelled = true;
    };
  }, [targetUid, user]);

  const state = useMemo<FollowState>(() => {
    if (!user || !targetUid) return EMPTY_STATE;

    const isSelf = user.uid === targetUid;
    const isFollowing = !isSelf && (followingDocExists || (profile?.following ?? []).includes(targetUid));
    const followsMe = !isSelf && (followerDocExists || (profile?.followers ?? []).includes(targetUid));

    return { isSelf, isFollowing, followsMe, isMutual: isFollowing && followsMe };
  }, [followerDocExists, followingDocExists, profile?.followers, profile?.following, targetUid, user]);

  const follow = async () => {
    if (!user || !targetUid || state.isSelf) return;
    setPending(true);
    setError(null);
    try {
      await followUser(user.uid, targetUid);
      setFollowingDocExists(true);
    } catch (err) {
      console.error('Follow failed:', err);
      setError('Could not follow this learner right now.');
    } finally {
      setPending(false);
    }
  };

  const unfollow = async () => {
    if (!user || !targetUid || state.isSelf) return;
    setPending(true);
    setError(null);
    try {
      await unfollowUser(user.uid, targetUid);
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
    loading: relationshipLoading || (!profile && Boolean(user)),
    pending,
    error,
    follow,
    unfollow,
  };
}
