/**
 * Collocations from B2.1 Kapitel 1-3, split where German splits them: the
 * complement on one side, the verb on the other.
 *
 * Two columns rather than a memory grid — which is how the Übungsbuch sets the
 * same exercise ("Was passt? Ordnen Sie zu"), and the only layout in which a
 * five-word phrase stays readable on a phone.
 *
 * Split by hand, not by rule. "sich ehrenamtlich engagieren" cut mechanically
 * in half gives "sich" and "ehrenamtlich engagieren", which teaches nothing.
 * The useful cut leaves something meaningful on each side, and only a person
 * can see where that is.
 */
export interface PairItem {
  /** The complement — what the verb is done to, with, or for. */
  left: string;
  /** The verb, in the form the pair is learned in. */
  right: string;
  kapitel: 'k1' | 'k2' | 'k3';
  /** Shown once the pair is matched, so a lucky guess still teaches. */
  english: string;
}

export const PAIR_ITEMS: PairItem[] = [
  // Kapitel 1 — Begegnungen
  { left: 'Überwindung', right: 'kosten', kapitel: 'k1', english: 'to take an effort of will' },
  { left: 'Fuß', right: 'fassen', kapitel: 'k1', english: 'to find your feet, to settle in' },
  { left: 'ein neues Leben', right: 'aufbauen', kapitel: 'k1', english: 'to build a new life' },
  { left: 'Kontakte', right: 'knüpfen', kapitel: 'k1', english: 'to make contacts' },
  { left: 'Bescheid', right: 'geben', kapitel: 'k1', english: 'to let someone know' },
  { left: 'jdn. ernst', right: 'nehmen', kapitel: 'k1', english: 'to take someone seriously' },
  { left: 'über den Tellerrand', right: 'hinausdenken', kapitel: 'k1', english: 'to think outside the box' },
  { left: 'mit gutem Beispiel', right: 'vorangehen', kapitel: 'k1', english: 'to lead by example' },
  { left: 'ein Problem', right: 'angehen', kapitel: 'k1', english: 'to tackle a problem' },
  { left: 'in Erfüllung', right: 'gehen', kapitel: 'k1', english: 'to come true' },
  { left: 'den Weg', right: 'freigeben', kapitel: 'k1', english: 'to clear the way' },
  { left: 'das Du', right: 'anbieten', kapitel: 'k1', english: 'to offer the informal you' },
  { left: 'sich für die Umwelt', right: 'einsetzen', kapitel: 'k1', english: 'to campaign for the environment' },
  { left: 'zum Klimaschutz', right: 'beitragen', kapitel: 'k1', english: 'to contribute to climate protection' },
  { left: 'für ein Projekt', right: 'stimmen', kapitel: 'k1', english: 'to vote for a project' },
  { left: 'für seine Rechte', right: 'kämpfen', kapitel: 'k1', english: 'to fight for your rights' },
  { left: 'gut gelaunt', right: 'sein', kapitel: 'k1', english: 'to be in a good mood' },
  { left: 'auf die Aussprache', right: 'achten', kapitel: 'k1', english: 'to pay attention to pronunciation' },

  // Kapitel 2 — An die Arbeit
  { left: 'Verantwortung', right: 'übernehmen', kapitel: 'k2', english: 'to take responsibility' },
  { left: 'eine Nachricht', right: 'hinterlassen', kapitel: 'k2', english: 'to leave a message' },
  { left: 'Kontakt', right: 'aufnehmen', kapitel: 'k2', english: 'to get in touch' },
  { left: 'Interessen', right: 'vertreten', kapitel: 'k2', english: 'to represent interests' },
  { left: 'jdn. unter Druck', right: 'setzen', kapitel: 'k2', english: 'to put someone under pressure' },
  { left: 'Vokabeln auswendig', right: 'lernen', kapitel: 'k2', english: 'to learn vocabulary by heart' },
  { left: 'in der Lage', right: 'sein', kapitel: 'k2', english: 'to be able to' },
  { left: 'in einer Agentur', right: 'tätig sein', kapitel: 'k2', english: 'to work at an agency' },
  { left: 'auf dem Arbeitsmarkt', right: 'gefragt sein', kapitel: 'k2', english: 'to be in demand' },
  { left: 'sich um eine Stelle', right: 'bewerben', kapitel: 'k2', english: 'to apply for a position' },
  { left: 'für sein Fach', right: 'brennen', kapitel: 'k2', english: 'to be passionate about your subject' },
  { left: 'für ein Team', right: 'zuständig sein', kapitel: 'k2', english: 'to be responsible for a team' },
  { left: 'mit Kritik', right: 'umgehen', kapitel: 'k2', english: 'to handle criticism' },
  { left: 'auf ein Problem', right: 'aufmerksam machen', kapitel: 'k2', english: 'to draw attention to a problem' },
  { left: 'sich mit der Firma', right: 'identifizieren', kapitel: 'k2', english: 'to identify with the company' },
  { left: 'sich viel davon', right: 'erhoffen', kapitel: 'k2', english: 'to hope for a lot from it' },
  { left: 'auf ein Gespräch', right: 'vorbereitet sein', kapitel: 'k2', english: 'to be prepared for an interview' },
  { left: 'über Erfahrung', right: 'verfügen', kapitel: 'k2', english: 'to have experience at your disposal' },

  // Kapitel 3 — Alles im Wandel
  { left: 'im Stau', right: 'stehen', kapitel: 'k3', english: 'to be stuck in traffic' },
  { left: 'auf das Auto', right: 'verzichten', kapitel: 'k3', english: 'to do without the car' },
  { left: 'zur Wahl', right: 'gehen', kapitel: 'k3', english: 'to go and vote' },
  { left: 'an einer Demonstration', right: 'teilnehmen', kapitel: 'k3', english: 'to take part in a demonstration' },
  { left: 'sich ehrenamtlich', right: 'engagieren', kapitel: 'k3', english: 'to volunteer' },
  { left: 'eine Petition', right: 'unterschreiben', kapitel: 'k3', english: 'to sign a petition' },
  { left: 'auf bewussten Konsum', right: 'achten', kapitel: 'k3', english: 'to watch out for conscious consumption' },
  { left: 'an die nächsten Generationen', right: 'denken', kapitel: 'k3', english: 'to think of the next generations' },
  { left: 'sich für Politik', right: 'interessieren', kapitel: 'k3', english: 'to be interested in politics' },
  { left: 'eine Partei', right: 'wählen', kapitel: 'k3', english: 'to vote for a party' },
  { left: 'Verständnis für etwas', right: 'aufbringen', kapitel: 'k3', english: 'to muster understanding for something' },
  { left: 'einer Meinung', right: 'sein', kapitel: 'k3', english: 'to be of one mind, to agree' },
  { left: 'auf die Nerven', right: 'gehen', kapitel: 'k3', english: 'to get on someone’s nerves' },
  { left: 'um Verständnis', right: 'bitten', kapitel: 'k3', english: 'to ask for understanding' },
  { left: 'etwas zu schätzen', right: 'wissen', kapitel: 'k3', english: 'to appreciate something' },
  { left: 'Nachteile in Kauf', right: 'nehmen', kapitel: 'k3', english: 'to accept drawbacks' },
  { left: 'zur Verfügung', right: 'stehen', kapitel: 'k3', english: 'to be available' },
  { left: 'Probleme', right: 'bereiten', kapitel: 'k3', english: 'to cause problems' },
  { left: 'sich an die Umgebung', right: 'gewöhnen', kapitel: 'k3', english: 'to get used to the surroundings' },
  { left: 'sich gegen die Regelung', right: 'wehren', kapitel: 'k3', english: 'to resist the rule' },
  { left: 'sich auf die Zahlen', right: 'auswirken', kapitel: 'k3', english: 'to have an effect on the figures' },
  { left: 'von der Änderung', right: 'profitieren', kapitel: 'k3', english: 'to benefit from the change' },
];
