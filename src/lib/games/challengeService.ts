import { COLLECTIONS, DATABASE_ID, databases, ID, Permission, Query, Role } from '../appwrite';
import type { GameChallengeDoc, SocialUserSummary } from '../social/socialTypes';
import type { GameDifficulty, GameType } from './gameTypes';

function mapDoc(doc: Record<string, unknown>): GameChallengeDoc {
  return {
    id: doc.$id as string,
    challengerId: doc.challengerId as string,
    challengerName: doc.challengerName as string,
    challengerPhotoURL: doc.challengerPhotoURL as string,
    challengeeId: doc.challengeeId as string,
    gameType: doc.gameType as string,
    difficulty: (doc.difficulty as GameDifficulty) ?? 'medium',
    seed: Number(doc.seed),
    challengerScore: Number(doc.challengerScore),
    challengeeScore: doc.challengeeScore != null ? Number(doc.challengeeScore) : undefined,
    status: (doc.status as 'pending' | 'completed') ?? 'pending',
    createdAt: String(doc.createdAt),
  };
}

export async function sendGameChallenge({
  challenger,
  challengeeId,
  gameType,
  difficulty,
  seed,
  challengerScore,
}: {
  challenger: Pick<SocialUserSummary, 'uid' | 'displayName' | 'photoURL'>;
  challengeeId: string;
  gameType: GameType;
  difficulty: GameDifficulty;
  seed: number;
  challengerScore: number;
}): Promise<void> {
  const GAME_LABELS: Record<GameType, string> = {
    'word-duel': 'Word Duel',
    'spelling-bee': 'Spelling Bee',
    'word-scramble': 'Word Scramble',
  };

  const challengeId = ID.unique();

  await databases.createDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.gameChallenges,
    documentId: challengeId,
    data: {
      challengerId: challenger.uid,
      challengerName: challenger.displayName.slice(0, 127),
      challengerPhotoURL: challenger.photoURL.slice(0, 511),
      challengeeId,
      gameType,
      difficulty,
      seed,
      challengerScore,
      status: 'pending',
      createdAt: new Date().toISOString(),
    },
  });

  // Send challenge notification to challengee
  await databases.createDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.notifications,
    documentId: ID.unique(),
    data: {
      userId: challengeeId,
      type: 'game_challenge',
      actorUid: challenger.uid,
      actorDisplayName: challenger.displayName,
      actorPhotoURL: challenger.photoURL,
      message: `${challenger.displayName} challenged you to ${GAME_LABELS[gameType]}! Their score: ${challengerScore} 🎮`,
      meta: JSON.stringify({ challengeId, gameType, seed, difficulty, challengerScore }),
      read: false,
      createdAt: new Date().toISOString(),
    },
    permissions: [Permission.read(Role.users()), Permission.update(Role.users())],
  }).catch(() => { /* notification is best-effort */ });
}

export async function sendGameReaction({
  from,
  toUid,
  type,
}: {
  from: Pick<SocialUserSummary, 'uid' | 'displayName' | 'photoURL'>;
  toUid: string;
  type: 'boo' | 'congrats' | 'highfive';
}): Promise<void> {
  const messages: Record<string, string> = {
    boo: `${from.displayName} says: Better luck next time! 😛👎`,
    congrats: `${from.displayName} says: Well played! Congrats on the win 🎉🏆`,
    highfive: `${from.displayName} says: Great match! That draw was intense 🤝`,
  };

  await databases.createDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.notifications,
    documentId: ID.unique(),
    data: {
      userId: toUid,
      type: 'game_reaction',
      actorUid: from.uid,
      actorDisplayName: from.displayName,
      actorPhotoURL: from.photoURL,
      message: messages[type],
      read: false,
      createdAt: new Date().toISOString(),
    },
    permissions: [Permission.read(Role.users()), Permission.update(Role.users())],
  });
}

export async function fetchPendingChallenges(uid: string): Promise<GameChallengeDoc[]> {
  const result = await databases.listDocuments({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.gameChallenges,
    queries: [
      Query.equal('challengeeId', uid),
      Query.equal('status', 'pending'),
      Query.orderDesc('createdAt'),
      Query.limit(10),
    ],
  });
  return result.documents.map((d) => mapDoc(d as unknown as Record<string, unknown>));
}

export async function completeChallenge({
  challengeId,
  challengeeScore,
  challenge,
  challengee,
}: {
  challengeId: string;
  challengeeScore: number;
  challenge: GameChallengeDoc;
  challengee: Pick<SocialUserSummary, 'uid' | 'displayName' | 'photoURL'>;
}): Promise<void> {
  console.log('[completeChallenge] start', {
    challengeId,
    challengeeScore,
    challengerId: challenge.challengerId,
    challengerScore: challenge.challengerScore,
    challengeeUid: challengee.uid,
  });

  const GAME_LABELS: Record<string, string> = {
    'word-duel': 'Word Duel',
    'spelling-bee': 'Spelling Bee',
    'word-scramble': 'Word Scramble',
  };
  const gameLabel = GAME_LABELS[challenge.gameType] ?? challenge.gameType;
  const won = challengeeScore > challenge.challengerScore;
  const tied = challengeeScore === challenge.challengerScore;

  try {
    await databases.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.gameChallenges,
      documentId: challengeId,
      data: { challengeeScore, status: 'completed' },
    });
    console.log('[completeChallenge] challenge doc updated');
  } catch (err) {
    console.error('[completeChallenge] updateDocument failed:', err);
    throw err;
  }

  const resultMeta = JSON.stringify({
    challengeId,
    gameType: challenge.gameType,
    challengerScore: challenge.challengerScore,
    challengeeScore,
    won,
  });

  // Notify challenger of the result
  const challengerMessage = won
    ? `${challengee.displayName} beat your ${gameLabel} score! (${challengeeScore} vs ${challenge.challengerScore}) 🏆`
    : tied
    ? `${challengee.displayName} tied your ${gameLabel} score! (${challengeeScore}) 🤝`
    : `${challengee.displayName} couldn't beat your ${gameLabel} score! (${challengeeScore} vs ${challenge.challengerScore}) 😏`;

  console.log('[completeChallenge] sending notification to challengerId:', challenge.challengerId);

  try {
    await databases.createDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.notifications,
      documentId: ID.unique(),
      data: {
        userId: challenge.challengerId,
        type: 'game_challenge_result',
        actorUid: challengee.uid,
        actorDisplayName: challengee.displayName,
        actorPhotoURL: challengee.photoURL,
        message: challengerMessage,
        meta: resultMeta,
        read: false,
        createdAt: new Date().toISOString(),
      },
      permissions: [Permission.read(Role.users()), Permission.update(Role.users())],
    });
    console.log('[completeChallenge] notification sent OK');
  } catch (err) {
    console.error('[completeChallenge] notification createDocument failed:', err);
  }
}
