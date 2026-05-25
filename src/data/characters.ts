/**
 * Display-only character + scenario data for the Sprechen (voice conversation) tab.
 * These constants drive UI only — never used for AI prompt construction.
 * Server builds Gemini system prompts from its own trusted copy.
 */

import { colors } from '../lib/theme/tokens';

export interface CharacterDisplay {
  id:          string;
  name:        string;
  city:        string;
  age:         number;
  register:    'du' | 'Sie';
  description: string;
  color:       string;
  available:   boolean;
}

export const CHARACTERS: CharacterDisplay[] = [
  {
    id:          'lena',
    name:        'Lena',
    city:        'Berlin',
    age:         31,
    register:    'du',
    description: 'Direkt, humorvoll, liebt Kaffee und Berliner Kultur.',
    color:       colors.brand.coral,
    available:   true,
  },
  {
    id:          'max',
    name:        'Max',
    city:        'München',
    age:         42,
    register:    'Sie',
    description: 'Professionell und präzise — Formalgespräche auf höchstem Niveau.',
    color:       colors.semantic.ai,
    available:   false, // Phase 4 Slice 2
  },
  {
    id:          'sophie',
    name:        'Sophie',
    city:        'Wien',
    age:         28,
    register:    'du',
    description: 'Geduldig, warm und ermutigend — perfekt für Anfänger.',
    color:       colors.semantic.success,
    available:   false, // Phase 4 Slice 2
  },
];

export interface ScenarioDisplay {
  id:            string;
  characterId:   string;
  title:         string;
  titleDe:       string;
  description:   string;
  durationMin:   number;
  level:         string;
  targetPhrases: string[];
  available:     boolean;
}

export const SCENARIOS: ScenarioDisplay[] = [
  {
    id:          'cafe_breakfast',
    characterId: 'lena',
    title:       'Order breakfast at a café',
    titleDe:     'Frühstück bestellen',
    description: 'Practice ordering coffee and breakfast at a typical Berlin café with Lena.',
    durationMin: 5,
    level:       'A2',
    targetPhrases: [
      'Ich hätte gern / Ich möchte …',
      'Was empfehlen Sie? / Was empfiehlst du?',
      'Einmal … bitte.',
      'Darf ich die Rechnung haben?',
    ],
    available:   true,
  },
];

export function getCharacter(id: string): CharacterDisplay | undefined {
  return CHARACTERS.find(c => c.id === id);
}

export function getScenariosForCharacter(characterId: string): ScenarioDisplay[] {
  return SCENARIOS.filter(s => s.characterId === characterId);
}
