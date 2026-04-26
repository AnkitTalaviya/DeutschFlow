import { FlashcardArticle, FlashcardGender, FlashcardPartOfSpeech, FlashcardExample } from '../types';

export interface StaticFlashcard {
  id: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  theme: string;
  word: string;
  translation: string;
  article?: FlashcardArticle;
  gender?: FlashcardGender;
  plural?: string;
  partOfSpeech: FlashcardPartOfSpeech;
  pronunciation?: string;
  examples: FlashcardExample[];
  tags?: string[];
  source: 'static';
}
