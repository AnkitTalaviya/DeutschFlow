import { COLLECTIONS } from '../appwrite/ids';
import { listPublished } from './appwriteContent';
import { staleWhileRevalidate } from './contentCache';

export interface AchievementDefinition {
  id: string;
  name: string;
  description: string;
  milestone: string;
  icon?: string;
  xpReward?: number;
}

function normalizeAchievement(raw: Record<string, unknown>): AchievementDefinition {
  return {
    id: typeof raw.achievementId === 'string' ? raw.achievementId : typeof raw.$id === 'string' ? raw.$id : '',
    name: typeof raw.title === 'string' ? raw.title : '',
    description: typeof raw.description === 'string' ? raw.description : '',
    milestone: typeof raw.condition === 'string' ? raw.condition : '',
    icon: typeof raw.icon === 'string' ? raw.icon : undefined,
    xpReward: typeof raw.xpReward === 'number' ? raw.xpReward : undefined,
  };
}

export async function getAchievements() {
  return staleWhileRevalidate('achievements:all', async () => {
    const docs = await listPublished(COLLECTIONS.achievements);
    return docs.map(normalizeAchievement);
  });
}
