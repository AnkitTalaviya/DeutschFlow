/**
 * Shapes shared by the tutor's agent, routes and storage.
 *
 * Mirrored on the client in src/lib/api/tutor.ts. The one deliberate difference is
 * StoredExercise vs. the exercise the client sees: the answer stays on the server until
 * the learner has committed to one, so it cannot be read out of the network tab.
 */

export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface TutorLesson {
  id:          string;
  level:       CefrLevel;
  category:    string;
  title:       string;
  summary:     string;
  rule:        string;
  detail:      string[];
  patterns:    string[];
  comparisons: string[];
  mistakes:    Array<{ wrong: string; why: string; right: string }>;
  examples:    Array<{ de: string; gloss: string }>;
}

export type TutorToolName =
  | 'weak_topics'
  | 'find_lessons'
  | 'read_lesson'
  | 'search_vocabulary'
  | 'give_exercise'
  | 'suggest_flashcards';

export interface LessonPart {
  kind:  'lesson';
  id:    string;
  title: string;
  level: CefrLevel;
}

export interface StoredExercise {
  kind:         'exercise';
  id:           string;
  concept:      string;
  /** The lesson it practises, when the tutor read one. Lets "practise next" link back. */
  lessonId:     string | null;
  question:     string;
  options:      string[];
  correctIndex: number;
  explanation:  string;
  /** Null until answered. Written once: the first answer is the one that counts. */
  chosenIndex:  number | null;
}

export interface SuggestedCard {
  word:               string;
  article:            'der' | 'die' | 'das' | null;
  plural:             string | null;
  partOfSpeech:       string;
  translation:        string;
  example:            string;
  exampleTranslation: string;
  /** True when the learner's deck already has this word. */
  alreadySaved:       boolean;
}

export interface FlashcardsPart {
  kind:  'flashcards';
  id:    string;
  level: CefrLevel;
  cards: SuggestedCard[];
}

/** What a tool shows the learner, as opposed to the text it hands the model. */
export type StoredPart = LessonPart | StoredExercise | FlashcardsPart;

/** The exercise as the client may see it. Answer fields appear only once answered. */
export interface PublicExercise {
  kind:         'exercise';
  id:           string;
  question:     string;
  options:      string[];
  chosenIndex:  number | null;
  correctIndex: number | null;
  explanation:  string | null;
}

export type PublicPart = LessonPart | PublicExercise | FlashcardsPart;

export function toPublicPart(part: StoredPart): PublicPart {
  if (part.kind !== 'exercise') return part;
  const answered = part.chosenIndex !== null;
  return {
    kind:         'exercise',
    id:           part.id,
    question:     part.question,
    options:      part.options,
    chosenIndex:  part.chosenIndex,
    correctIndex: answered ? part.correctIndex : null,
    explanation:  answered ? part.explanation  : null,
  };
}

/** What the agent emits while it works. The route adds the envelope events. */
export type AgentEvent =
  | { type: 'step'; tool: TutorToolName }
  | { type: 'part'; part: StoredPart }
  | { type: 'text'; delta: string }
  /** The whole answer so far, when something already streamed turned out not to belong in it. */
  | { type: 'replace'; text: string };
