# Zertifikatstraining — question formats

Build log for the question formats added on top of the original 49 tasks, all of
which asked their questions in exactly the same way.

Two waves so far. Wave 1: Fehler finden, Wortbank, Zuordnung, Richtig/Falsch.
Wave 2: Reihenfolge (Satzbau and text ordering) and Diktat.

---

## The problem this fixes

Sprachbausteine, Leseverstehen and Hörverstehen were all **three-option multiple
choice**, and Schreiben/Sprechen were both a self-marked checklist. Two tasks in
the same section were indistinguishable in what they asked a learner to *do*.

Multiple choice has a specific weakness: it always tells you where to look and
narrows the field to three. Real reading, real proofreading and real word choice
do neither. A learner can score well across the whole hub and still not be able
to spot their own mistake in an email.

---

## What was added

| Format | Section | Tasks | Items | Interaction |
|---|---|---|---|---|
| **Fehler finden** | Sprachbausteine | 6 (A1–C2) | 60 | Tap the one wrong word in a sentence |
| **Wortbank** | Sprachbausteine | 5 (A2–C1) | 40 | One shared word pool, more words than gaps |
| **Satzbau** | Sprachbausteine | 5 (A1–C1) | 40 | Tap sentence chunks into the right order |
| **Zuordnung** | Leseverstehen | 3 (A2–B2) | 15 | Match five people to eight short texts |
| **Reihenfolge** | Leseverstehen | 4 (A2–C1) | 12 | Order the lines of a dialogue or article |
| **Richtig/Falsch** | Lesen + Hören | 3 (A1–B1) | 18 | Judge statements, incl. „Steht nicht im Text" |
| **Diktat** | Hörverstehen | 5 (A1–C1) | 30 | Type the sentence you hear |

**31 new tasks, 215 new items.** Total task count **49 → 80**.

Satzbau and Reihenfolge share one runner (`OrderTaskPage`) and one data file;
they are the same mechanic at two granularities, and pretending otherwise would
have meant two copies of the same component.

Each format slots into the section it belongs to rather than adding a section of
its own — a Wortbank *is* Sprachbausteine, a Zuordnung *is* Leseverstehen. The
four-tab navigation and the five-section hub are unchanged.

---

## Why these four

**Fehler finden** — the only format here with no shortlist at all. Recognising
that a finished-looking sentence is wrong is a different act from choosing among
three options, and it is the one proofreading actually needs.

**Wortbank** — a shortlist can be worked gap by gap on feel; a shared pool
cannot, because every word taken is a word the other gaps can no longer have.
That forces the text to be read whole and makes the easy gaps do work on the
hard ones. The surplus words are half the design: without them the last gap is
free, and guessing gets rewarded.

**Zuordnung** — trains scanning, which nothing else in the hub touched. Every
near-miss in the data fails on exactly one detail: a price ceiling, a weekday, a
minimum age.

**Richtig/Falsch with „Steht nicht im Text"** — judging a statement false and
finding the text never addressed it are different mistakes, and only the first
is comprehension. The second is resisting the urge to fill a gap with what you
already assume. This one needed no new code: it reuses `ReadingTask` with a
`format` flag and three fixed option labels.

**Reihenfolge** — German word order is positional, and the rules that decide it
cannot be tested by choosing between three finished sentences, because the
answer is sitting there in the options. Building the order yourself is the only
honest way to ask. At text granularity the same mechanic tests cohesion instead:
the „deshalb" that cannot open a text, the pronoun that must refer back.

**Diktat** — every other listening task is answered by recognising the right
option, which gist alone can do. Writing the sentence down cannot: it needs the
article, the ending, the word order. It is the exercise that separates having
understood a sentence from having actually heard it — and it filled the section
that was thinnest.

---

## Authoring rules (enforced by `trainingTasks.test.ts`)

**Fehler finden**
- Exactly **one word** per sentence carries the `**marker**`, with no spaces
  inside it. A two-word marker renders as one chip among single words and gives
  the answer away before the sentence is read.
- The marker is detected with `includes('**')`, not `endsWith` — a marked word
  at the end of a sentence is followed by its full stop (`**trinke**.`). The
  first version anchored on the end of the token, marked nothing, and made those
  items impossible to answer. The test caught it.
- `correction` is the single word that belongs there instead, and must differ
  from the marked word.

**Wortbank**
- Every `answer` appears in `bank` exactly once; no duplicate bank words; no two
  gaps want the same word.
- `bank.length > gaps.length` — the surplus is the point.
- **No gap may start a sentence.** The bank word is inserted verbatim, so a
  sentence-initial gap would render lowercase. Two tasks had to be rewritten for
  this.

**Zuordnung**
- More texts than people, unique letters, and `X` is reserved for „kein Text
  passt" so it can never also be a text.
- At least one item must have `correctLetter: null`. A learner who has never met
  that option will invent a match rather than choose it.
- No text is the answer for two different people.

**Richtig/Falsch**
- Options are exactly `['Richtig', 'Falsch', 'Steht nicht im Text']`.
- `evidence` may be empty **only** where the answer is „Steht nicht im Text" —
  there is nothing to quote, and inventing a quote would be a lie. Every other
  evidence string must appear verbatim in the text.

**Reihenfolge / Satzbau**
- At least three parts per item, and **no two parts identical** — two identical
  parts are interchangeable, so one correct arrangement would be marked wrong.
- The shuffle is seeded from `${task.id}:${item.number}`, so parts sit in the
  same place every session. A reshuffle per render moves pieces under the
  learner's finger; a random order that happens to be correct hands over the
  answer, so the shuffle explicitly rejects the identity permutation.

**Diktat**
- 4–12 words per sentence. Longer is a typing test, not a listening test.
- Marking ignores case, punctuation, ae/oe/ue and ss; everything else counts.
  The umlaut and ß rules run *before* punctuation is stripped, so „Strasse"
  matches „Straße".

All `topicId`s across every format must resolve to a real grammar lesson; the
suite fails the build otherwise.

---

## Coverage

| | Sprachbausteine | Lesen | Hören | Schreiben | Sprechen | Total |
|---|---|---|---|---|---|---|
| **A1** | **8** | **5** | **4** | **2** | **2** | **21** |
| A2 | 6 | 4 | 2 | 1 | 1 | 14 |
| B1 | 12 | 5 | 3 | 2 | 2 | 24 |
| B2 | 9 | 3 | 2 | 1 | 1 | 16 |
| C1 | 5 | 2 | 2 | 1 | 1 | 11 |
| C2 | 2 | 1 | 1 | 1 | 1 | 6 |

**99 tasks.**

### Levelling out, A1 first

The counts above started life very uneven — B1 had 24 tasks and A1 had 9, which
is backwards: A1 is where the most learners are and where a single format is the
least forgiving.

A1 now carries **every format the hub has**. It was missing three outright —
Wortbank, Zuordnung and Reihenfolge — so those came first, then a second theme
in each format A1 already had.

Remaining, in order of how thin they are: **A2** (14), which has no Fehler
finden, Diktat or Satzbau; **C2** (6), which has none of Wortbank, Zuordnung,
Reihenfolge or Diktat; and **Schreiben/Sprechen** generally, which are one task
per level outside A1 and B1. Those last two cannot be auto-marked, so more of
them is a content decision rather than a format one.

---

## Format badges

Every task row in the hub now carries a small badge naming its format, colour-
coded per format while the sections stay colour-coded per skill. Without it the
variety is invisible: the section is named after the skill, so nothing told a
learner that two Sprachbausteine tasks want completely different things of them.

The badge key is looked up through an explicit `FORMAT_KEY` map rather than
built from the format name — `'truefalse'` capitalises to `formatTruefalse`,
which is not the key that exists.

---

## Layout note

The Wortbank docks its word pool to the bottom of the viewport, for the same
reason `ClozeTaskPage` docks its options: the text is taller than a phone
screen, and answers you have to scroll to are answers you cannot compare against
what you are reading. It matters more here, because holding the remaining words
in view *is* the exercise.
