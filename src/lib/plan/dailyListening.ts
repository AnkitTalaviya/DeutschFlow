import { LISTENING_LIBRARY } from '../../data/plan/listeningResources';
import type { CEFRLevel } from '../../types';
import {
  activitiesFor, daysWithoutRepeat as runway, loadDaily, pickForDay as pick,
  resourcesFor, saveDaily, techniquesFor as techniques,
  type DailyActivity, type DailyResource, type DailyState, type DailyTechnique,
} from './dailyActivity';

/** Daily listening: the shared engine bound to the listening library. */

const KEY = 'sprako:listening:daily';

export type { DailyActivity, DailyState as DailyListeningState };

export const listeningResourcesFor = (level: CEFRLevel): DailyResource[] =>
  resourcesFor(LISTENING_LIBRARY, level);

export const techniquesFor = (resource: DailyResource): DailyTechnique[] =>
  techniques(LISTENING_LIBRARY, resource);

export const activitiesForLevel = (level: CEFRLevel) => activitiesFor(LISTENING_LIBRARY, level);

export const pickForDay = (level: CEFRLevel, iso: string, offset = 0) =>
  pick(LISTENING_LIBRARY, level, iso, offset);

export const daysWithoutRepeat = (level: CEFRLevel) => runway(LISTENING_LIBRARY, level);

export const loadDailyListening = () => loadDaily(KEY);
export const saveDailyListening = (state: DailyState) => saveDaily(KEY, state);

export { streak } from './dailyActivity';
