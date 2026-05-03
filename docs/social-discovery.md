# Social Discovery System

## Appwrite Data Model

`users`

- `email`, `displayName`, `photoURL`
- `username`, `usernameLower`, `searchableName`, `usernameLocked`, `onboardingCompleted`
- `inviteCode`, `inviteLink`
- `level`, `xp`, `streak`, `followersCount`, `followingCount`
- `createdAt`, `lastActive`, `updatedAt`
- `following[]`, `followers[]`, `todayWords` JSON string

`username_claims`

- Document ID is the claimed lowercase username.
- Fields: `userId`, `username`, `createdAt`
- Used to prevent duplicate usernames.

`user_following`

- `userId`, `targetId`, `displayName`, `photoURL`, `level`, `followedAt`

`user_followers`

- `userId`, `followerId`, `displayName`, `photoURL`, `level`, `followedAt`

`notifications`

- `userId`, `type`, `actorUid`, `actorDisplayName`, `actorPhotoURL`, `message`, `read`, `createdAt`

## Index Strategy

- `users.usernameLower`: key index for prefix username search.
- `users.searchableName`: fulltext index for display-name search.
- `users.email`: key index for exact email search.
- `users.level + lastActive`: same-level suggestion batches.
- `users.lastActive`, `users.xp`: recent and league-style fallbacks.
- `user_following.userId + targetId`: follow state and duplicate protection.
- `user_followers.userId + followerId`: follower list and reverse state.
- `username_claims.userId`: claim lookup/backfill.

## Manual Test Checklist

- New Google user is asked to choose a username from an editable suggestion.
- Username is unique across two test accounts.
- Username can be set by the user and changed from Profile.
- Username rejects spaces, uppercase-only variants, and symbols outside `_`.
- Search by `@username` works.
- Search by display name works.
- Exact email search works for signed-in users.
- Invite link opens the profile.
- Invite code resolves in search and QR scanner.
- QR code scan opens the profile.
- Follow/unfollow works.
- Follow Back and Friends states appear correctly.
- Followers/following lists persist after refresh.
- Suggested users exclude current user and already-followed users.
- Notification bell shows follow notifications.

## Known Limitations

- Follow notification writes are client-created with authenticated-user document permissions. For stricter private notifications, move notification creation into an Appwrite Function.
- Display-name search uses Appwrite fulltext matching on `searchableName`; typo-tolerance is not implemented.
- Username uniqueness relies on the `username_claims` collection being present in Appwrite.
