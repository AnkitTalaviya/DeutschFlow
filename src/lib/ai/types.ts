export type AIProviderId = 'gemini';

export type AIConnectionMode = 'api_key' | 'provider_login' | 'none';

export type AIValidationState = 'untested' | 'success' | 'warning' | 'failed';

export type AIConnectionStatus =
  | 'loading'
  | 'connected'
  | 'disconnected'
  | 'missing_local_credentials'
  | 'checking'
  | 'invalid'
  | 'unsupported_login'
  | 'error';

export type AISetupFlowMode = 'manual' | 'required' | 'reconnect';

export type AISetupState = 'hidden' | AISetupFlowMode;

export type AIFeatureId =
  | 'story_generation'
  | 'story_word_enrichment'
  | 'grammar_explanations'
  | 'daily_vocabulary'
  | 'dictionary_ai'
  | 'flashcard_enrichment'
  | 'themed_flashcards'
  | 'word_suggestions';

export type AIProviderErrorKind =
  | 'invalid_credentials'
  | 'quota_exceeded'
  | 'rate_limited'
  | 'network_issue'
  | 'model_unavailable'
  | 'provider_unavailable'
  | 'safety_blocked'
  | 'all_keys_unavailable'
  | 'unsupported_login'
  | 'unknown';

export type JSONSchema = Record<string, unknown>;

export interface AIProviderCapabilities {
  supportsStoryGeneration: boolean;
  supportsGrammarExplanation: boolean;
  supportsVocabularyGeneration: boolean;
  supportsDictionaryFallback: boolean;
  supportsProviderLogin: boolean;
  supportsModelSelection: boolean;
}

export interface AIProviderModelOption {
  id: string;
  label: string;
  description: string;
  recommended?: boolean;
}

export type GeminiKeyStatus =
  | 'untested'
  | 'valid'
  | 'invalid'
  | 'rate_limited'
  | 'quota_exceeded'
  | 'error';

export interface GeminiApiKeyEntry {
  id: string;
  label: string;
  maskedKey: string;
  encryptedOrStoredKeyRef?: string;
  status: GeminiKeyStatus;
  lastValidatedAt?: string;
  lastUsedAt?: string;
  cooldownUntil?: string;
  isDefault?: boolean;
}

export interface StoredGeminiApiKeyEntry extends GeminiApiKeyEntry {
  apiKey: string;
}

export interface AIProviderDefinition {
  id: AIProviderId;
  name: string;
  shortName: string;
  description: string;
  defaultModel: string;
  models: AIProviderModelOption[];
  connectionModes: AIConnectionMode[];
  status: 'supported';
  credentialLabel: string;
  credentialPlaceholder: string;
  formatHelp: string;
  loginAvailabilityMessage: string;
  clientUsageNote: string;
  capabilities: AIProviderCapabilities;
}

export interface AIProviderProfileMetadata {
  selectedAIProvider: AIProviderId | null;
  selectedAIModel: string | null;
  aiConnectionMode: AIConnectionMode;
  hasAIConfigured: boolean;
  hasGeminiConfigured: boolean;
  numberOfKeys: number;
  defaultProvider: AIProviderId | null;
  fallbackEnabled: boolean;
  skippedAISetup: boolean;
  aiValidationState?: AIValidationState;
  aiValidationMessage?: string | null;
  aiLastValidatedAt?: string | null;
}

export const DEFAULT_AI_PROFILE_METADATA: AIProviderProfileMetadata = {
  selectedAIProvider: null,
  selectedAIModel: null,
  aiConnectionMode: 'none',
  hasAIConfigured: false,
  hasGeminiConfigured: false,
  numberOfKeys: 0,
  defaultProvider: null,
  fallbackEnabled: true,
  skippedAISetup: false,
  aiValidationState: 'untested',
  aiValidationMessage: null,
  aiLastValidatedAt: null,
};

export interface StoredAIProviderConfig {
  providerId: AIProviderId;
  connectionMode: Exclude<AIConnectionMode, 'none'>;
  selectedModel: string;
  keys: StoredGeminiApiKeyEntry[];
  fallbackEnabled: boolean;
  lastSuccessfulKeyId?: string;
  hasApiKey: boolean;
  createdAt: string;
  updatedAt: string;
  lastValidationState: AIValidationState;
  lastValidationMessage?: string;
  lastValidatedAt?: string;
}

export interface AIAvailability {
  feature: AIFeatureId;
  enabled: boolean;
  reason: string;
  ctaLabel: string;
  setupMode: AISetupFlowMode;
  blockedBy:
    | 'no_provider'
    | 'missing_local_credentials'
    | 'invalid_credentials'
    | 'unsupported_login';
}

export interface AIConnectionCheckResult {
  state: AIValidationState;
  message: string;
  isBlocking: boolean;
  errorKind?: AIProviderErrorKind;
}

export interface AIKeyValidationResult {
  state: 'valid' | 'warning' | 'invalid';
  message?: string;
  normalizedValue: string;
}

export interface AIGenerateTextInput {
  model?: string;
  prompt: string;
  systemInstruction?: string;
  feature?: string;
}

export interface AIGenerateJsonInput extends AIGenerateTextInput {
  responseSchema?: JSONSchema;
  schemaName?: string;
}

export interface AIClient {
  providerId: AIProviderId;
  defaultModel: string;
  selectedModel: string;
  capabilities: AIProviderCapabilities;
  generateText(input: AIGenerateTextInput): Promise<string>;
  generateJSON<T>(input: AIGenerateJsonInput): Promise<T>;
  validateCredential(): Promise<AIConnectionCheckResult>;
}

export interface AIWordEnrichment {
  translation: string;
  pronunciation: string;
  example: string;
}

export interface AIStoryFocusWord {
  word: string;
  translation?: string;
  example?: string;
  reason: 'learn_again' | 'starred' | 'learn_again_starred';
  mistakeCount?: number;
}

export interface AIStoryVocabularyEntry {
  word: string;
  translation: string;
  pronunciation: string;
  example: string;
}

export interface AIGrammarPoint {
  point: string;
  explanation: string;
  usage_in_story: string;
}

export interface AIStoryResult {
  title: string;
  content: string;
  translation: string;
  vocabulary: AIStoryVocabularyEntry[];
  grammar: AIGrammarPoint[];
}

export interface AIGrammarExample {
  german: string;
  english: string;
}

export interface AIGrammarExplanation {
  topic: string;
  explanation: string;
  rules: string[];
  examples: AIGrammarExample[];
  common_pitfalls: string[];
}

export interface AIDailyVocabularyEntry {
  word: string;
  translation: string;
  pos: string;
  synonyms: string[];
  antonyms: string[];
}

export interface AIDictionaryExample {
  german: string;
  english: string;
}

export interface AIDictionaryEntry {
  word: string;
  translation: string;
  pronunciation: string;
  example: string;
  grammar: string;
  synonyms?: string[];
  antonyms?: string[];
  examples?: AIDictionaryExample[];
}

export interface AIThemedVocabularyItem {
  word: string;
  translation: string;
  pronunciation: string;
  article?: 'der' | 'die' | 'das' | '';
  gender?: 'masculine' | 'feminine' | 'neuter' | '';
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'adverb' | 'phrase' | 'other';
  level?: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  theme?: string;
  tags?: string[];
  examples: Array<{
    de: string;
    en: string;
  }>;
}

export interface AIFlashcardEnrichmentResult {
  word: string;
  translation: string;
  article?: 'der' | 'die' | 'das' | '';
  gender?: 'masculine' | 'feminine' | 'neuter' | '';
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'adverb' | 'phrase' | 'other';
  pronunciation: string;
  level?: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  theme?: string;
  tags?: string[];
  examples: Array<{
    de: string;
    en: string;
  }>;
}

export interface AIGrammarQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

/**
 * How a piece of the learner's writing differs from what a German speaker would write.
 *
 * The three-way split is the whole point. Feedback that files "grammatically valid but
 * I'd say it differently" under the same heading as "this is wrong" teaches learners
 * that correct German is incorrect, which is the fastest way to destroy their trust in
 * a tutor.
 *
 *   'error'       — grammatically wrong. Must be fixed.
 *   'unnatural'   — grammatically valid; a German speaker would phrase it differently.
 *                   A suggestion, never a correction.
 *   'alternative' — a valid alternative the model noticed. Explicitly NOT a fault.
 *                   It exists so the model has somewhere to put valid-but-different
 *                   phrasing instead of being forced to call it an error.
 */
export type AIWritingIssueKind = 'error' | 'unnatural' | 'alternative';

export interface AIWritingIssue {
  original:    string;
  corrected:   string;
  kind:        AIWritingIssueKind;
  /** Grammar area, e.g. "Akkusativ", "Wortstellung". Free text from the model. */
  category:    string;
  explanation: string;
  severity:    'high' | 'medium' | 'low';
  /**
   * 0..1. Below the threshold in writingFeedback.ts an 'error' is presented as
   * uncertain rather than as a fault — a suppressed correction beats a confident
   * wrong one.
   */
  confidence:  number;
}

export interface AIWritingFeedback {
  /** The learner's text, corrected. Errors only — never restyled to taste. */
  correctedText:       string;
  issues:              AIWritingIssue[];
  strengths:           string[];
  vocabularyFeedback:  string;
  coherenceFeedback:   string;
  /** An ESTIMATE. Never presented as a placement or certification. */
  cefrEstimate:        string;
  recommendedPractice: string[];
}

/**
 * Spoken-practice feedback, with the four things kept apart that the old free-text
 * version ran together.
 *
 * `pronunciation` is absent by design, not by omission. The Web Speech API returns
 * words, never phonemes, so nothing in this pipeline can judge whether an "ö" was
 * right — and a field for it would invite the model to invent one. The UI states that
 * it was not assessed instead of implying it was.
 */
export interface AISpeakingFeedback {
  /** The transcript with grammatical errors fixed. Errors only. */
  correctedText: string;
  /** Grammar and vocabulary problems, reusing the writing-feedback classification. */
  issues: AIWritingIssue[];
  /** Interpretation of the MEASURED fluency numbers — never a new estimate of them. */
  fluencyComment: string;
  vocabularyComment: string;
  strengths: string[];
  /** One thing to practise next, spoken. */
  drill: string;
  cefrEstimate: string;
}

export interface AIProviderActionResult {
  ok: boolean;
  message: string;
  warning?: boolean;
  unsupported?: boolean;
}
