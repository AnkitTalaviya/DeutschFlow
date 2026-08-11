import { READING_LIBRARY } from '../../data/plan/readingResources';
import type { CEFRLevel } from '../../types';
import {
  activitiesFor, daysWithoutRepeat as runway, loadDaily, pickForDay as pick,
  resourcesFor, saveDaily,
  type DailyResource, type DailyState,
} from './dailyActivity';

/** Daily reading: the same engine bound to the reading library. */

const KEY = 'sprako:reading:daily';

export const readingResourcesFor = (level: CEFRLevel): DailyResource[] =>
  resourcesFor(READING_LIBRARY, level);

export const activitiesForLevel = (level: CEFRLevel) => activitiesFor(READING_LIBRARY, level);

export const pickForDay = (level: CEFRLevel, iso: string, offset = 0) =>
  pick(READING_LIBRARY, level, iso, offset);

export const daysWithoutRepeat = (level: CEFRLevel) => runway(READING_LIBRARY, level);

export const loadDailyReading = () => loadDaily(KEY);
export const saveDailyReading = (state: DailyState) => saveDaily(KEY, state);
