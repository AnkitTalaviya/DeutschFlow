/**
 * Hand-authored game material from B2.1 Kapitel 1-3.
 *
 * The Satzlücke pool is generated, because 826 gapped sentences are not
 * something to write by hand. Everything here is the opposite case: a binary
 * that only makes sense if a person decided which side each item belongs on,
 * and where a generated version would be confidently wrong.
 *
 * Same authoring pattern as src/data/games/satzbau.ts, and the same rule: the
 * data has to be right on its own, because a game gives no feedback beyond
 * correct or not.
 */

// ── Sortierduell ─────────────────────────────────────────────────────────────

/**
 * The four sorts, each a real contrast from the chapters.
 *
 * `verbstellung` is the one worth the most. Whether the verb goes to the end is
 * the single structural decision that decides if a B2 sentence is right, it is
 * what Kapitel 2 and 3 both teach, and a learner who gets it reflexive fixes a
 * whole class of errors at once rather than one word.
 */
export type SortMode = 'verbstellung' | 'partizip' | 'kasus' | 'anrede';

export interface SortItem {
  /** What flies in. */
  text: string;
  /** false = left basket, true = right basket. */
  right: boolean;
  /** Shown after answering — why this side. */
  why: string;
}

export interface SortModeSpec {
  mode: SortMode;
  /** Which chapters this contrast comes from. */
  kapitel: ('k1' | 'k2' | 'k3')[];
  titleKey: string;
  leftKey: string;
  rightKey: string;
  items: SortItem[];
}

export const SORT_MODES: SortModeSpec[] = [
  {
    mode: 'verbstellung',
    kapitel: ['k2', 'k3'],
    titleKey: 'games.sortVerbstellung',
    leftKey: 'games.sortVerbEnd',
    rightKey: 'games.sortVerbSecond',
    items: [
      // Left — subordinating: the verb goes to the end.
      { text: 'weil',            right: false, why: 'Subjunktor: „…, weil andere laut telefonieren."' },
      { text: 'da',              right: false, why: 'Subjunktor für einen bekannten Grund: „Da alle Unterlagen vorliegen, …"' },
      { text: 'wenn',            right: false, why: 'Subjunktor: „Wenn die Firma zu wenig Personal hat, …"' },
      { text: 'falls',           right: false, why: 'Subjunktor für eine weniger wahrscheinliche Bedingung.' },
      { text: 'obwohl',          right: false, why: 'Subjunktor für den Gegensatz: „Obwohl die Arbeit anstrengend ist, …"' },
      { text: 'sofern',          right: false, why: 'Subjunktor, formeller als wenn.' },
      { text: 'damit',           right: false, why: 'Subjunktor für den Zweck: „…, damit alle Bescheid wissen."' },
      { text: 'bevor',           right: false, why: 'Temporaler Subjunktor: „Bevor wir umziehen, …"' },
      { text: 'nachdem',         right: false, why: 'Temporaler Subjunktor, das Verb steht am Ende.' },
      { text: 'während',         right: false, why: 'Als Konnektor ein Subjunktor: „Während er arbeitet, …"' },
      { text: 'sodass',          right: false, why: 'Subjunktor für die Folge, Verb am Ende.' },
      { text: 'seitdem',         right: false, why: 'Temporaler Subjunktor.' },
      // Right — the main clause keeps its normal order.
      { text: 'denn',            right: true,  why: 'Position 0: der Hauptsatz bleibt unverändert. „…, denn es gibt zu wenig Personal."' },
      { text: 'deshalb',         right: true,  why: 'Adverb auf Position 1, Verb auf Position 2: „Deshalb ziehen wir um."' },
      { text: 'trotzdem',        right: true,  why: 'Adverb: „Trotzdem ist sie zufrieden."' },
      { text: 'aus diesem Grund',right: true,  why: 'Feste Wendung auf Position 1, danach das Verb.' },
      { text: 'deswegen',        right: true,  why: 'Adverb wie deshalb, Verb auf Position 2.' },
      { text: 'daher',           right: true,  why: 'Adverb, formeller als deshalb; Verb auf Position 2.' },
      { text: 'und',             right: true,  why: 'Position 0: verbindet zwei Hauptsätze, ändert nichts.' },
      { text: 'aber',            right: true,  why: 'Position 0: „…, aber sie ist anstrengend."' },
      { text: 'sondern',         right: true,  why: 'Position 0 nach einer Verneinung.' },
      { text: 'außerdem',        right: true,  why: 'Adverb auf Position 1, Verb auf Position 2.' },
      { text: 'nämlich',         right: true,  why: 'Steht auf Position 3 im Hauptsatz — nie am Anfang, nie mit Verb am Ende.' },
      { text: 'allerdings',      right: true,  why: 'Adverb: „Allerdings liegt das Haus am Stadtrand."' },
    ],
  },
  {
    mode: 'partizip',
    kapitel: ['k3'],
    titleKey: 'games.sortPartizip',
    leftKey: 'games.sortPartizip1',
    rightKey: 'games.sortPartizip2',
    items: [
      // Left — Partizip I: active, happening now.
      { text: 'die steigenden Kosten',      right: false, why: 'Partizip I: die Kosten, die steigen. Aktiv und gleichzeitig.' },
      { text: 'der zunehmende Verkehr',     right: false, why: 'Partizip I: der Verkehr, der zunimmt.' },
      { text: 'der laufende Motor',         right: false, why: 'Partizip I: der Motor, der läuft.' },
      { text: 'plaudernde Erwachsene',      right: false, why: 'Partizip I: Erwachsene, die plaudern.' },
      { text: 'eine abnehmende Tendenz',    right: false, why: 'Partizip I: eine Tendenz, die abnimmt.' },
      { text: 'das bestehende Verkehrsnetz',right: false, why: 'Partizip I: das Netz besteht selbst.' },
      { text: 'die wartenden Personen',     right: false, why: 'Partizip I: die Personen, die warten.' },
      { text: 'ein überzeugender Vorschlag',right: false, why: 'Partizip I: ein Vorschlag, der überzeugt.' },
      { text: 'die kommende Woche',         right: false, why: 'Partizip I: die Woche, die kommt.' },
      { text: 'lebende Menschen',           right: false, why: 'Partizip I: Menschen, die leben.' },
      // Right — Partizip II: something was done to it, or it is finished.
      { text: 'die festgelegten Zeiten',    right: true,  why: 'Partizip II: die Zeiten, die festgelegt wurden. Passiv.' },
      { text: 'die realisierte Idee',       right: true,  why: 'Partizip II: die Idee, die realisiert wurde.' },
      { text: 'die neu gebauten Radwege',   right: true,  why: 'Partizip II: die Radwege, die gebaut wurden.' },
      { text: 'ein viel diskutiertes Thema',right: true,  why: 'Partizip II: ein Thema, über das diskutiert wird.' },
      { text: 'die reduzierte Geschwindigkeit', right: true, why: 'Partizip II: die Geschwindigkeit wurde reduziert.' },
      { text: 'die angegebenen Zahlen',     right: true,  why: 'Partizip II: die Zahlen, die angegeben wurden.' },
      { text: 'der angekommene Zug',        right: true,  why: 'Partizip II — hier aktiv, weil ankommen das Perfekt mit sein bildet.' },
      { text: 'die gestiegenen Zahlen',     right: true,  why: 'Partizip II: steigen mit sein, also der Zug ist selbst gestiegen.' },
      { text: 'der gewachsene Verkehr',     right: true,  why: 'Partizip II: wachsen mit sein — der Verkehr ist gewachsen.' },
      { text: 'die verbesserte Verbindung', right: true,  why: 'Partizip II: die Verbindung wurde verbessert.' },
      { text: 'der gerufene Notarzt',       right: true,  why: 'Partizip II: der Notarzt wurde gerufen.' },
      { text: 'die gewonnenen Flächen',     right: true,  why: 'Partizip II: die Flächen wurden gewonnen.' },
    ],
  },
  {
    mode: 'kasus',
    kapitel: ['k3'],
    titleKey: 'games.sortKasus',
    leftKey: 'games.sortGenitiv',
    rightKey: 'games.sortDativ',
    items: [
      // Left — genitive prepositions.
      { text: 'aufgrund', right: false, why: 'Genitiv, auch beim Sprechen: aufgrund des Umzugs.' },
      { text: 'wegen',    right: false, why: 'Genitiv im geschriebenen Deutsch: wegen des Urlaubs.' },
      { text: 'dank',     right: false, why: 'Genitiv, und nur bei einem positiven Grund: dank des Teams.' },
      { text: 'trotz',    right: false, why: 'Genitiv: trotz des schlechten Wetters.' },
      { text: 'während',  right: false, why: 'Als Präposition Genitiv: während der Sitzung.' },
      { text: 'statt',    right: false, why: 'Genitiv: statt eines Anrufs.' },
      { text: 'innerhalb',right: false, why: 'Genitiv: innerhalb einer Woche.' },
      { text: 'außerhalb',right: false, why: 'Genitiv: außerhalb der Stadt.' },
      { text: 'anlässlich',right: false, why: 'Genitiv, formell: anlässlich des Jubiläums.' },
      { text: 'infolge',  right: false, why: 'Genitiv: infolge der Umstellung.' },
      // Right — dative prepositions.
      { text: 'aus',      right: true,  why: 'Dativ, und für einen inneren Grund: aus Rücksichtnahme.' },
      { text: 'bei',      right: true,  why: 'Dativ: bei der Arbeit.' },
      { text: 'mit',      right: true,  why: 'Dativ: mit dem Team.' },
      { text: 'nach',     right: true,  why: 'Dativ: nach dem Umzug.' },
      { text: 'seit',     right: true,  why: 'Dativ: seit einem Jahr.' },
      { text: 'von',      right: true,  why: 'Dativ: von den Kollegen.' },
      { text: 'zu',       right: true,  why: 'Dativ: zu einem Termin.' },
      { text: 'gegenüber',right: true,  why: 'Dativ: gegenüber dem Chef.' },
      { text: 'ab',       right: true,  why: 'Dativ: ab dem ersten Tag.' },
      { text: 'außer',    right: true,  why: 'Dativ: außer mir.' },
    ],
  },
  {
    mode: 'anrede',
    kapitel: ['k1'],
    titleKey: 'games.sortAnrede',
    leftKey: 'games.sortDu',
    rightKey: 'games.sortSie',
    items: [
      // Left — du.
      { text: 'Eine Kollegin, mit der du seit Jahren befreundet bist',  right: false, why: 'Freundschaft geht dem Arbeitsplatz vor — hier wird geduzt.' },
      { text: 'Ein Kind auf dem Spielplatz',                            right: false, why: 'Kinder werden im Deutschen immer geduzt.' },
      { text: 'Jemand in deinem Sportverein',                           right: false, why: 'Im Verein duzt man sich fast überall.' },
      { text: 'Ein Studienkollege im selben Kurs',                      right: false, why: 'Unter Studierenden ist du der Normalfall.' },
      { text: 'Deine Cousine',                                          right: false, why: 'In der Familie wird geduzt.' },
      { text: 'Ein Gast auf einer privaten Party',                      right: false, why: 'Privat und unter Gleichaltrigen: du.' },
      { text: 'Jemand, der dir das Du angeboten hat',                   right: false, why: 'Das Du wird angeboten — danach gilt es.' },
      { text: 'Andere Gäste in einem Hostel',                           right: false, why: 'Junges, informelles Umfeld: du.' },
      { text: 'Kolleginnen in einem Start-up mit Duz-Kultur',           right: false, why: 'Manche Firmen duzen im ganzen Haus.' },
      { text: 'Eine Nachbarin, die gleich alt ist und es anbietet',     right: false, why: 'Das Angebot entscheidet, nicht das Alter allein.' },
      // Right — Sie.
      { text: 'Eine Sachbearbeiterin im Bürgeramt',                     right: true,  why: 'Behörden werden gesiezt, ausnahmslos.' },
      { text: 'Deine neue Vorgesetzte am ersten Tag',                   right: true,  why: 'Erst siezen; das Du bietet die vorgesetzte Person an.' },
      { text: 'Eine Ärztin in der Sprechstunde',                        right: true,  why: 'Im medizinischen Kontext wird gesiezt.' },
      { text: 'Ein Verkäufer, den du nach dem Weg fragst',              right: true,  why: 'Fremde Erwachsene im öffentlichen Raum: Sie.' },
      { text: 'Die Eltern deiner Partnerin beim ersten Treffen',        right: true,  why: 'Erst siezen und abwarten, ob das Du kommt.' },
      { text: 'Eine ältere Nachbarin, die du kaum kennst',              right: true,  why: 'Alter und Distanz sprechen für Sie.' },
      { text: 'Ein Kunde am Telefon',                                   right: true,  why: 'Im Kundenkontakt wird gesiezt.' },
      { text: 'Die Person im Vorstellungsgespräch',                     right: true,  why: 'Bewerbungssituationen sind formell.' },
      { text: 'Eine Beamtin bei der Polizei',                           right: true,  why: 'Amtliche Situation: Sie.' },
      { text: 'Eine Dozentin in der Universität',                       right: true,  why: 'Lehrende werden von Studierenden gesiezt.' },
    ],
  },
];
