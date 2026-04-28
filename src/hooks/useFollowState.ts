import { useEffect, useMemo, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';

import { useAuth } from './useAuth';
import { db } from '../lib/firebase';
import { followUser, unfollowUser } from '../lib/social/followService';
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
  const [loading, setLoading] = useState(Boolean(targetUid));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !targetUid || user.uid === targetUid) {
      setLoading(false);
      setFollowingDocExists(false);
      setFollowerDocExists(false);
      return;
    }

    setLoading(true);
    const unsubscribeFollowing = onSnapshot(
      doc(db, `users/${user.uid}/following`, targetUid),
      (snapshot) => {
        setFollowingDocExists(snapshot.exists());
        setLoading(false);
      },
      () => setLoading(false),
    );
    const unsubscribeFollower = onSnapshot(
      doc(db, `users/${user.uid}/followers`, targetUid),
      (snapshot) => setFollowerDocExists(snapshot.exists()),
      () => undefined,
    );

    return () => {
      unsubscribeFollowing();
      unsubscribeFollower();
    };
  }, [targetUid, user]);

  const state = useMemo<FollowState>(() => {
    if (!user || !targetUid) {
      return EMPTY_STATE;
    }

    const isSelf = user.uid === targetUid;
    const isFollowing = !isSelf && (followingDocExists || (profile?.following ?? []).includes(targetUid));
    const followsMe = !isSelf && (followerDocExists || (profile?.followers ?? []).includes(targetUid));

    return {
      isSelf,
      isFollowing,
      followsMe,
      isMutual: isFollowing && followsMe,
    };
  }, [followerDocExists, followingDocExists, profile?.followers, profile?.following, targetUid, user]);

  const follow = async () => {
    if (!user || !targetUid || state.isSelf) {
      return;
    }

    setPending(true);
    setError(null);
    try {
      await followUser(user.uid, targetUid);
    } catch (followError) {
      console.error('Follow failed:', followError);
      setError('Could not follow this learner right now.');
    } finally {
      setPending(false);
    }
  };

  const unfollow = async () => {
    if (!user || !targetUid || state.isSelf) {
      return;
    }

    setPending(true);
    setError(null);
    try {
      await unfollowUser(user.uid, targetUid);
    } catch (unfollowError) {
      console.error('Unfollow failed:', unfollowError);
      setError('Could not update this follow right now.');
    } finally {
      setPending(false);
    }
  };

  return {
    ...state,
    loading,
    pending,
    error,
    follow,
    unfollow,
  };
}
