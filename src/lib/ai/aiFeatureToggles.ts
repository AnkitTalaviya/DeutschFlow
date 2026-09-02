export type AIToggleFeature =
  | 'dailyVocab'
  | 'dailyTip'
  | 'storyGeneration'
  | 'grammarExplanation'
  | 'flashcardEnrichment'
  | 'dictionaryLookup'
  | 'writingFeedback';

export interface AIToggleFeatureMeta {
  label: string;
  description: string;
  creditCost: string;
  /** Max automatic API calls per day (undefined = no automatic calls, always manual) */
  dailyCap?: number;
  automatic: boolean;
}

export const AI_TOGGLE_FEATURES: Record<AIToggleFeature, AIToggleFeatureMeta> = {
  dailyVocab: {
    label: 'Daily Vocabulary',
    // No longer generated. The day's words are drawn from the app's own decks,
    // so this costs nothing, has no cap, and works without an AI provider — the
    // toggle is now only whether the learner wants the section on screen.
    description: 'Shows a new word from your decks each day in the Dictionary tab',
    creditCost: 'Free',
    automatic: false,
  },
  dailyTip: {
    label: 'Daily Tip',
    description: 'Generates a personalized German learning tip each day',
    creditCost: '5',
    dailyCap: 1,
    automatic: true,
  },
  storyGeneration: {
    label: 'AI Stories',
    description: 'Generates AI-powered German reading stories with vocabulary',
    creditCost: '15',
    automatic: false,
  },
  grammarExplanation: {
    label: 'Grammar Explanation',
    description: 'AI-powered explanations and quiz questions for grammar topics',
    creditCost: '5',
    automatic: false,
  },
  flashcardEnrichment: {
    label: 'Flashcard AI',
    description: 'Enriches flashcards with examples and detailed context',
    creditCost: '10',
    automatic: false,
  },
  dictionaryLookup: {
    label: 'Dictionary AI',
    description: 'AI fallback when a word is not found in the standard dictionary',
    creditCost: '3',
    automatic: false,
  },
  writingFeedback: {
    label: 'Writing Feedback',
    description: 'AI feedback and corrections on your German writing exercises',
    creditCost: '8',
    automatic: false,
  },
};

const TOGGLE_PREFIX = 'df:ai:toggle:';
const DAILY_CALLS_PREFIX = 'df:ai:daily-calls:';

/** The daily tip already has its own key — mirror it so both systems stay in sync. */
const DAILY_TIP_LEGACY_KEY = 'df:tip:enabled';

export const AI_TOGGLE_CHANGE_EVENT = 'df:ai:toggle:change';

export interface AIToggleChangeDetail {
  feature: AIToggleFeature;
  enabled: boolean;
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getFeatureToggle(feature: AIToggleFeature): boolean {
  if (feature === 'dailyTip') {
    return localStorage.getItem(DAILY_TIP_LEGACY_KEY) !== 'false';
  }
  return localStorage.getItem(`${TOGGLE_PREFIX}${feature}`) !== 'false';
}

export function setFeatureToggle(feature: AIToggleFeature, enabled: boolean): void {
  if (feature === 'dailyTip') {
    localStorage.setItem(DAILY_TIP_LEGACY_KEY, enabled ? 'true' : 'false');
  } else {
    localStorage.setItem(`${TOGGLE_PREFIX}${feature}`, enabled ? 'true' : 'false');
  }
  // Notify all mounted components in the same window about the change.
  window.dispatchEvent(
    new CustomEvent<AIToggleChangeDetail>(AI_TOGGLE_CHANGE_EVENT, {
      detail: { feature, enabled },
    }),
  );
}

export function getDailyCallCount(feature: AIToggleFeature): number {
  const raw = localStorage.getItem(`${DAILY_CALLS_PREFIX}${todayKey()}:${feature}`);
  return raw ? parseInt(raw, 10) : 0;
}

export function incrementDailyCallCount(feature: AIToggleFeature): void {
  const key = `${DAILY_CALLS_PREFIX}${todayKey()}:${feature}`;
  const count = getDailyCallCount(feature);
  localStorage.setItem(key, String(count + 1));
}

/** Returns true when an automatic feature has reached its daily API call limit. */
export function isDailyCapReached(feature: AIToggleFeature): boolean {
  const meta = AI_TOGGLE_FEATURES[feature];
  if (!meta.dailyCap) return false;
  return getDailyCallCount(feature) >= meta.dailyCap;
}

export function resetDailyCallCount(feature: AIToggleFeature): void {
  localStorage.removeItem(`${DAILY_CALLS_PREFIX}${todayKey()}:${feature}`);
}

/** Combined check: feature enabled AND daily cap not reached. */
export function canAutoFetch(feature: AIToggleFeature): boolean {
  return getFeatureToggle(feature) && !isDailyCapReached(feature);
}

/** Human-readable message shown when a user tries to use a disabled feature. */
export function getFeatureDisabledMessage(feature: AIToggleFeature): string {
  const { label } = AI_TOGGLE_FEATURES[feature];
  return `${label} is turned off in AI Credit Settings. Go to AI Credits → Credit Usage Settings to enable it.`;
}
