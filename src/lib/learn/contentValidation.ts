import type {
  LearningChapter,
  ResolvedLearningActivity,
  ResolvedLearningChapter,
} from '../../data/learn';

const warnedMissingRefs = new Set<string>();

export function validateChapterReferences(
  chapter: LearningChapter,
  availableGrammarTopicIds = new Set(chapter.grammarTopicIds),
) {
  const missingGrammarTopicIds = chapter.grammarTopicIds.filter((id) => !availableGrammarTopicIds.has(id));
  return {
    ok: missingGrammarTopicIds.length === 0,
    missingGrammarTopicIds,
  };
}

export function getMissingReferences(chapter: LearningChapter, availableGrammarTopicIds?: Set<string>) {
  return validateChapterReferences(chapter, availableGrammarTopicIds).missingGrammarTopicIds;
}

export function warnMissingReferences(chapter: LearningChapter, missingRefs: string[] = []) {
  if (!import.meta.env.DEV || missingRefs.length === 0) {
    return;
  }

  const key = `${chapter.id}:${missingRefs.join(',')}`;
  if (warnedMissingRefs.has(key)) {
    return;
  }

  warnedMissingRefs.add(key);
  console.warn(`[LearningPath] Missing backend content references for ${chapter.id}: ${missingRefs.join(', ')}`);
}

export function safeResolveChapterActivities(chapter: LearningChapter): ResolvedLearningActivity[] {
  const hasGrammarRefs = chapter.grammarTopicIds.length > 0;
  const hasVocabRefs = chapter.vocabThemes.length > 0;
  const hasStoryRef = Boolean(chapter.storyPrompt.fallbackStaticReadingId || chapter.storyPrompt.topic);

  return chapter.activities.map((activity) => {
    // Grammar and quiz are always clickable — panel shows "no topics" when empty.
    const unavailable =
      activity.type === 'flashcards' ? !hasVocabRefs
      : activity.type === 'story' ? !hasStoryRef
      : false;

    return {
      ...activity,
      status: unavailable ? 'locked' : 'ready',
      available: !unavailable,
      comingSoon: unavailable,
      buttonLabel: unavailable ? 'Coming Soon' : activity.buttonLabel,
      description: unavailable ? 'Content not yet available for this chapter.' : activity.description,
    };
  });
}

export function safeResolveChapter(chapter: LearningChapter): ResolvedLearningChapter {
  return {
    ...chapter,
    availableGrammarTopicIds: chapter.grammarTopicIds,
    missingGrammarTopicIds: [],
    activities: safeResolveChapterActivities(chapter),
  };
}
