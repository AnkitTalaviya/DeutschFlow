// Bundled static readings — the offline-safe base for the story/reading activity.
//
// Every Learn Path chapter references a static reading via
// storyPrompt.fallbackStaticReadingId, and the reading text ships in the app
// (A1–C2 *_STATIC_READINGS maps). storyRepository queries the backend first and
// falls back here, so the reading always resolves even with no network / an
// unseeded backend. Same reliability pattern as the bundled grammar topics.

import type { StaticReading } from './storyRepository';
import { A1_STATIC_READINGS } from '../../data/learn/a1LearningPath';
import { A2_STATIC_READINGS } from '../../data/learn/a2LearningPath';
import { B1_STATIC_READINGS } from '../../data/learn/b1LearningPath';
import { B2_STATIC_READINGS } from '../../data/learn/b2LearningPath';
import { C1_STATIC_READINGS } from '../../data/learn/c1/c1LearningPath';
import { C2_STATIC_READINGS } from '../../data/learn/c2/c2LearningPath';
import { ALL_LEARNING_CHAPTERS } from '../../data/learn';

type RawReading = { title: string; content: string; translation: string };

const SOURCES: Array<[string, Record<string, RawReading>]> = [
  ['A1', A1_STATIC_READINGS],
  ['A2', A2_STATIC_READINGS],
  ['B1', B1_STATIC_READINGS],
  ['B2', B2_STATIC_READINGS],
  ['C1', C1_STATIC_READINGS],
  ['C2', C2_STATIC_READINGS],
];

// readingId → owning chapterId, so getReadingForChapter can resolve too.
const chapterIdByReadingId = new Map<string, string>();
for (const chapter of ALL_LEARNING_CHAPTERS) {
  const readingId = chapter.storyPrompt?.fallbackStaticReadingId;
  if (readingId) chapterIdByReadingId.set(readingId, chapter.id);
}

const byId = new Map<string, StaticReading>();
const byChapter = new Map<string, StaticReading>();

for (const [level, source] of SOURCES) {
  for (const [id, raw] of Object.entries(source)) {
    const reading: StaticReading = {
      id,
      level,
      chapterId: chapterIdByReadingId.get(id),
      title: raw.title,
      content: raw.content,
      translation: raw.translation,
    };
    byId.set(id, reading);
    if (reading.chapterId) byChapter.set(reading.chapterId, reading);
  }
}

export function getBundledReading(id: string): StaticReading | null {
  return byId.get(id) ?? null;
}

export function getBundledReadingForChapter(chapterId: string): StaticReading | null {
  return byChapter.get(chapterId) ?? null;
}

export function getAllBundledReadings(): StaticReading[] {
  return [...byId.values()];
}
