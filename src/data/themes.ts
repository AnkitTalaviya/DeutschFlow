export type ThemeCategory = 'letters' | 'core' | 'life' | 'work' | 'specialized' | 'topics' | 'chapters';

export interface ThemeOption {
  id: string;
  label: string;
  description: string;
  category: ThemeCategory;
  /** True when a bundled, ready-to-study static deck exists (no AI needed). */
  curated?: boolean;
}

export interface ThemeCategoryMeta {
  id: ThemeCategory;
  label: string;
  /** lucide icon key, resolved in the picker component. */
  icon: 'letters' | 'core' | 'life' | 'work' | 'specialized' | 'topics' | 'chapters';
  order: number;
}

// Display order + labels for the grouped theme picker.
export const THEME_CATEGORIES: ThemeCategoryMeta[] = [
  { id: 'letters',     label: 'A–Z Word Lists',    icon: 'letters',     order: 0 },
  { id: 'core',        label: 'Core & Grammar',    icon: 'core',        order: 1 },
  { id: 'life',        label: 'Everyday Life',      icon: 'life',        order: 2 },
  { id: 'work',        label: 'Work & Career',      icon: 'work',        order: 3 },
  { id: 'specialized', label: 'Advanced & Society', icon: 'specialized', order: 4 },
  { id: 'topics',      label: 'Vocabulary Topics',  icon: 'topics',      order: 5 },
  { id: 'chapters',    label: 'Guided Chapters',    icon: 'chapters',    order: 6 },
];

export const FLASHCARD_THEMES: ThemeOption[] = [
  // ── Core & grammar ──
  { id: 'idiomatic-expressions', label: 'Idiomatic Expressions', description: 'Common German idioms for natural, fluent speech (B2).', category: 'core', curated: true },
  // Sibling of the idioms deck, and deliberately separate from it. An idiom is
  // a picture you cannot take literally (jemandem die Daumen drücken); these are
  // adverbs and bare preposition+noun groups that carry no picture at all — you
  // simply cannot derive that "by accident" is aus Versehen and never mit.
  { id: 'fixed-expressions', label: 'Fixed Expressions (Feste Wendungen)', description: 'The adverbial expressions that make German sound German — mit Absicht vs. aus Versehen, durch Zufall, durch und durch, im Allgemeinen, im Grunde, zunächst … letztendlich. Grouped into ten families, each opening with its rule card (A2–C1).', category: 'core', curated: true },
  { id: 'separable-verbs', label: 'Separable Verbs', description: 'Complex separable-prefix verbs for work and academia (B2).', category: 'core', curated: true },
  { id: 'verb-prefixes', label: 'Verb Prefixes (Vorsilben)', description: 'Learn prefix verbs as families and opposites — aufmachen/zumachen, anmachen/ausmachen — plus what each prefix means (A1–B2).', category: 'core', curated: true },
  // One prefix in depth, where verb-prefixes covers many in breadth. Every card
  // shows how away/off/down turns into the meaning, so the prefix does the work.
  { id: 'prefix-ab', label: 'The Prefix ab- (away · off · down)', description: 'Every ab- word hides one picture: something comes off, goes away or goes down. Each card splits the word (ab + root) and shows how that turns into the meaning — abbestellen, abschreiben, abnehmen (A1–C2).', category: 'core', curated: true },
  { id: 'confusable-words', label: 'Confusable Words (Verwechslungsgefahr)', description: 'Word pairs that look or sound almost identical — schon/schön, Staat/Stadt, lösen/löschen, der See/die See (A1–C1).', category: 'core', curated: true },
  // Reference deck, not a drill: choosing ihn or ihm is a decision, and a card
  // cannot test a decision. The practice lives in the B1 grammar topic
  // "Das richtige Pronomen wählen" (b1-pronomen-sicher-waehlen).
  { id: 'pronouns', label: 'Pronouns at a Glance (Pronomen)', description: 'Personal, possessive and reflexive pronouns in one place — plus where English misleads you: her is three German words. For drills, see the grammar topic “Das richtige Pronomen wählen” (A1–B2).', category: 'core', curated: true },
  { id: 'verb-prepositions', label: 'Verb + Preposition (Rektion)', description: 'Which verb takes which preposition and which case — grouped by preposition so each group is one thing to remember (A2–C1).', category: 'core', curated: true },
  { id: 'vocab-upgrade', label: 'Vocabulary Upgrade (Wortschatz aufwerten)', description: 'The word you know beside the precise one an examiner waits for — A2 zeigen → B2 vorführen, each shown in the same sentence twice (B1–C1).', category: 'core', curated: true },
  // One deck per article rather than one per ending: ~30 suffix decks would bury
  // the picker. Inside each deck the endings are contiguous families, each
  // opening with its rule card — and every card in a deck is the same colour,
  // because the renderer tints by article.
  { id: 'endungen-der', label: 'Noun Endings: der (Endungen)', description: 'The endings that are always masculine — der -er, -ling, -ismus, -ant/-ent, -or, -eur, -ich/-ig, -us, -en, -at/-är, plus days, months and weather. Rule card first, then the words. Drills: the grammar topic “Den Artikel am Wortende erkennen” (A1–B2).', category: 'core', curated: true },
  { id: 'endungen-die', label: 'Noun Endings: die (Endungen)', description: 'The endings that are always feminine — die -ung, -heit, -keit, -schaft, -ion, -tät, -ie, -ik, -ur, -anz/-enz, -ei, -in, -e, -age, -ade/-ette/-üre. Fifteen families, rule card first. Drills: the grammar topic “Den Artikel am Wortende erkennen” (A1–B2).', category: 'core', curated: true },
  { id: 'endungen-das', label: 'Noun Endings: das (Endungen)', description: 'The endings that are always neuter — das -chen, -lein, -ment, -um, -tum, -nis, -ma, Ge-, -zeug, -at, -tel, -o, and any verb used as a noun. Rule card first, exceptions named. Drills: the grammar topic “Den Artikel am Wortende erkennen” (A1–B2).', category: 'core', curated: true },
  { id: 'endungen-ausnahmen', label: 'Noun Endings: the Exceptions (Ausnahmen)', description: 'Every word that breaks an ending rule, grouped by the rule it breaks — die Mutter, das Abitur, die Firma — plus the traps where the ending was never a suffix (der Kuchen, der Sprung) and the one ending with no rule at all, -el (A2–B2).', category: 'core', curated: true },
  { id: 'wortfamilien', label: 'Word Families: Verb → Noun (Wortfamilien)', description: 'One verb, the noun built from it, and the pattern that joins them — leisten → die Leistung, lehren → der Lehrer, beginnen → der Beginn. Eight derivation families, rule card first, verb and noun each in a sentence of their own (A1–B2).', category: 'core', curated: true },
  { id: 'wortbausteine', label: 'Word Building: What Each Ending Means (Wortbausteine)', description: 'Not which article an ending takes, but what the ending is FOR — -ung eats a verb and gives the action, -heit eats an adjective and gives the quality, -chen makes things small and neuter even when they are girls. Thirteen building blocks, each opening with its job. Drills the grammar topic „Warum Nomen so enden, wie sie enden“ (A1–B2).', category: 'core', curated: true },
  { id: 'rhetoric-argumentation', label: 'Rhetoric & Argumentation', description: 'Opinions, arguments, agreement, and structuring ideas (B2).', category: 'core', curated: true },
  { id: 'formal-informal-address', label: 'Formal & Informal Address', description: 'Register, salutations, polite requests, and etiquette (B2).', category: 'core', curated: true },

  // ── Everyday life ──
  { id: 'wie-wir-wohnen', label: 'Wie wir wohnen', description: 'How we live: moving, tenancy, Hausordnung, the building, WG life, rooms, furniture & utilities (A1–B2).', category: 'life', curated: true },
  { id: 'emotions-psychology', label: 'Emotions & Psychology', description: 'Moods, feelings, mental states, and mental health (B2).', category: 'life', curated: true },
  { id: 'health-medicine', label: 'Health & Medicine', description: 'Illness, treatment, healthcare, and public health (B2).', category: 'life', curated: true },
  { id: 'culture-arts-entertainment', label: 'Culture, Arts & Entertainment', description: 'Theatre, film, music, literature, and media (B2).', category: 'life', curated: true },
  { id: 'social-media-internet', label: 'Social Media & Internet', description: 'Platforms, digital behaviour, and online media (B2).', category: 'life', curated: true },
  { id: 'consumer-culture-advertising', label: 'Consumer Culture & Advertising', description: 'Shopping, marketing, brands, and consumer behaviour (B2).', category: 'life', curated: true },
  { id: 'infrastructure-urban-life', label: 'Infrastructure & Urban Life', description: 'Cities, housing, transport, and urban planning (B2).', category: 'life', curated: true },

  // ── Work & career ──
  { id: 'workplace-business', label: 'Workplace & Business', description: 'Contracts, roles, pay, corporate structures, and workplace dynamics (B2).', category: 'work', curated: true },
  { id: 'professional-communication', label: 'Professional Communication', description: 'Meetings, emails, coordination, and workplace language (B2).', category: 'work', curated: true },

  // ── Advanced & society ──
  { id: 'academic-higher-education', label: 'Academic & Higher Education', description: 'University life, research, enrolment, and formal academic language (B2).', category: 'specialized', curated: true },
  { id: 'law-justice', label: 'Law & Justice', description: 'Courts, trials, crimes, verdicts, and rights (B2).', category: 'specialized', curated: true },
  { id: 'government-politics', label: 'Government & Politics', description: 'Institutions, elections, laws, and political discourse (B2).', category: 'specialized', curated: true },
  { id: 'politics-international-relations', label: 'Politics & International Relations', description: 'Institutions, diplomacy, treaties, and world affairs (B2).', category: 'specialized', curated: true },
  { id: 'science-technology', label: 'Science & Technology', description: 'Research, data, devices, AI, and innovation (B2).', category: 'specialized', curated: true },
  { id: 'economics-finance', label: 'Economics & Finance', description: 'Markets, money, banking, and financial decisions (B2).', category: 'specialized', curated: true },
  { id: 'ethics-society', label: 'Ethics & Society', description: 'Morals, justice, values, and social issues (B2).', category: 'specialized', curated: true },
  { id: 'global-issues-sustainability', label: 'Global Issues & Sustainability', description: 'Climate, environment, and global challenges (B2).', category: 'specialized', curated: true },

  // ── A–Z word lists (DTZ Wortliste) ──
  { id: 'german-words-a', label: 'German Words: A', description: 'All A-words from the DTZ list, with verb tenses & plurals (A2–B1).', category: 'letters', curated: true },
  { id: 'german-words-b', label: 'German Words: B', description: 'All B-words from the DTZ list, with verb tenses & plurals (A2–B1).', category: 'letters', curated: true },
  { id: 'german-words-c', label: 'German Words: C', description: 'All C-words from the DTZ list (mostly loanwords), with plurals (A2–B1).', category: 'letters', curated: true },
  { id: 'german-words-d', label: 'German Words: D', description: 'D-words from the DTZ list plus common everyday D-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-e', label: 'German Words: E', description: 'E-words from the DTZ list plus common everyday E-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-f', label: 'German Words: F', description: 'F-words from the DTZ list plus common everyday F-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-g', label: 'German Words: G', description: 'G-words from the DTZ list plus common everyday G-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-h', label: 'German Words: H', description: 'H-words from the DTZ list plus common everyday H-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-i', label: 'German Words: I', description: 'I-words from the DTZ list plus common everyday I-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-j', label: 'German Words: J', description: 'J-words from the DTZ list plus common everyday J-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-k', label: 'German Words: K', description: 'K-words from the DTZ list plus common everyday K-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-l', label: 'German Words: L', description: 'L-words from the DTZ list plus common everyday L-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-m', label: 'German Words: M', description: 'M-words from the DTZ list plus common everyday M-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-n', label: 'German Words: N', description: 'N-words from the DTZ list plus common everyday N-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-o', label: 'German Words: O', description: 'O-words from the DTZ list plus common everyday O-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-p', label: 'German Words: P', description: 'P-words from the DTZ list plus common everyday P-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-q', label: 'German Words: Q', description: 'Q-words from the DTZ list plus common everyday Q-words, with plurals & examples.', category: 'letters', curated: true },
  { id: 'german-words-r', label: 'German Words: R', description: 'R-words from the DTZ list plus common everyday R-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-s', label: 'German Words: S', description: 'S-words from the DTZ list plus common everyday S-words — the largest letter, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-t', label: 'German Words: T', description: 'T-words from the DTZ list plus common everyday T-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-u', label: 'German Words: U', description: 'U-words from the DTZ list plus common everyday U-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-v', label: 'German Words: V', description: 'V-words from the DTZ list plus common everyday V-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-w', label: 'German Words: W', description: 'W-words from the DTZ list plus common everyday W-words, with tenses & plurals.', category: 'letters', curated: true },
  { id: 'german-words-x', label: 'German Words: X', description: 'The handful of everyday German X-words (mostly loanwords), with plurals & examples.', category: 'letters', curated: true },
  { id: 'german-words-y', label: 'German Words: Y', description: 'The handful of everyday German Y-words (mostly loanwords), with plurals & examples.', category: 'letters', curated: true },
  { id: 'german-words-z', label: 'German Words: Z', description: 'Z-words from the DTZ list plus common everyday Z-words — the final letter, with tenses & plurals.', category: 'letters', curated: true },

  // ── Vocabulary topics (everyday German, grouped by topic) ──
  { id: 'tv-film-music', label: 'TV, Films & Music', description: 'TV, films, music, theatre & reading — Foundation (A2) + Higher (B1), with tenses & plurals.', category: 'topics', curated: true },
  { id: 'sport-healthy-lifestyle', label: 'Sport & Healthy Lifestyle', description: 'Body, sports & outdoor pursuits, health, illness & the doctor — A2 + B1, with tenses & plurals.', category: 'topics', curated: true },
  { id: 'food-drink', label: 'Food & Drink', description: 'Meals & eating out, tableware, drinks, fruit, veg, meat & fish, packaging — A2 + B1, with tenses & plurals.', category: 'topics', curated: true },
  { id: 'holidays-exchanges', label: 'Holidays & Exchanges', description: 'Travel & accommodation, the weather, the coast, camping & documents — A2 + B1, with tenses & plurals.', category: 'topics', curated: true },
  { id: 'socialising-festivals', label: 'Socialising, Occasions & Festivals', description: 'Going out, shopping, festivals (Weihnachten, Ostern, Karneval) & going online — A2 + B1, with tenses & plurals.', category: 'topics', curated: true },
  { id: 'work-future-jobs', label: 'Work, Future Study & Jobs', description: 'The office, money & pay, jobs & professions, and applying for work (CV, interview) — A2 + B1, with tenses & plurals.', category: 'topics', curated: true },
  { id: 'school-life', label: 'School Life', description: 'Lessons & school activities, the building, stationery, subjects & types of school, exams & reports — A2 + B1, with tenses & plurals.', category: 'topics', curated: true },
  { id: 'environment-society', label: 'Environment, Culture & Social Issues', description: 'Pollution & recycling, nature, the town & directions, crime & the law, cars & government — A2 + B1, with tenses & plurals.', category: 'topics', curated: true },
  { id: 'local-area', label: 'Local Area & Getting Around', description: 'Countryside, shops & town facilities, cars, trains, planes & boats, and directions — A2 + B1, with tenses & plurals.', category: 'topics', curated: true },
  { id: 'general-everyday', label: 'General & Everyday Words', description: 'Time & sequence words, connectors & question words, modal & common verbs, greetings & quantities — A2 + B1.', category: 'topics', curated: true },
  { id: 'home-life', label: 'Home Life, Friends & Relationships', description: 'Daily routine & chores, describing people, clothes, the house & furniture, family & friends, pets, materials & colours — A2 + B1.', category: 'topics', curated: true },
  { id: 'talking-about-the-past', label: 'Talking About the Past', description: 'Openers for telling a story (Früher …, Als ich Kind war …), time & memory words, verbs for remembering, and Geschichte vocabulary incl. Mauerfall & Wiedervereinigung — A2–C1.', category: 'topics', curated: true },
  { id: 'restaurant-booking-to-bill', label: 'Restaurant — Booking to Bill', description: 'A whole restaurant visit from every side: booking, ordering, complaining, paying & tipping — plus what the waiter says back, and the staff and owner vocabulary behind it. Then a whole café shift from behind the counter: the apron, the espresso machine part by part, steaming and grinding, cleaning as you go, cashing up and locking the door. A1–C1.', category: 'topics', curated: true },
  { id: 'finding-a-job', label: 'Finding a Job — Ad to Contract', description: 'The whole hunt from both sides of the desk: reading the advert, Anschreiben & Lebenslauf, the interview questions and your answers, salary, the offer, the contract — plus Anerkennung, Arbeitserlaubnis & Zeugnissprache. A1–C1.', category: 'topics', curated: true },
  { id: 'it-jobmesse-pitch', label: 'IT Careers Fair — Pitch Yourself', description: 'Ninety seconds at a stand as a computer-science student a year from finishing: the pitch in six moves, your degree & tech stack, an experience story that ends in a number, what the recruiter says back, and the follow-up mail. A1–C1.', category: 'topics', curated: true },
  { id: 'precision-synonyms', label: 'Say It Better — Beyond machen & gut', description: 'Stop saying machen for everything: eine Entscheidung treffen, einen Fehler begehen, Maßnahmen ergreifen — plus replacements for sagen, gehen, gut and sehr, and a German-definition block. A2–C1.', category: 'topics', curated: true },
  { id: 'am-telefon', label: 'Am Telefon — Calls in German', description: 'A whole phone call from both sides: answering, being put through, „nicht am Platz", taking messages, the German spelling alphabet, bad lines, voicemail — and Auf Wiederhören. A1–B2.', category: 'topics', curated: true },
  { id: 'beim-amt', label: 'Beim Amt — German Bureaucracy', description: 'The procedure, not just the nouns: Termin, Anmeldung, Formulare, Unterlagen, Antrag, Fristen, Bescheid und Widerspruch — plus decoding Amtsdeutsch and what the clerk says. A1–C1.', category: 'topics', curated: true },
  { id: 'bank-versicherung', label: 'Bank & Versicherung', description: 'Konto eröffnen, Überweisung & Lastschrift, Dispo & Schufa, Karte sperren — plus gesetzlich vs. privat versichert, Schadensfall, Selbstbeteiligung und fristgerecht kündigen. A2–C1.', category: 'topics', curated: true },
  { id: 'zahlen-sagen', label: 'Zahlen laut sagen — Numbers by Ear', description: 'The numbers you can read but not hear: zweiundvierzig, 3,5 = drei Komma fünf, €4,99 = vier neunundneunzig, phone numbers in pairs — and halb drei = 2:30. A1–C1.', category: 'topics', curated: true },
  { id: 'notfall', label: 'Notfall & Erste Hilfe', description: '112, 110 und 116 117 — was der Notruf fragt, Verletzungen beschreiben, Erste-Hilfe-Wortschatz, Notaufnahme, Hilfe rufen, Wasserschaden und Diebstahl melden. A1–C1.', category: 'topics', curated: true },
  { id: 'auto-verkehr', label: 'Auto & Verkehr', description: 'Führerschein umschreiben, Gebrauchtwagen & Zulassung, TÜV, Werkstatt & Kostenvoranschlag, Panne, Parkscheibe, rechts vor links, Bußgeld & Punkte in Flensburg, Verkehrskontrolle. A2–C1.', category: 'topics', curated: true },
  { id: 'handwerker', label: 'Handwerker & Reparatur', description: 'Mangel melden, Wasserschaden, Heizung & Sicherung, welcher Handwerker, Termin im Zeitfenster, Kostenvoranschlag & Anfahrtspauschale — plus Mietminderung, Schimmel und Übergabeprotokoll. A2–C1.', category: 'topics', curated: true },
  { id: 'praesentation-meinung', label: 'Präsentation & Meinung — Redemittel', description: 'The sentence starters that carry a talk: saying what you think, agreeing & disagreeing, giving examples, weighing Vor- gegen Nachteile, comparing, criticising fairly — plus Einleitung/Hauptteil/Schluss, handling questions, describing a chart and Lampenfieber. A2–C1.', category: 'topics', curated: true },
  { id: 'eltern-schule', label: 'Eltern & Schule', description: 'School and childcare from the parent’s side: Kita-Platz & Eingewöhnung, Einschulung, Schultypen & Empfehlung, Elternabend, krankmelden, Noten & Zeugnis, Kindergeld & Elternzeit. A2–C1.', category: 'topics', curated: true },

  // ── Guided chapters (a step-by-step B1+ course; each chapter pairs with a grammar quiz) ──
  { id: 'chapter-1', label: 'Chapter 1 · Time & Everyday Life', description: 'Time & everyday life: past/present/future, chronotypes, work & appointments, time adverbs & routine verbs — B1 (with A2 basics & some B2). Grammar focus: the past tenses.', category: 'chapters', curated: true },
  { id: 'chapter-2', label: 'Chapter 2 · Learning & the Mind', description: 'Learning, memory & knowledge — full A1→C2: school & studying, memory & skills, opinions & research, cognition & lifelong learning. Grammar focus: infinitive with/without zu + modal verbs.', category: 'chapters', curated: true },
  { id: 'chapter-3', label: 'Chapter 3 · Living & Homes', description: 'Living & homes — full A1→C2: rooms & furniture, moving, renting & the tenancy contract, tidying & DIY, the housing market. Grammar focus: two-way prepositions & adjective endings.', category: 'chapters', curated: true },
  { id: 'chapter-4', label: 'Chapter 4 · The World of Work', description: 'The world of work — full A1→C2: jobs & the office, applications & interviews, the contract, careers & promotion, the labour market. Grammar focus: the genitive + causal/concessive/consecutive clauses.', category: 'chapters', curated: true },
  { id: 'chapter-5', label: 'Chapter 5 · What We Buy', description: 'What we buy — full A1→C2: shopping & paying, advertising & brands, borrowing & the sharing economy, complaints & returns, sustainable consumption. Grammar focus: the passive + temporal prepositions.', category: 'chapters', curated: true },
  { id: 'chapter-6', label: 'Chapter 6 · Health & Fitness', description: 'Health & fitness — full A1→C2: the body, illness & the doctor, the pharmacy, food & nutrition, sport & relaxation, prevention. Grammar focus: final clauses (damit/um…zu) + verbs with prepositions.', category: 'chapters', curated: true },
  { id: 'chapter-7', label: 'Chapter 7 · Living Together', description: 'Living together — full A1→C2: friends & relationships, community & clubs, values, respect & tolerance, conflict, integration & diversity. Grammar focus: relative clauses + temporal subordinate clauses.', category: 'chapters', curated: true },
  { id: 'chapter-8', label: 'Chapter 8 · Nature & Environment', description: 'Nature & the environment — full A1→C2: the natural world, waste & recycling, climate change & energy, sustainable fashion, the climate debate. Grammar focus: Konjunktiv II + relative clauses with was/wo.', category: 'chapters', curated: true },
  { id: 'b21-ch1', label: 'Begegnungen — Arriving, Prejudice & Society', description: 'Kapitel 1 in full — Kursbuch and Übungsbuch together, in the order the book teaches it: Ankommen, Typisch?, Für die Gesellschaft, Eine seltsame Begegnung, plus duzen/siezen and the negation vocabulary. The official Wortschatz list is tagged (B1–C1).', category: 'chapters', curated: true },
  { id: 'b21-ch2', label: 'An die Arbeit — Jobs, Applications & Interviews', description: 'Kapitel 2 in full — Kursbuch and Übungsbuch together, in the order the book teaches it: Jobs für morgen, Sie suchen mich!, Arbeiten ohne Führungskraft, Ein Vorstellungsgespräch, plus telephoning at work, the trade-union portrait and the actor interview. The official Wortschatz list is tagged (B1–C1).', category: 'chapters', curated: true },
  { id: 'b21-ch3', label: 'Alles im Wandel — Transport, Politics & Change', description: 'Kapitel 3 in full — Kursbuch and Übungsbuch together, in the order the book teaches it: Neue Verkehrskonzepte, Politisch aktiv, Wir müssen etwas ändern, Wie flexibel ist der Mensch?, plus describing charts and change at work, the science-prize portrait and the Gendern video. The official Wortschatz list is tagged (B1–C1).', category: 'chapters', curated: true },
];

export const FLASHCARD_THEME_LABELS = FLASHCARD_THEMES.map((theme) => theme.label);

/** Returns the capital letter for an A–Z word-list theme, or null otherwise. */
export function getThemeLetter(theme: ThemeOption): string | null {
  const m = theme.id.match(/^german-words-([a-z])$/);
  return m ? m[1].toUpperCase() : null;
}
