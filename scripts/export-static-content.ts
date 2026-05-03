import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

import { BADGE_DEFINITIONS } from '../src/data/badges';
import { CEFR_LEVEL_DETAILS, CEFR_LEVELS } from '../src/data/cefrLevels';
import { a1Flashcards } from '../src/data/flashcards';
import {
  A1_STATIC_READINGS,
  A2_STATIC_READINGS,
  B1_STATIC_READINGS,
  LEARNING_CHAPTERS_BY_LEVEL,
} from '../src/data/learn';
import { PHRASEBOOK_SCENARIOS } from '../src/data/phrasebook';
import {
  loadGrammarTopicsForLevel,
  GRAMMAR_TOPICS_BY_LEVEL,
  type GrammarTopicDefinition,
} from '../src/data/grammarTopics';
import type { CEFRLevel } from '../src/types';

const OUT_DIR = resolve('content/seeds/generated');
const CONTENT_VERSION = new Date().toISOString().slice(0, 10);

async function writeSeed(name: string, value: unknown) {
  await writeFile(resolve(OUT_DIR, `${name}.json`), `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

function chapterActivities() {
  return Object.values(LEARNING_CHAPTERS_BY_LEVEL)
    .flat()
    .flatMap((chapter) =>
      chapter.activities.map((activity, index) => ({
        ...activity,
        activityId: activity.id,
        chapterId: chapter.id,
        level: chapter.level,
        order: index + 1,
        isPublished: true,
        contentVersion: CONTENT_VERSION,
        updatedAt: new Date().toISOString(),
      })),
    );
}

function chapters() {
  return Object.values(LEARNING_CHAPTERS_BY_LEVEL)
    .flat()
    .map(({ activities: _activities, ...chapter }) => ({
      ...chapter,
      chapterId: chapter.id,
      isPublished: true,
      contentVersion: CONTENT_VERSION,
      updatedAt: new Date().toISOString(),
    }));
}

function grammarTopicDoc(topic: GrammarTopicDefinition, order: number) {
  return {
    topicId: topic.id,
    level: topic.level,
    order,
    category: topic.level,
    title: topic.title,
    shortDescription: topic.summary,
    whyItMatters: topic.whyItMatters,
    difficulty: 'medium',
    estimatedMinutes: 8,
    prerequisites: [],
    lesson: {
      explanation: topic.explanation,
      commonMistakes: topic.commonMistakes,
      examples: topic.examples,
      quickTip: topic.quickTip,
    },
    relatedTopics: [],
    tags: [topic.level, topic.title],
    isPublished: true,
    contentVersion: CONTENT_VERSION,
    updatedAt: new Date().toISOString(),
  };
}

function grammarQuizDoc(topic: GrammarTopicDefinition) {
  return {
    quizId: `${topic.id}-quiz`,
    topicId: topic.id,
    level: topic.level,
    title: `${topic.title} Quiz`,
    questions: topic.quiz,
    passingScore: 70,
    isPublished: topic.quiz.length > 0,
    contentVersion: CONTENT_VERSION,
    updatedAt: new Date().toISOString(),
  };
}

type StaticReadingMap = Record<string, { title: string; content: string; translation: string }>;

function readingDocs() {
  const readingsByLevel: Array<[CEFRLevel, StaticReadingMap]> = [
    ['A1', A1_STATIC_READINGS],
    ['A2', A2_STATIC_READINGS],
    ['B1', B1_STATIC_READINGS],
  ];

  const chaptersByStoryId = new Map<string, string>();
  for (const chapter of Object.values(LEARNING_CHAPTERS_BY_LEVEL).flat()) {
    if (chapter.storyPrompt.fallbackStaticReadingId) {
      chaptersByStoryId.set(chapter.storyPrompt.fallbackStaticReadingId, chapter.id);
    }
  }

  return readingsByLevel.flatMap(([level, readings]) =>
    Object.entries(readings).map(([storyId, reading]) => ({
      storyId,
      level,
      chapterId: chaptersByStoryId.get(storyId) ?? '',
      title: reading.title,
      contentDe: reading.content,
      contentEn: reading.translation,
      vocabulary: [],
      grammarFocus: [],
      comprehensionQuestions: [],
      isPublished: true,
      contentVersion: CONTENT_VERSION,
      updatedAt: new Date().toISOString(),
    })),
  );
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  for (const level of CEFR_LEVELS) {
    await loadGrammarTopicsForLevel(level);
  }

  const grammarTopics = CEFR_LEVELS.flatMap((level) => GRAMMAR_TOPICS_BY_LEVEL[level] ?? []);

  await writeSeed('learning_levels', CEFR_LEVELS.map((level, index) => ({
    level,
    title: `${level} ${CEFR_LEVEL_DETAILS[level].label}`,
    description: CEFR_LEVEL_DETAILS[level].summary,
    order: index + 1,
    estimatedHours: level === 'A1' ? 80 : level === 'A2' ? 100 : 120,
    isPublished: true,
    contentVersion: CONTENT_VERSION,
    updatedAt: new Date().toISOString(),
  })));
  await writeSeed('learning_chapters', chapters());
  await writeSeed('learning_activities', chapterActivities());
  await writeSeed('grammar_topics', grammarTopics.map(grammarTopicDoc));
  await writeSeed('grammar_quizzes', grammarTopics.map(grammarQuizDoc));
  await writeSeed('vocab_flashcards', a1Flashcards.map((card) => ({
    ...card,
    cardId: card.id,
    phonetic: card.pronunciation ?? '',
    synonyms: [],
    antonyms: [],
    isPublished: true,
    contentVersion: CONTENT_VERSION,
    updatedAt: new Date().toISOString(),
  })));
  await writeSeed('story_readings', readingDocs());
  await writeSeed('phrasebook_items', PHRASEBOOK_SCENARIOS.flatMap((scenario) =>
    scenario.phrases.map((phrase) => ({
      phraseId: `${scenario.id}-${phrase.id}`,
      category: scenario.id,
      level: phrase.level,
      german: phrase.german,
      english: phrase.english,
      phonetic: phrase.pronunciation ?? '',
      tags: phrase.tags ?? [scenario.label],
      isPublished: true,
      contentVersion: CONTENT_VERSION,
      updatedAt: new Date().toISOString(),
    })),
  ));
  await writeSeed('achievements', BADGE_DEFINITIONS.map((badge) => ({
    achievementId: badge.id,
    title: badge.name,
    description: badge.description,
    icon: badge.id,
    condition: { milestone: badge.milestone },
    xpReward: 25,
    isPublished: true,
    contentVersion: CONTENT_VERSION,
    updatedAt: new Date().toISOString(),
  })));

  console.log(`Exported content seeds to ${OUT_DIR}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
