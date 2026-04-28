import type { CEFRLevel } from '../types';

export interface PhrasebookEntry {
  id: string;
  german: string;
  english: string;
  level: CEFRLevel;
  pronunciation?: string;
  tags?: string[];
  example?: {
    de: string;
    en: string;
  };
}

export interface PhrasebookScenario {
  id:
    | 'greetings'
    | 'supermarket'
    | 'restaurant'
    | 'housing'
    | 'university'
    | 'doctor'
    | 'visa-office'
    | 'public-transport'
    | 'work'
    | 'emergencies';
  label: string;
  description: string;
  phrases: PhrasebookEntry[];
}

export const PHRASEBOOK_SCENARIOS: PhrasebookScenario[] = [
  {
    id: 'greetings',
    label: 'Greetings',
    description: 'Core phrases for introductions, politeness, and small talk.',
    phrases: [
      { id: 'hello', german: 'Guten Morgen.', english: 'Good morning.', level: 'A1', pronunciation: 'goo-ten mor-gen' },
      { id: 'how-are-you', german: 'Wie geht es Ihnen?', english: 'How are you?', level: 'A1', pronunciation: 'vee gayt es ee-nen' },
      { id: 'my-name', german: 'Ich heiße Ankit.', english: 'My name is Ankit.', level: 'A1', pronunciation: 'ikh HAI-seh an-kit' },
      { id: 'repeat-please', german: 'Können Sie das bitte wiederholen?', english: 'Could you repeat that, please?', level: 'A2' },
      { id: 'speak-slower', german: 'Könnten Sie bitte langsamer sprechen?', english: 'Could you speak more slowly, please?', level: 'A2' },
    ],
  },
  {
    id: 'supermarket',
    label: 'Supermarket',
    description: 'Shopping phrases for groceries, quantities, and checkout questions.',
    phrases: [
      { id: 'where-milk', german: 'Wo finde ich die Milch?', english: 'Where can I find the milk?', level: 'A1' },
      { id: 'how-much', german: 'Wie viel kostet das?', english: 'How much does that cost?', level: 'A1' },
      { id: 'pay-card', german: 'Kann ich mit Karte bezahlen?', english: 'Can I pay by card?', level: 'A1' },
      { id: 'need-bag', german: 'Ich brauche noch eine Tüte.', english: 'I still need a bag.', level: 'A2' },
      { id: 'ripe-fruit', german: 'Sind diese Avocados schon reif?', english: 'Are these avocados ripe yet?', level: 'B1' },
    ],
  },
  {
    id: 'restaurant',
    label: 'Restaurant',
    description: 'Ordering, dietary requests, reservations, and paying naturally.',
    phrases: [
      { id: 'table-two', german: 'Wir hätten gern einen Tisch für zwei.', english: 'We would like a table for two.', level: 'A1' },
      { id: 'recommendation', german: 'Was empfehlen Sie heute?', english: 'What do you recommend today?', level: 'A2' },
      { id: 'without-meat', german: 'Gibt es das auch ohne Fleisch?', english: 'Is that available without meat?', level: 'A2' },
      { id: 'bill-please', german: 'Die Rechnung, bitte.', english: 'The bill, please.', level: 'A1' },
      { id: 'separate-bill', german: 'Könnten wir getrennt bezahlen?', english: 'Could we pay separately?', level: 'B1' },
    ],
  },
  {
    id: 'housing',
    label: 'Housing',
    description: 'Apartment viewings, repairs, neighbors, and landlord communication.',
    phrases: [
      { id: 'is-available', german: 'Ist die Wohnung noch frei?', english: 'Is the apartment still available?', level: 'A2' },
      { id: 'warm-rent', german: 'Wie hoch ist die Warmmiete?', english: 'How high is the warm rent?', level: 'B1' },
      { id: 'heating-broken', german: 'Die Heizung funktioniert nicht richtig.', english: 'The heating is not working properly.', level: 'B1' },
      { id: 'register-address', german: 'Ich muss meine Adresse anmelden.', english: 'I need to register my address.', level: 'A2' },
      { id: 'move-in-date', german: 'Ab wann könnte ich einziehen?', english: 'From when could I move in?', level: 'A2' },
    ],
  },
  {
    id: 'university',
    label: 'University',
    description: 'Campus, enrollment, office hours, coursework, and academic coordination.',
    phrases: [
      { id: 'where-office', german: 'Wo ist das Studierendensekretariat?', english: 'Where is the student office?', level: 'A2' },
      { id: 'office-hours', german: 'Wann haben Sie Sprechstunde?', english: 'When are your office hours?', level: 'B1' },
      { id: 'deadline', german: 'Bis wann muss ich das abgeben?', english: 'By when do I need to submit that?', level: 'A2' },
      { id: 'course-registration', german: 'Ich möchte mich für den Kurs anmelden.', english: 'I would like to register for the course.', level: 'A2' },
      { id: 'need-extension', german: 'Könnte ich eine Fristverlängerung bekommen?', english: 'Could I get an extension?', level: 'B2' },
    ],
  },
  {
    id: 'doctor',
    label: 'Doctor',
    description: 'Symptoms, appointments, medication, and asking for clarification.',
    phrases: [
      { id: 'need-appointment', german: 'Ich brauche einen Termin.', english: 'I need an appointment.', level: 'A1' },
      { id: 'have-pain', german: 'Ich habe seit gestern Schmerzen.', english: 'I have had pain since yesterday.', level: 'A2' },
      { id: 'taking-medicine', german: 'Ich nehme schon Medikamente dagegen.', english: 'I am already taking medication for it.', level: 'B1' },
      { id: 'allergic', german: 'Ich bin gegen Penicillin allergisch.', english: 'I am allergic to penicillin.', level: 'B1' },
      { id: 'sick-note', german: 'Könnten Sie mir eine Krankschreibung ausstellen?', english: 'Could you issue me a sick note?', level: 'B1' },
    ],
  },
  {
    id: 'visa-office',
    label: 'Visa Office',
    description: 'Appointments, documents, forms, permits, and bureaucratic follow-up.',
    phrases: [
      { id: 'appointment-confirmed', german: 'Ich habe heute einen Termin.', english: 'I have an appointment today.', level: 'A2' },
      { id: 'missing-document', german: 'Welches Dokument fehlt noch?', english: 'Which document is still missing?', level: 'B1' },
      { id: 'residence-permit', german: 'Ich möchte meinen Aufenthaltstitel verlängern.', english: 'I would like to extend my residence permit.', level: 'B1' },
      { id: 'processing-time', german: 'Wie lange dauert die Bearbeitung ungefähr?', english: 'How long does the processing take approximately?', level: 'B1' },
      { id: 'need-translation', german: 'Muss das Dokument übersetzt werden?', english: 'Does the document need to be translated?', level: 'A2' },
    ],
  },
  {
    id: 'public-transport',
    label: 'Public Transport',
    description: 'Asking for directions, delays, tickets, and transfers.',
    phrases: [
      { id: 'which-platform', german: 'Von welchem Gleis fährt der Zug ab?', english: 'From which platform does the train depart?', level: 'A2' },
      { id: 'ticket-to', german: 'Ich brauche ein Ticket nach Berlin.', english: 'I need a ticket to Berlin.', level: 'A1' },
      { id: 'delay', german: 'Hat der Zug Verspätung?', english: 'Is the train delayed?', level: 'A2' },
      { id: 'change-trains', german: 'Muss ich in Hannover umsteigen?', english: 'Do I need to change trains in Hanover?', level: 'B1' },
      { id: 'where-exit', german: 'Wo ist der Ausgang zur U-Bahn?', english: 'Where is the exit to the subway?', level: 'A1' },
    ],
  },
  {
    id: 'work',
    label: 'Work',
    description: 'Meetings, feedback, deadlines, collaboration, and office communication.',
    phrases: [
      { id: 'join-meeting', german: 'Ich komme gleich ins Meeting.', english: 'I am joining the meeting shortly.', level: 'A2' },
      { id: 'need-more-time', german: 'Ich brauche dafür noch etwas mehr Zeit.', english: 'I need a little more time for that.', level: 'B1' },
      { id: 'status-update', german: 'Hier ist ein kurzes Update zum aktuellen Stand.', english: 'Here is a short update on the current status.', level: 'B1' },
      { id: 'clarify-priority', german: 'Können wir die Prioritäten kurz abstimmen?', english: 'Can we quickly align on the priorities?', level: 'B2' },
      { id: 'share-doc', german: 'Ich schicke Ihnen das Dokument gleich zu.', english: 'I will send you the document right away.', level: 'A2' },
    ],
  },
  {
    id: 'emergencies',
    label: 'Emergencies',
    description: 'Urgent phrases for safety, health, and asking for help fast.',
    phrases: [
      { id: 'need-help', german: 'Bitte helfen Sie mir.', english: 'Please help me.', level: 'A1' },
      { id: 'call-ambulance', german: 'Rufen Sie bitte einen Krankenwagen.', english: 'Please call an ambulance.', level: 'A2' },
      { id: 'lost-passport', german: 'Ich habe meinen Pass verloren.', english: 'I lost my passport.', level: 'A2' },
      { id: 'wallet-stolen', german: 'Meine Geldbörse wurde gestohlen.', english: 'My wallet was stolen.', level: 'B1' },
      { id: 'where-police', german: 'Wo ist die nächste Polizeistation?', english: 'Where is the nearest police station?', level: 'A2' },
    ],
  },
];
