/**
 * Validating and grouping structured writing feedback.
 *
 * A model can return valid JSON of the right shape and still put nonsense in it — a
 * confidence of 7, a kind of "grammar", a whole issue with no explanation. The renderer
 * must never have to think about that, and one malformed issue must never cost the
 * learner the rest of their feedback. So everything is coerced here, and anything
 * unsalvageable is dropped rather than shown broken.
 */

import type {
  AISpeakingFeedback, AIWritingFeedback, AIWritingIssue, AIWritingIssueKind,
} from './types';

/**
 * Below this, an 'error' is presented as uncertain rather than as a fault.
 *
 * The asymmetry is deliberate: a suppressed correction costs the learner a little
 * feedback, while a confident wrong correction teaches them that correct German is
 * broken. Only 'error' is gated — 'unnatural' and 'alternative' are already framed as
 * suggestions and cannot mislead in the same way.
 */
export const ERROR_CONFIDENCE_THRESHOLD = 0.6;

const KINDS: AIWritingIssueKind[] = ['error', 'unnatural', 'alternative'];
const SEVERITIES = ['high', 'medium', 'low'] as const;

function str(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function strList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map(str).filter(Boolean);
}

/** Clamped to 0..1. A model that answers 7 or "high" gets treated as unknown, not certain. */
function confidence(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

function normalizeIssue(raw: unknown): AIWritingIssue | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const r = raw as Record<string, unknown>;

  const original    = str(r['original']);
  const explanation = str(r['explanation']);

  // Without these two there is nothing to show a learner and nothing to explain.
  if (!original || !explanation) return null;

  const kind = KINDS.includes(r['kind'] as AIWritingIssueKind)
    ? (r['kind'] as AIWritingIssueKind)
    // An unrecognised kind is NOT assumed to be an error — that is the failure mode
    // this whole feature exists to prevent. It degrades to a suggestion.
    : 'unnatural';

  const severity = (SEVERITIES as readonly string[]).includes(str(r['severity']))
    ? (str(r['severity']) as AIWritingIssue['severity'])
    : 'low';

  return {
    original,
    corrected: str(r['corrected']),
    kind,
    category: str(r['category']) || 'Allgemein',
    explanation,
    severity,
    confidence: confidence(r['confidence']),
  };
}

/**
 * Turns whatever the model returned into something safe to render.
 *
 * Returns null only when the response is unusable as a whole — the caller then falls
 * back to its existing error path rather than rendering an empty report.
 */
export function normalizeWritingFeedback(raw: unknown): AIWritingFeedback | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const r = raw as Record<string, unknown>;

  const correctedText = str(r['correctedText']);
  const issues = Array.isArray(r['issues'])
    ? r['issues'].map(normalizeIssue).filter((i): i is AIWritingIssue => i !== null)
    : [];

  // A report with neither a corrected text nor a single usable issue says nothing.
  if (!correctedText && issues.length === 0) return null;

  return {
    correctedText,
    issues,
    strengths:           strList(r['strengths']),
    vocabularyFeedback:  str(r['vocabularyFeedback']),
    coherenceFeedback:   str(r['coherenceFeedback']),
    cefrEstimate:        str(r['cefrEstimate']),
    recommendedPractice: strList(r['recommendedPractice']),
  };
}

/**
 * Same defensive treatment for spoken feedback.
 *
 * Shares normalizeIssue with writing on purpose: an issue is an issue, and the
 * three-way classification and confidence gate must behave identically whether the
 * learner typed the German or said it. Two copies would drift.
 */
export function normalizeSpeakingFeedback(raw: unknown): AISpeakingFeedback | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const r = raw as Record<string, unknown>;

  const issues = Array.isArray(r['issues'])
    ? r['issues'].map(normalizeIssue).filter((i): i is AIWritingIssue => i !== null)
    : [];

  const fluencyComment = str(r['fluencyComment']);
  const correctedText  = str(r['correctedText']);

  // Nothing to say about the grammar, the words, or the delivery — an empty card would
  // read as "that was perfect", which is not what happened.
  if (!correctedText && issues.length === 0 && !fluencyComment) return null;

  return {
    correctedText,
    issues,
    fluencyComment,
    vocabularyComment: str(r['vocabularyComment']),
    strengths:         strList(r['strengths']),
    drill:             str(r['drill']),
    cefrEstimate:      str(r['cefrEstimate']),
  };
}

export interface PartitionedIssues {
  /** Confident grammatical errors. The only group presented as things done wrong. */
  errors:      AIWritingIssue[];
  /** Valid German, phrased differently. Suggestions, never faults. */
  suggestions: AIWritingIssue[];
  /** Claimed errors the model was not confident about. Shown as "possibly", or not at all. */
  uncertain:   AIWritingIssue[];
}

/**
 * Splits issues the way they must be shown.
 *
 * The grouping IS the feature. Presenting an unconfident guess and a definite mistake
 * under one heading is what makes a tutor untrustworthy, and it is exactly what the old
 * free-text "Mistakes:" list did.
 */
/** Takes anything carrying issues, so spoken and written feedback group identically. */
export function partitionIssues(feedback: { issues: AIWritingIssue[] }): PartitionedIssues {
  const errors: AIWritingIssue[] = [];
  const suggestions: AIWritingIssue[] = [];
  const uncertain: AIWritingIssue[] = [];

  for (const issue of feedback.issues) {
    if (issue.kind !== 'error') suggestions.push(issue);
    else if (issue.confidence >= ERROR_CONFIDENCE_THRESHOLD) errors.push(issue);
    else uncertain.push(issue);
  }

  // Most severe first, then most confident — a learner reads from the top.
  const rank = { high: 0, medium: 1, low: 2 } as const;
  const order = (a: AIWritingIssue, b: AIWritingIssue) =>
    rank[a.severity] - rank[b.severity] || b.confidence - a.confidence;

  return {
    errors:      errors.sort(order),
    suggestions: suggestions.sort(order),
    uncertain:   uncertain.sort(order),
  };
}
