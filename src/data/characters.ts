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
    available:   true,
  },
  {
    id:          'sophie',
    name:        'Sophie',
    city:        'Wien',
    age:         28,
    register:    'du',
    description: 'Geduldig, warm und ermutigend — perfekt für Anfänger.',
    color:       colors.semantic.success,
    available:   true,
  },
];

export interface ScenarioDisplay {
  id:                  string;
  characterId:         string;
  title:               string;
  titleDe:             string;
  description:         string;
  durationMin:         number;
  level:               string;
  targetPhrases:       string[];
  available:           boolean;
  generatedScenarioId?: string; // set for AI-generated custom scenarios
}

export const SCENARIOS: ScenarioDisplay[] = [
  // ── Lena (Berlin, du-Form) ─────────────────────────────────────────────────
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
  {
    id:          'supermarket_lena',
    characterId: 'lena',
    title:       'Go grocery shopping',
    titleDe:     'Einkaufen im Supermarkt',
    description: 'Buy groceries at a Berlin supermarket — find items, pay, and pack your bag.',
    durationMin: 5,
    level:       'A2',
    targetPhrases: [
      'Wo finde ich …?',
      'Haben Sie … im Angebot?',
      'Bar oder mit Karte?',
      'Brauche ich eine Tüte.',
    ],
    available:   true,
  },

  // ── Max (München, Sie-Form) ────────────────────────────────────────────────
  {
    id:          'hotel_checkin',
    characterId: 'max',
    title:       'Check into a hotel',
    titleDe:     'Hotelcheck-in',
    description: 'Practice checking in at a Munich hotel — reservations, room keys, and amenities.',
    durationMin: 5,
    level:       'B1',
    targetPhrases: [
      'Ich habe eine Reservierung auf den Namen …',
      'Könnten Sie mir bitte … erklären?',
      'Um wie viel Uhr ist Frühstück?',
      'Was ist das WLAN-Passwort?',
    ],
    available:   true,
  },
  {
    id:          'office_meeting',
    characterId: 'max',
    title:       'Start a business meeting',
    titleDe:     'Geschäftstreffen beginnen',
    description: 'Introduce yourself and navigate small talk at the start of a formal meeting.',
    durationMin: 7,
    level:       'B1',
    targetPhrases: [
      'Freut mich, Sie kennenzulernen.',
      'Darf ich fragen, womit ich Ihnen behilflich sein kann?',
      'Wir haben für heute um … Uhr einen Termin vereinbart.',
      'Möchten Sie etwas trinken?',
    ],
    available:   true,
  },

  // ── Sophie (Wien, du-Form) ─────────────────────────────────────────────────
  {
    id:          'coffee_house_sophie',
    characterId: 'sophie',
    title:       'Visit a Viennese coffee house',
    titleDe:     'Im Wiener Kaffeehaus',
    description: 'Order coffee and Kuchen at a classic Viennese café — discover Austrian specialities.',
    durationMin: 5,
    level:       'A2',
    targetPhrases: [
      'Einmal Melange, bitte.',
      'Was ist der Unterschied zwischen … und …?',
      'Darf ich noch eine Portion … haben?',
      'Die Rechnung, bitte.',
    ],
    available:   true,
  },
  {
    id:          'train_station_sophie',
    characterId: 'sophie',
    title:       'Buy a train ticket',
    titleDe:     'Fahrkarte kaufen',
    description: 'Book a train journey at Vienna Hauptbahnhof — destinations, times, and seat preferences.',
    durationMin: 5,
    level:       'A2',
    targetPhrases: [
      'Einmal nach … bitte.',
      'Hin und zurück oder einfache Fahrt?',
      'Wann fährt der nächste Zug?',
      'Ich hätte gerne einen Fensterplatz.',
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
