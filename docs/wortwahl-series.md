# „Was passt?" — near-synonym series build log

Exercises where two words both mean roughly the same thing and only one goes in
the slot — with the twist that sometimes **both** fit. One task per theme, so
the pairs are met in the context they actually occur in.

## Why cloze and not more multiple-choice

The three grammar topics that host this format — `b2-meaning-differences`,
`c1-meaning-differences`, `c1-verb-noun-collocations` — are now **all at cap**
(20 MC / 20 blanks each, filled in `a912cfb`). There is no A2 or B1 topic for
word choice at all; the meaning-differences topics only start at B2.

So further items go in as Zertifikatstraining cloze tasks, which have no cap and
carry the theme in the text. Each gap still links to a meaning-differences topic
via `topicId`, so a wrong answer routes to a lesson.

`beide passen` items stay in the multiple-choice topics: that option reads
correctly as an answer to a question but would look wrong substituted into a
sentence, which is what the cloze runner does with the option you pick.

---

## Status

| Task | Theme | Level | Gaps | State |
|---|---|---|---|---|
| `cloze-a2-02` | Verwechselbare Alltagswörter | A2 | 10 | ✅ |
| `cloze-b1-04` | Umwelt & Konsum | B1 | 10 | ✅ |
| `cloze-a2-03` | Zuhause & Tagesablauf | A2 | 10 | ✅ |
| `cloze-b1-05` | Lernen & Arbeit | B1 | 10 | ✅ |
| `cloze-b1-06` | Gesundheit & Körper | B1 | 10 | ✅ |
| `cloze-b2-02` | Essen, Einladen, Gastgeben | B2 | 10 | ✅ |
| `cloze-b2-03` | Menschen & Beziehungen | B2 | 10 | ✅ |
| `cloze-c1-02` | Meinung, Zweifel, Argument | C1 | 10 | ✅ |
| `cloze-b1-07` | Reisen & Verkehr | B1 | 10 | ✅ |
| `cloze-b2-04` | Behörde & Formulare | B2 | 10 | ✅ |
| `cloze-b2-05` | Geld & Wirtschaft | B2 | 10 | ✅ |
| `cloze-b2-06` | Technik & Medien | B2 | 10 | ✅ |
| `cloze-b1-08` | Natur & Wetter | B1 | 10 | ✅ |

**Series complete — 13 Wortwahl tasks, 130 gaps, every one explained.**

---

## Pairs covered so far

Grouped by the confusion they fix, so gaps in coverage are visible.

**Wissen und Können** · kennen/wissen · können/kennen
**Position** · legen/stellen/setzen · liegen/stehen/sitzen
**Richtung** · holen/bringen/geben · mitnehmen/mitbringen
**Sprechen** · sprechen/sagen/reden/erzählen · behaupten/betonen/erwähnen
**Lernen** · lernen/studieren · üben/wiederholen · merken/erinnern
**Zeit** · dauern/brauchen · anfangen/beginnen · verbringen/vergehen
**Wohnen** · wohnen/leben · mieten/vermieten · umziehen/einziehen
**Arbeit** · verdienen/gewinnen · kündigen/entlassen · sich bewerben/anmelden
**Gesundheit** · wehtun/schmerzen · behandeln/heilen · Medikament/Medizin
**Essen** · schmecken/probieren/kosten · bestellen/reservieren · satt/voll
**Beziehung** · kennenlernen/treffen · sich streiten/diskutieren · mögen/gefallen
**Umwelt** · trennen/teilen · ändern/tauschen · sparen/abnehmen ·
verbrauchen/benutzen · vermeiden/verhindern · schützen/sichern/retten
**Meinung** · behaupten/sagen · bezweifeln/leugnen · zugeben/gestehen ·
überzeugen/überreden
**Reisen** · reisen/fahren · Fahrt/Reise · verpassen/versäumen ·
ein-/um-/aussteigen · buchen/reservieren · ankommen/erreichen ·
mitbringen/mitnehmen · unterwegs sein
**Amt** · sich anmelden/sich melden · ausfüllen/erfüllen · ankreuzen ·
vorlegen · beantragen/sich bewerben · zuständig/verantwortlich ·
Bescheid/Bescheinigung · Frist/Dauer
**Geld** · ausgeben/bezahlen · leihen/sich leihen · steigen/erhöhen ·
Rechnung/Bon · sparen/anlegen · sich lohnen · Schulden/Kosten
**Technik** · funktionieren/arbeiten · sichern/speichern · anschließen/verbinden ·
neu starten/einrichten · installieren · löschen/entfernen · bedienen/benutzen
**Natur** · anbauen/wachsen/anpflanzen · Boden/Erde · regnen (unpersönliches es) ·
heiß/warm · Grad (Singular nach Zahl) · sich abkühlen/erkälten · Klima/Wetter
**Beide passen** (in the MC topics) · anschaffen/kaufen · ausschalten/ausmachen ·
engagieren/einsetzen · protestieren/demonstrieren · verhindern/vermeiden ·
wirken/scheinen · bedeuten/heißen · Entscheidung treffen/fällen ·
Kritik üben/äußern · Maßnahmen ergreifen/treffen · holen/bringen

---

## Rules for adding to this series

- Every gap gets an explanation saying **why**, not just which. „Energie spart
  man; abnehmen heißt Gewicht verlieren" beats a tick.
- Every gap gets a `tests` label naming the pair, and a `topicId` that resolves —
  the test suite fails the build if it does not.
- The distractors must be genuinely tempting. A pair only teaches something if
  both options feel right before the explanation.
- Where both words really do work, say so in the explanation rather than
  pretending one is wrong.

---

## Related follow-up, now closed

The grammar-quiz list added in `925d805` rendered A1 as a single
undifferentiated section. Cause: the 49 A1 topics were the only level with no
`category` field at all, so they all fell into the same fallback bucket. Fixed
by giving them 15 categories — Nouns & Articles, Cases, Pronouns, Verbs:
Present Tense, Modal Verbs, Talking About the Past, Sentence Structure,
Questions, Negation, Conjunctions, Prepositions, Adjectives, Imperative &
Preferences, Numbers/Time/Dates, Useful Expressions.

Labels are English because A1/A2 grammar is taught in English (german-only plan
R2). Purely additive: `category` is a display string and nothing branches on it.
