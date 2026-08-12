import { GrammarTopic } from '../../../types/grammar';

/**
 * A2 depth layer.
 *
 * The 61 A2 topics were authored to one uniform template — every single one has
 * exactly one multiple-choice question, one gap, one sentence to build, five
 * lines of explanation. That is a shape, not a syllabus: A1 ships a median of
 * 14 quiz questions per topic and B1 ships 37, so A2 was the thinnest level in
 * the app and the one where a learner has the most new machinery to absorb.
 *
 * Rather than rewrite three 2000-line files and risk the content that already
 * ships, depth is layered on: each patch is keyed by topic id and its arrays are
 * **appended** to the base topic's. Nothing existing is replaced or reordered,
 * so a learner mid-topic keeps the questions they already saw, in the order they
 * saw them, and `grammarProgress` — keyed by topic id — is untouched.
 *
 * The adapter caps a topic at 20 multiple-choice, 20 gaps and 10 builds; the
 * target here is 6/5/3, comfortably inside it.
 */

export type A2Depth = {
  detail?: string[];
  patterns?: string[];
  tips?: string[];
  mistakes?: NonNullable<GrammarTopic['lesson']['commonMistakes']>;
  examples?: GrammarTopic['lesson']['examples'];
  comparisons?: NonNullable<GrammarTopic['lesson']['comparisons']>;
  summary?: string[];
  checks?: GrammarTopic['practice']['quickChecks'];
  blanks?: NonNullable<GrammarTopic['practice']['fillInTheBlank']>;
  choices?: NonNullable<GrammarTopic['practice']['multipleChoice']>;
  builds?: NonNullable<GrammarTopic['practice']['sentenceBuild']>;
  cards?: NonNullable<GrammarTopic['reviewCards']>;
};

export type A2DepthMap = Record<string, A2Depth>;

/**
 * Merge every patch into its topic. Ids that match nothing are returned so the
 * test suite can fail on a typo instead of silently dropping a topic's content.
 */
export function applyA2Depth(
  topics: GrammarTopic[],
  ...maps: A2DepthMap[]
): { topics: GrammarTopic[]; unmatched: string[] } {
  const merged: A2DepthMap = Object.assign({}, ...maps);
  const known = new Set(topics.map((t) => t.id));
  const unmatched = Object.keys(merged).filter((id) => !known.has(id));

  const next = topics.map((topic) => {
    const d = merged[topic.id];
    if (!d) return topic;

    return {
      ...topic,
      lesson: {
        ...topic.lesson,
        detailedExplanation: [...topic.lesson.detailedExplanation, ...(d.detail ?? [])],
        structurePatterns: [...(topic.lesson.structurePatterns ?? []), ...(d.patterns ?? [])],
        memoryTips: [...(topic.lesson.memoryTips ?? []), ...(d.tips ?? [])],
        commonMistakes: [...(topic.lesson.commonMistakes ?? []), ...(d.mistakes ?? [])],
        examples: [...topic.lesson.examples, ...(d.examples ?? [])],
        comparisons: [...(topic.lesson.comparisons ?? []), ...(d.comparisons ?? [])],
        quickSummary: [...topic.lesson.quickSummary, ...(d.summary ?? [])],
      },
      practice: {
        ...topic.practice,
        quickChecks: [...topic.practice.quickChecks, ...(d.checks ?? [])],
        fillInTheBlank: [...(topic.practice.fillInTheBlank ?? []), ...(d.blanks ?? [])],
        multipleChoice: [...(topic.practice.multipleChoice ?? []), ...(d.choices ?? [])],
        sentenceBuild: [...(topic.practice.sentenceBuild ?? []), ...(d.builds ?? [])],
      },
      reviewCards: [...(topic.reviewCards ?? []), ...(d.cards ?? [])],
    };
  });

  return { topics: next, unmatched };
}
