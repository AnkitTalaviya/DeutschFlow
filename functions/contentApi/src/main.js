import { Client, Databases, Query } from 'node-appwrite';

const DATABASE_ID = 'deutschflow';

const COLLECTIONS = {
  levels: 'learning_levels',
  chapters: 'learning_chapters',
  activities: 'learning_activities',
  grammarTopics: 'grammar_topics',
  grammarQuizzes: 'grammar_quizzes',
  flashcards: 'vocab_flashcards',
  stories: 'story_readings',
  phrasebook: 'phrasebook_items',
};

function createUserDb({ endpoint, projectId, jwt }) {
  const client = new Client()
    .setEndpoint(endpoint)
    .setProject(projectId);

  if (jwt) {
    client.setJWT(jwt);
  }

  return new Databases(client);
}

function parseBody(req) {
  return req.bodyJson ?? {};
}

async function listPublished(db, collectionId, queries = []) {
  const result = await db.listDocuments({
    databaseId: DATABASE_ID,
    collectionId,
    queries: [Query.equal('isPublished', true), Query.limit(100), ...queries],
  });
  return result.documents;
}

async function getLearningPath(db, { level }) {
  const levels = await listPublished(db, COLLECTIONS.levels, [Query.orderAsc('order')]);
  const chapterQueries = [Query.orderAsc('order')];
  if (level) chapterQueries.push(Query.equal('level', level));
  const chapters = await listPublished(db, COLLECTIONS.chapters, chapterQueries);
  return { levels, chapters };
}

async function getChapterDetail(db, { chapterId }) {
  const chapters = await listPublished(db, COLLECTIONS.chapters, [Query.equal('chapterId', chapterId), Query.limit(1)]);
  const chapter = chapters[0] ?? null;
  const activities = chapter
    ? await listPublished(db, COLLECTIONS.activities, [Query.equal('chapterId', chapterId), Query.orderAsc('order')])
    : [];
  return { chapter, activities };
}

async function getGrammarTopic(db, { topicId }) {
  const topics = await listPublished(db, COLLECTIONS.grammarTopics, [Query.equal('topicId', topicId), Query.limit(1)]);
  return { topic: topics[0] ?? null };
}

async function getGrammarQuiz(db, { topicId, chapterId }) {
  if (topicId) {
    const quizzes = await listPublished(db, COLLECTIONS.grammarQuizzes, [Query.equal('topicId', topicId), Query.limit(1)]);
    return { quiz: quizzes[0] ?? null };
  }

  const activities = await listPublished(db, COLLECTIONS.activities, [
    Query.equal('chapterId', chapterId),
    Query.equal('type', 'quiz'),
    Query.limit(1),
  ]);
  return { quizActivity: activities[0] ?? null };
}

async function getFlashcardsByTheme(db, { level, theme, limit = 20, offset = 0 }) {
  const queries = [Query.equal('level', level), Query.limit(Math.min(limit, 50)), Query.offset(offset)];
  if (theme) queries.push(Query.equal('theme', theme));
  const cards = await listPublished(db, COLLECTIONS.flashcards, queries);
  return { cards };
}

async function getStoryReading(db, { storyId, chapterId }) {
  const queries = storyId
    ? [Query.equal('storyId', storyId), Query.limit(1)]
    : [Query.equal('chapterId', chapterId), Query.limit(1)];
  const stories = await listPublished(db, COLLECTIONS.stories, queries);
  return { story: stories[0] ?? null };
}

async function searchLearningContent(db, { query, level, type }) {
  const q = String(query ?? '').trim();
  if (!q) return { results: [] };

  const results = [];
  if (!type || type === 'grammar') {
    results.push(...await listPublished(db, COLLECTIONS.grammarTopics, [
      ...(level ? [Query.equal('level', level)] : []),
      Query.search('title', q),
      Query.limit(20),
    ]));
  }
  if (!type || type === 'phrasebook') {
    results.push(...await listPublished(db, COLLECTIONS.phrasebook, [
      ...(level ? [Query.equal('level', level)] : []),
      Query.search('german', q),
      Query.limit(20),
    ]));
  }
  return { results };
}

const ACTIONS = {
  getLearningPath,
  getChapterDetail,
  getGrammarTopic,
  getGrammarQuiz,
  getFlashcardsByTheme,
  getStoryReading,
  searchLearningContent,
};

export default async ({ req, res, error }) => {
  try {
    const body = parseBody(req);
    const action = body.action;
    const handler = ACTIONS[action];
    if (!handler) {
      return res.json({ message: `Unknown content action: ${action}` }, 400);
    }

    const db = createUserDb({
      endpoint: process.env.APPWRITE_FUNCTION_API_ENDPOINT,
      projectId: process.env.APPWRITE_FUNCTION_PROJECT_ID,
      jwt: req.headers['x-appwrite-user-jwt'] ?? '',
    });

    return res.json(await handler(db, body));
  } catch (err) {
    error(err?.message ?? String(err));
    return res.json({ message: err?.message ?? 'Content request failed.' }, 500);
  }
};
