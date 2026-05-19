import { staleWhileRevalidate } from './contentCache';
import { learningContentApi } from '../api/index';

export interface AchievementDefinition {
  id: string;
  name: string;
  description: string;
  milestone: string;
  icon?: string;
  xpReward?: number;
}

export async function getAchievements(): Promise<AchievementDefinition[]> {
  return staleWhileRevalidate('achievements:all', async () => {
    return learningContentApi.achievements();
  });
}
