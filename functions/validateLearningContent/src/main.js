import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const LEVELS = new Set(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const ACTIVITY_TYPES = new Set(['grammar', 'flashcards', 'pronunciation', 'story', 'quiz', 'listening', 'writing', 'speaking']);

async function loadSeeds(seedDir) {
  const files = (await readdir(seedDir)).filter((file) => file.endsWith('.json'));
  const data = {};
  for (const file of files) {
    data[file.replace(/\.json$/, '')] = JSON.parse(await readFile(resolve(seedDir, file), 'utf8'));
  }
  return data;
}

function validateLearningContent(seeds) {
  const errors = [];
  const warnings = [];
  const ids = new Map();

  const register = (collection, id) => {
    if (!id) {
      errors.push(`${collection}: missing ID`);
      return;
    }
    const key = `${collection}:${id}`;
    if (ids.has(key)) {
      errors.push(`${collection}: duplicate ID ${id}`);
    }
    ids.set(key, true);
  };

  const grammarIds = new Set((seeds.grammar_topics ?? []).map((topic) => topic.topicId));
  const chapterIds = new Set((seeds.learning_chapters ?? []).map((chapter) => chapter.chapterId));
  const activityIds = new Set((seeds.learning_activities ?? []).map((activity) => activity.activityId));

  for (const level of seeds.learning_levels ?? []) {
    register('learning_levels', level.level);
    if (!LEVELS.has(level.level)) errors.push(`learning_levels:${level.level}: invalid CEFR level`);
  }

  for (const chapter of seeds.learning_chapters ?? []) {
    register('learning_chapters', chapter.chapterId);
    if (!LEVELS.has(chapter.level)) errors.push(`${chapter.chapterId}: invalid CEFR level`);
    for (const topicId of chapter.grammarTopicIds ?? []) {
      if (!grammarIds.has(topicId)) warnings.push(`${chapter.chapterId}: missing grammar topic ${topicId}`);
    }
    for (const activityId of chapter.completionRules?.requiredActivityIds ?? []) {
      if (!activityIds.has(activityId)) warnings.push(`${chapter.chapterId}: missing required activity ${activityId}`);
    }
  }

  for (const activity of seeds.learning_activities ?? []) {
    register('learning_activities', activity.activityId);
    if (!chapterIds.has(activity.chapterId)) errors.push(`${activity.activityId}: missing chapter ${activity.chapterId}`);
    if (!ACTIVITY_TYPES.has(activity.type)) errors.push(`${activity.activityId}: invalid activity type ${activity.type}`);
  }

  for (const topic of seeds.grammar_topics ?? []) {
    register('grammar_topics', topic.topicId);
    if (!LEVELS.has(topic.level)) errors.push(`${topic.topicId}: invalid CEFR level`);
  }

  for (const quiz of seeds.grammar_quizzes ?? []) {
    register('grammar_quizzes', quiz.quizId);
    if (!grammarIds.has(quiz.topicId)) errors.push(`${quiz.quizId}: missing topic ${quiz.topicId}`);
    for (const question of quiz.questions ?? []) {
      if (!question.correctAnswer) errors.push(`${quiz.quizId}: question ${question.id ?? '(unknown)'} has no answer`);
    }
  }

  for (const card of seeds.vocab_flashcards ?? []) {
    register('vocab_flashcards', card.cardId);
    if (!card.translation) errors.push(`${card.cardId}: missing translation`);
    if (!LEVELS.has(card.level)) errors.push(`${card.cardId}: invalid CEFR level`);
  }

  for (const story of seeds.story_readings ?? []) {
    register('story_readings', story.storyId);
    if (story.chapterId && !chapterIds.has(story.chapterId)) warnings.push(`${story.storyId}: missing chapter ${story.chapterId}`);
  }

  return { ok: errors.length === 0, errors, warnings };
}

async function runLocal() {
  const seedDir = process.env.CONTENT_SEED_DIR || resolve('content/seeds/generated');
  const result = validateLearningContent(await loadSeeds(seedDir));
  console.log(JSON.stringify(result, null, 2));
  if (!result.ok) process.exit(1);
}

export default async ({ req, res, error }) => {
  try {
    const body = req.bodyJson ?? {};
    const seedDir = body.seedDir || resolve('seeds');
    const result = validateLearningContent(await loadSeeds(seedDir));
    return res.json(result, result.ok ? 200 : 400);
  } catch (err) {
    error(err?.message ?? String(err));
    return res.json({ ok: false, errors: [err?.message ?? 'Validation failed.'], warnings: [] }, 500);
  }
};

if (process.argv.includes('--local')) {
  runLocal().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
