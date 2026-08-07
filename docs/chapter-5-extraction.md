# Chapter 5 — source extraction & build log

Working document for extending Chapter 5 (*What We Buy* / „Was wir brauchen …")
from the local source pages in `src/data/flashcards/chap5/` (gitignored, never
committed — see the note at the bottom).

Per `docs/german-only-plan.md` R6 the source is never named in code, data, UI or
commit messages, and it is not named here either. Nothing is copied verbatim:
the source is used as a **coverage checklist**, and every card, gap and task is
written fresh.

---

## Status

| Part | Scope | State |
|---|---|---|
| 1 | Read both source PDFs, audit against the existing deck, write this doc | ✅ done |
| 2 | Flashcards — new blocks appended to `chapter_5_buy.json` | ✅ done — **288 → 434** (+146), blocks A–M all built |
| 4 | Zertifikatstraining — cloze + reading + production on this theme | ✅ done — 3 tasks, tests 61 → 67 |
| 3 | Übungen — grammar practice for the chapter's two focuses | ✅ done — 85 items into 5 B1 topics |
| 5 | Validate (tsc, vitest, build) and commit | ✅ per part |

Update this table as parts land. Each part is committed separately.

---

## Audit result — what the deck already had

The chapter's official end-of-unit Wortschatz list (three modules) is **already
fully present** in `chapter_5_buy.json`. All of the following were in the deck
before this pass, and none of them need re-adding:

- **Modul 1:** tauschen · teilen · leihen · boomen · Trend · Werkzeug ·
  praktizieren · schonen · kostenlos · Konzept · gebraucht · einen Beitrag
  leisten · allerdings · Plattform · vermieten · ähnlich · Nachbarschaft ·
  Hilfe benötigen · Vermittlung · Übernachtungsmöglichkeit · Gemeinschaft
- **Modul 2:** Zukunftsforschung · Forschungsrichtung · untersuchen · Schlüsse
  ziehen · Entwicklung · wahr · Voraussage · Prognose erstellen · erarbeiten ·
  Passwort · Fingerabdruck · nötig sein · nützlich · an Bedeutung verlieren ·
  ersetzen
- **Modul 3:** gemütlich · ordentlich · kühl · steril · Stil · Minimalist ·
  sich trennen von · reduzieren · besitzen · sich etwas überlegen · Gegenstand ·
  Eigentum · Zeit haben für · Ressource · Lebensweise · überflüssig ·
  innerhalb/außerhalb

**Conclusion:** the deck was built from that word list and covers it. What it
does *not* cover is everything around the list — the exercises, the dialogues,
the reading texts, the letter-writing model and the second grammar focus. That
is the gap this pass fills.

---

## Extracted inventory — what is missing

Grouped as the blocks to build in Part 2.

### A. Kaufhaus & Abteilungen
das Kaufhaus · das Erdgeschoss · die Etage · das Schaufenster · der Prospekt ·
die Sonderaktion · der Sonderpreis · gratis · gebrauchte Sachen · das Paar
(Schuhe) · die Tafel (Schokolade) · shoppen · die Shoppingtour ·
„Ich bin dran" · „Das macht 250 Euro"

### B. Geld & Konto (word field from the odd-one-out exercise)
abheben · einzahlen · das Konto · der Lohn · das Bargeld dabeihaben ·
**knapp bei Kasse sein** · **pleite sein** · **mit Geld umgehen können** ·
der restliche Monat · das Kleingeld

### C. Verpackung & Ware
die Schachtel · die Packung · der Sack · verpacken · „als Geschenk verpacken" ·
produzieren · liefern · lagern · die Ware · das Kleidungsstück

### D. Kaufgespräche (Klick-Klack exchange pairs — both halves)
„Wollen wir uns … anschaffen?" · **anschaffen** · „Hast du noch Bargeld?" ·
„Ich möchte das umtauschen. Geht das?" · „Im Prinzip ja, aber dafür brauche ich
die Quittung." · „Weißt du, wo man günstig … kaufen kann?" · „Die haben viele
Paare reduziert." · „Können Sie ihn mir als Geschenk verpacken?" ·
„Mir ist egal, woher sie kommen. Hauptsache, es schmeckt." · „Das ist ja ein
echtes Schnäppchen." · „Der Preis für Benzin ist wieder gestiegen."

### E. Sparen — Tipps (from the money-saving tips page)
Kosten reduzieren · auf Sonderangebote achten · mit Einkaufsliste einkaufen ·
der Zettel · selbst kochen · gut kombinieren · Retro ist in ·
sich etwas ausleihen · „Leih dir aus, was du nicht oft brauchst."

### F. Sharing im Alltag — die Verbkette
Leihrad: suchen → **entsperren** → nutzen → kurz **abstellen** → **abmelden** →
nicht mehr benötigen · der Sharing-Anbieter · das Verkehrsmittel ·
die Nutzung vereinfachen · **herunterladen** · unzählige Apps

### G. Nachbarschaft — was gemacht wird (passive practice material)
der Nachbarschaftsverein · **der Hofflohmarkt** · **das Lastenfahrrad** ·
der Waschplatz · einrichten · gründen · Blumen pflanzen · gießen ·
die Abwesenheit · die Handwerkerin · die Hausmeisterin · die Umzugskartons ·
**der Umsonstschrank** · **umsonst** · ablegen · **besorgen** ·
die Bewohnerinnen und Bewohner · **wegwerfen** · **verschenken** ·
das Elektrogerät · **abstellen (dürfen)**

### H. Aussortieren & Platz schaffen
**aussortieren** · **entrümpeln** · **wegschmeißen** · Platz schaffen ·
Überflüssiges verschenken · die Gewohnheit · der Ratgeber · das Unnötige

### I. Konsumtrends — Meldungen
das Repair-Café · **versiert** · **ehrenamtlich** · defekte Geräte ·
der nachhaltige Lebensstil · **die Lebensmittelverschwendung** ·
**übrig bleiben** · zum halben Preis · die Backwaren · der Anteil ·
das Nettoeinkommen · der Singlehaushalt · der Mehrpersonenhaushalt ·
die Volkshochschule · **stricken** · **nähen** · die Holzwerkstatt · belegt

### J. Zukunft & Grafik
**vorhersehen** · **annehmen** (eine Neuerung) · **verzichten auf** ·
das Merkmal · die Befragten · die Vermutung · **davon ausgehen** ·
dargestellt · die Textnachricht · die Videotelefonie · die VR-Brille ·
das Statussymbol · der Wiederverkaufswert · der Fahrkartenautomat ·
die Arbeitsbedingung · **sicherstellen**

### K. Das Reklamationsschreiben (formal complaint letter — whole model)
die Bestellnummer · die Rechnungsnummer · die Betreffzeile ·
„Leider musste ich **feststellen**, dass …" · „Das Gerät funktioniert überhaupt
nicht." · „Auch mehrfaches Ein- und Ausschalten hat nicht geholfen." ·
„Ich bitte um Rückerstattung des Betrags **in Höhe von** …" ·
„… oder um Umtausch der Ware." · **sachlich bleiben** · **nicht übertreiben** ·
**umgehend** · der Reißverschluss · anschließen
Structure: Betreffzeile → Anrede → Beschreibung des Problems → Erwartung → Gruß

### L. Temporale Präpositionen (the chapter's second grammar focus)
- **+ Akkusativ:** bis · für · gegen · über · um · um … herum · (von) … bis
- **+ Dativ:** ab · am · beim · in · nach · seit · von … an · vor · zwischen
- **+ Genitiv:** innerhalb · außerhalb · während

### M. Auf Terminvorschläge reagieren
„Da kann ich leider nicht." · „Da habe ich schon einen Termin." ·
„Ja, das geht bei mir." · „Super, das passt."

---

## Part 3 plan — Übungen

The chapter has two grammar focuses and the deck currently practises neither
inside the app:

1. **Passiv** — Präsens / Präteritum / Perfekt / mit Modalverb, and `von + Dativ`
   for the agent. Rich source material exists (the neighbourhood actions in G,
   the bike-sharing chain in F).
2. **Temporale Präpositionen** — the three case groups in L.

Both already exist as grammar topics in the repo (`b1-passive-*`,
`a2-*-prepositions`); the work is a chapter-flavoured exercise set, not new
grammar explanations.

## Part 4 plan — Zertifikatstraining

- **Sprachbausteine:** one B1 cloze on a sharing/neighbourhood text, gaps
  targeting the passive and the temporal prepositions, each linked to its
  grammar topic.
- **Lesen:** a B1 headline-matching task in the style of the source's five short
  consumer-trend notices (Repair-Café, food-sharing app, car-sharing survey,
  decluttering guide, adult-education courses) — all rewritten.
- **Schreiben:** a B1 Reklamationsschreiben brief, with the five structural
  points as `mustCover` and the politeness rules as `checklist` items.

---

## Note on the source files

`src/data/flashcards/chap5/*.pdf` are copyrighted third-party material kept
locally for reference. They are gitignored and must never be committed.

The gitignore rule was widened during this pass: it used to be
`src/data/flashcards/*.pdf`, which matched the top level only, so PDFs placed in
a subfolder were not ignored and a `git add -A` would have staged them.

**Open item for the repo owner:** `src/data/flashcards/dtz_wortliste.pdf` is
already tracked and present in history. Untracking it going forward is one
command; removing it from history is a rewrite and a force-push, so it needs an
explicit decision.
