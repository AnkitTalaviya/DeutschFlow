/**
 * A2 depth layer.
 *
 * The 61 A2 topics were authored to one uniform template — every single one had
 * exactly one multiple-choice question, one gap, one sentence to build, five
 * lines of explanation. That is a shape, not a syllabus: A1 ships a median of
 * 14 quiz questions per topic and B1 ships 37, so A2 was the thinnest level in
 * the app and the one where a learner has the most new machinery to absorb.
 *
 * The merge itself is level-neutral and now lives in `../grammarDepth.ts` — B2
 * had the same problem and reuses it. This file keeps the original A2 names so
 * the A2 depth maps and tests are untouched.
 */
export type { GrammarDepth as A2Depth, GrammarDepthMap as A2DepthMap } from '../grammarDepth';
export { applyGrammarDepth as applyA2Depth } from '../grammarDepth';
