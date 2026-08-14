import { GrammarTopic } from '../../types/grammar';

/**
 * Level-neutral depth layer for grammar topics.
 *
 * Some levels were authored to a uniform template — a fixed, small number of
 * questions and explanation lines per topic regardless of how much the topic
 * actually needs. Rather than rewrite those files and risk the content that
 * already ships, depth is layered on: each patch is keyed by topic id and its
 * arrays are **appended** to the base topic's.
 *
 * Nothing existing is replaced or reordered, so a learner mid-topic keeps the
 * questions they already saw, in the order they saw them, and `grammarProgress`
 * — keyed by topic id — is untouched.
 *
 * The adapter caps a topic at 20 multiple-choice, 20 gaps and 10 builds, so a
 * patch must keep the merged totals inside that.
 *
 * This started life as the A2-only `applyA2Depth`; A2 still imports its old
 * names from `a2/a2GrammarDepth.ts`, which now re-exports these.
 */

export type GrammarDepth = {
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

export type GrammarDepthMap = Record<string, GrammarDepth>;

/**
 * Merge every patch into its topic. Ids that match nothing are returned so the
 * test suite can fail on a typo instead of silently dropping a topic's content.
 */
export function applyGrammarDepth(
  topics: GrammarTopic[],
  ...maps: GrammarDepthMap[]
): { topics: GrammarTopic[]; unmatched: string[] } {
  const merged: GrammarDepthMap = Object.assign({}, ...maps);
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
