# Chapter 6 — source extraction & build log

Working document for extending Chapter 6 (*Health & Fitness* / „Bist du fit?")
from the local source pages in `src/data/flashcards/chap6/` (gitignored, never
committed).

Per `docs/german-only-plan.md` R6 the source is never named in code, data, UI or
commit messages, and it is not named here either. Nothing is copied verbatim:
the source is a **coverage checklist**, and every card, gap and task is written
fresh.

Same method as [chapter-5-extraction.md](chapter-5-extraction.md).

---

## Status

| Part | Scope | State |
|---|---|---|
| 1 | Read the source, audit against the existing deck, write this doc | ✅ done |
| 2 | Flashcards — new blocks appended to `chapter_6_health.json` | ✅ done — **160 → 354** (+194), 13 blocks |
| 3 | Übungen — Finalsätze + Verben mit Präpositionen | ✅ done — 85 items into 5 B1 topics |
| 4 | Zertifikatstraining — cloze + reading + production | ✅ done — 3 tasks, tests 195 → 201 |

---

## Audit result

The chapter's official end-of-unit Wortschatz list (three modules) is **already
almost entirely in the deck** — the same finding as Chapter 5. Present before
this pass:

- **Modul 1:** Ernährung · Abstand · zusammenstellen · qualitativ hochwertig ·
  hauptsächlich · sich etwas gönnen · ab und zu · aufgehen in · bestehen aus ·
  vergeblich · greifen zu · sich austauschen · nebensächlich
- **Modul 2:** Diagnose · Symptom · Laie · Blutdruck · verlässlich · Knochen ·
  Gelenk · registrieren · Stimmung · beeinträchtigen · die Folge sein
- **Modul 3:** Mannschaft · Wettkampf · Praxis · basieren auf · Spielregel ·
  Erlaubnis · sich verlassen auf · ankommen auf · gewinnen an · überqueren ·
  gehbehindert sein · Leistung · Ausrüstung · Turnier · Zuschauer · Tor ·
  strapazieren · sich halten an · strikt · schlagen · Absprung · Fallschirm

Only **`empfinden`** was missing from the official list.

**Conclusion:** the deck covers the word list. What it does not cover is the
chapter's own material — the body-part inventory, the doctor's and pharmacist's
dialogues, the symptom vocabulary, both grammar focuses, the presentation
phrases, the sport-achievement texts and the six body idioms.

---

## Extracted inventory — the gap

### A. Körperteile & Organe
The deck had seven body words. Missing: Herz · Hals · Zahn · Brust · Knie ·
Ohr · Lunge · Magen · Ellbogen · Schulter · Fuß · Finger · Nase · Mund · Haut ·
Gehirn · Ader · Muskel · Blut · Zunge · Zeh · Handgelenk · Wade · Leber · Niere ·
Oberkörper

### B. Beschwerden
jemandem ist schwindlig · die Übelkeit · Kreislaufprobleme · jemandem ist übel ·
einen Ausschlag haben · heiser · das Halsweh · die Rückenschmerzen · jucken ·
erkältet sein · sich den Magen verderben · die Gliederschmerzen · der Schnupfen ·
sich unwohl fühlen

### C. Beim Arzt — Kollokationen und wer was sagt
ein Rezept ausstellen · einen Verband anlegen · Fieber messen · eine
Untersuchung durchführen · ein Medikament einnehmen · den Blutdruck messen ·
eine Spritze geben · einen Zahn ziehen · an einer Allergie leiden ·
krankschreiben · „Machen Sie bitte den Oberkörper frei." · „Wo tut es Ihnen
noch weh?" · „Seit zwei Tagen fühle ich mich unwohl."

### D. In der Apotheke
das Mittel gegen … · verschreibungspflichtig · die Tropfen · pflanzlich ·
Schmerztabletten · maximal dreimal täglich · vor dem Essen einnehmen ·
einen Arzt aufsuchen · die Besserung · „Brauchen Sie sonst noch etwas?"

### E. Ernährung
die Nahrung · die Nahrungsaufnahme · deftig · leichte Kost · das Fertiggericht ·
die Rohkost · der Ernährungstrend · die Ernährungsweise · die Zutat ·
aufwändig · der Snack · am Herd stehen · zeitweise · genervt

### F. Finalsätze (Grammatik 1)
damit (verschiedene Subjekte) · um … zu (gleiches Subjekt) ·
zum + Infinitiv als Nomen (Zum Abnehmen …)
**Merke:** wollen und sollen stehen nie in Sätzen mit damit oder um … zu.

### G. Verben mit Präpositionen (Grammatik 2)
- **+ Dativ:** bestehen aus · sich bedanken bei · anfangen mit · fragen nach ·
  handeln von · überreden zu · verstehen unter · warnen vor ·
  unterscheiden zwischen · berichten von · teilnehmen an · rechnen mit
- **+ Akkusativ:** sich entscheiden für · kämpfen gegen · sich bemühen um ·
  sich ärgern über · sich freuen auf/über · sich kümmern um · sich vorbereiten auf
- **+ Dat/Akk:** arbeiten an · denken an · basieren auf · achten auf ·
  sich irren in · sich verlieben in
- **mehrere:** sprechen mit … über · sich bedanken bei … für

### H. Präpositionaladverbien
wo(r)- + Präposition für Sachen (woran, worauf, worüber, wofür, womit) ·
da(r)- + Präposition (daran, darauf, darüber, dafür, davon, darum) ·
Präposition + Fragewort/Pronomen für Personen (an wen, an ihn) ·
r wird eingefügt bei Vokal: auf → worauf/darauf ·
da(r)- steht auch vor dass-Sätzen und Infinitiv mit zu

### I. Sport & Leistung
der Kampfsport · der Gürtel · der Schiedsrichter · die Fairness · die Stufe ·
der Rollstuhl · das Handbike · Höhenmeter überwinden · die Strecke ·
zurücklegen · vollbringen · der Pokal · die Urkunde · die Medaille ·
das Begleitfahrzeug · das Etappenziel · der Verein · die Kondition ·
der Sponsor · das Wettkampfschwimmen

### J. Eine Präsentation halten
Das Thema meiner Präsentation ist … · Zuerst möchte ich über …, dann über … ·
Ich komme jetzt zum ersten Punkt · Ich möchte dazu ein Beispiel nennen ·
Ich bin der Meinung, dass … · Abschließend möchte ich noch sagen, dass … ·
Vielen Dank für Ihre Aufmerksamkeit · Gibt es Fragen?
plus: nervös · tief durchatmen · die Körpersprache · Mimik und Gestik ·
der Blickkontakt · lebensnahe Beispiele

### K. Gesundheitstexte
die Suchmaschine · die Recherche · zuordnen · fälschlicherweise · die Psyche ·
vertrauenswürdig · seriös · die Wirkung · nachweisen ·
das Herz-Kreislauf-System · die Durchblutung · anregen · zügiges Gehen ·
der Lärm · empfinden · ausgesetzt sein · Stresshormone ausschütten ·
der Herzinfarkt

### L. Redewendungen (the six body idioms)
Tomaten auf den Augen haben · keinen Finger krumm machen ·
mit einem blauen Auge davonkommen · jemandem rutscht das Herz in die Hose ·
ein langes Gesicht machen · sich an die eigene Nase fassen

### M. Was Sport bewirkt
Muskeln aufbauen · Sauerstoff aufnehmen · der Stoffwechsel wird angeregt ·
Glückshormone werden gebildet · munter · die Konzentrationsfähigkeit ·
den Blutdruck senken · Stress abbauen · das Adrenalin

---

## Note on the source file

`src/data/flashcards/chap6/*.pdf` is copyrighted third-party material kept
locally for reference. It is gitignored and must never be committed.
