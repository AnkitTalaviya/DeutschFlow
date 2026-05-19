import { gamesApi, type GameChallenge } from '../api/index.js';
import { submitGameScoreOnBackend, type SubmitGameScoreResult } from '../billing/billingService';
import type { GameChallengeDoc, SocialUserSummary } from '../social/socialTypes';
import type { GameDifficulty, GameType } from './gameTypes';

function mapApiChallenge(c: GameChallenge): GameChallengeDoc {
  return {
    id:                  String(c.id),
    challengerId:        c.challengerId,
    challengerName:      c.challengerName ?? 'Someone',
    challengerPhotoURL:  c.challengerPhotoURL ?? '',
    challengeeId:        c.challengeeId,
    gameType:            c.gameType,
    difficulty:          (c.difficulty as GameDifficulty) ?? 'medium',
    seed:                c.seed,
    challengerScore:     c.challengerScore,
    challengeeScore:     c.challengeeScore ?? undefined,
    status:              (c.status as 'pending' | 'completed') ?? 'pending',
    createdAt:           typeof c.createdAt === 'string' ? c.createdAt : new Date(c.createdAt).toISOString(),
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
  await gamesApi.sendChallenge({
    challengeeId,
    gameType,
    difficulty,
    seed,
    challengerScore,
  });
}

export async function fetchPendingChallenges(_uid: string): Promise<GameChallengeDoc[]> {
  const rows = await gamesApi.pendingChallenges();
  return rows.map(mapApiChallenge);
}

export async function completeChallenge({
  challengeId,
  challengeeScore,
  challenge,
  challengee: _challengee,
}: {
  challengeId: string;
  challengeeScore: number;
  challenge: GameChallengeDoc;
  challengee: Pick<SocialUserSummary, 'uid' | 'displayName' | 'photoURL'>;
}): Promise<SubmitGameScoreResult> {
  return submitGameScoreOnBackend({
    gameType:    challenge.gameType as 'word-duel' | 'spelling-bee' | 'word-scramble',
    difficulty:  challenge.difficulty as 'easy' | 'medium' | 'hard',
    seed:        challenge.seed,
    score:       challengeeScore,
    challengeId: Number(challengeId),
  });
}

export async function sendGameReaction({
  from: _from,
  toUid: _toUid,
  type: _type,
}: {
  from: Pick<SocialUserSummary, 'uid' | 'displayName' | 'photoURL'>;
  toUid: string;
  type: 'boo' | 'congrats' | 'highfive';
}): Promise<void> {
  // Game reactions are not yet implemented in the Node.js backend
}
