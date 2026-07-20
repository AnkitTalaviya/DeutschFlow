import type { jsPDF } from 'jspdf';

import type {
  CEFRLevel,
  FlashcardArticle,
  FlashcardDraft,
  FlashcardExample,
  FlashcardForms,
  FlashcardPartOfSpeech,
  SRSItem,
} from '../../types';
import type { StaticFlashcard } from '../../types/flashcards';

// ─── Deck → PDF ──────────────────────────────────────────────────────────────
//
// Builds a printable PDF of a flashcard deck: cover page with a breakdown,
// one detail block per card (every field we hold), and an A–Z word index.
//
// jsPDF is imported dynamically so it lands in its own chunk — nobody who never
// exports a deck pays for it, same reasoning as the static-deck split in
// `flashcardRepository.ts`.
//
// Fonts: jsPDF's built-in Helvetica uses WinAnsiEncoding, which covers the full
// German set (ä ö ü ß Ä Ö Ü). No font embedding needed, so no extra weight.

/** Every field the export can render, normalized across the three card sources. */
export interface ExportCard {
  word: string;
  translation: string;
  article?: FlashcardArticle;
  plural?: string;
  partOfSpeech?: FlashcardPartOfSpeech;
  pronunciation?: string;
  forms?: FlashcardForms | null;
  examples?: FlashcardExample[];
  level?: CEFRLevel;
  theme?: string;
  tags?: string[];
  notes?: string;
  isStarred?: boolean;
  /** Only present when exporting the user's own SRS deck. */
  srs?: {
    status?: string;
    dueDate?: string;
    reviewCount?: number;
    lapseCount?: number;
  };
}

export interface DeckExportMeta {
  /** Deck name, e.g. "Bakery" or "My Flashcards". */
  title: string;
  /** One line under the title, e.g. "A1 · Food & Drink". */
  subtitle?: string;
  /** Active filters / provenance, rendered as chips on the cover. */
  facts?: string[];
  /** Localized strings so the PDF follows the user's UI language. */
  labels: ExportLabels;
}

export interface ExportLabels {
  cards: string;
  /** Singular form, for the "1 card" case. */
  cardOne: string;
  generated: string;
  contents: string;
  byLevel: string;
  byType: string;
  byArticle: string;
  plural: string;
  pronunciation: string;
  conjugation: string;
  present: string;
  preterite: string;
  perfect: string;
  examples: string;
  tags: string;
  notes: string;
  progress: string;
  due: string;
  reviews: string;
  lapses: string;
  index: string;
  page: string;
  starred: string;
  noArticle: string;
  noLevel: string;
}

// ─── Print palette ───────────────────────────────────────────────────────────
// Darkened variants of the app's gender tokens — the on-screen mint/rose are
// too light to read as text on white paper.
type RGB = [number, number, number];

const INK: RGB = [26, 26, 34];
const MUTED: RGB = [110, 110, 124];
const FAINT: RGB = [168, 168, 180];
const RULE: RGB = [228, 228, 234];
const CORAL: RGB = [255, 107, 71];

const ARTICLE_COLORS: Record<string, RGB> = {
  der: [76, 95, 215],   // indigo  (screen #7B8CFF)
  die: [217, 74, 94],   // rose    (screen #FF7A8A)
  das: [30, 158, 115],  // mint    (screen #6BE2B5)
};

// ─── Page geometry (A4, mm) ──────────────────────────────────────────────────
const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN_X = 16;
const MARGIN_TOP = 18;
const MARGIN_BOTTOM = 18;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const BODY_BOTTOM = PAGE_H - MARGIN_BOTTOM;

/** Layout primitives a card block is compiled into, so we can measure then draw. */
type Block =
  | { kind: 'headword'; article?: string; word: string; plural?: string; starred?: boolean; h: number }
  | { kind: 'chips'; chips: string[]; h: number }
  | { kind: 'translation'; lines: string[]; h: number }
  | { kind: 'field'; label: string; lines: string[]; h: number }
  | { kind: 'examples'; label: string; items: { de: string[]; en: string[] }[]; h: number }
  | { kind: 'space'; h: number };

interface CardBlock {
  index: number;
  blocks: Block[];
  height: number;
}

const LINE_H = 4.6;
const SMALL_LINE_H = 4.0;

function wrap(doc: jsPDF, text: string, width: number): string[] {
  return doc.splitTextToSize(text, width) as string[];
}

function setFont(doc: jsPDF, style: 'normal' | 'bold' | 'italic', size: number, color: RGB) {
  doc.setFont('helvetica', style);
  doc.setFontSize(size);
  doc.setTextColor(color[0], color[1], color[2]);
}

function titleCase(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1).replace(/_/g, ' ');
}

// ─── Compile a card into measured blocks ─────────────────────────────────────

function compileCard(doc: jsPDF, card: ExportCard, index: number, labels: ExportLabels): CardBlock {
  const blocks: Block[] = [];
  const textW = CONTENT_W - 8; // indent for the card's left accent rule

  blocks.push({
    kind: 'headword',
    article: card.article || undefined,
    word: card.word,
    plural: card.plural,
    starred: card.isStarred,
    h: 7.2,
  });

  doc.setFontSize(10.5);
  doc.setFont('helvetica', 'normal');
  const translationLines = wrap(doc, card.translation, textW);
  blocks.push({ kind: 'translation', lines: translationLines, h: translationLines.length * LINE_H });

  const chips: string[] = [];
  if (card.level) chips.push(card.level);
  if (card.partOfSpeech) chips.push(titleCase(card.partOfSpeech));
  if (card.theme) chips.push(card.theme);
  if (chips.length > 0) blocks.push({ kind: 'chips', chips, h: 6 });

  const field = (label: string, value: string) => {
    doc.setFontSize(9);
    const lines = wrap(doc, value, textW - 26);
    blocks.push({ kind: 'field', label, lines, h: lines.length * SMALL_LINE_H });
  };

  if (card.pronunciation) field(labels.pronunciation, card.pronunciation);
  if (card.plural) field(labels.plural, card.plural);

  const forms = card.forms;
  if (forms && (forms.present || forms.preterite || forms.perfect)) {
    const parts = [
      forms.present && `${labels.present}: ${forms.present}`,
      forms.preterite && `${labels.preterite}: ${forms.preterite}`,
      forms.perfect && `${labels.perfect}: ${forms.perfect}`,
    ].filter(Boolean) as string[];
    field(labels.conjugation, parts.join('   ·   '));
  }

  const examples = (card.examples ?? []).filter((ex) => ex.de?.trim());
  if (examples.length > 0) {
    doc.setFontSize(9.5);
    const items = examples.map((ex) => ({
      de: wrap(doc, ex.de, textW - 6),
      en: ex.en?.trim() ? wrap(doc, ex.en, textW - 6) : [],
    }));
    const h =
      4.5 + items.reduce((sum, it) => sum + it.de.length * SMALL_LINE_H + it.en.length * SMALL_LINE_H + 1.6, 0);
    blocks.push({ kind: 'examples', label: labels.examples, items, h });
  }

  if (card.tags && card.tags.length > 0) field(labels.tags, card.tags.join(', '));
  if (card.notes) field(labels.notes, card.notes);

  if (card.srs) {
    const parts = [
      card.srs.status && titleCase(card.srs.status),
      card.srs.dueDate && `${labels.due} ${formatDate(card.srs.dueDate)}`,
      typeof card.srs.reviewCount === 'number' && `${card.srs.reviewCount} ${labels.reviews}`,
      typeof card.srs.lapseCount === 'number' && card.srs.lapseCount > 0 && `${card.srs.lapseCount} ${labels.lapses}`,
    ].filter(Boolean) as string[];
    if (parts.length > 0) field(labels.progress, parts.join('   ·   '));
  }

  blocks.push({ kind: 'space', h: 5 });

  const height = blocks.reduce((sum, b) => sum + b.h, 0) + 3;
  return { index, blocks, height };
}

function formatDate(value: string): string {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? value : d.toISOString().slice(0, 10);
}

// ─── Sectioning ──────────────────────────────────────────────────────────────
//
// Full card detail is printed once, grouped level → part of speech. The other
// dimensions (article, type) become compact reference lists at the back, so a
// reader still gets a "der" section and a "Verbs" section without the deck
// being reprinted once per dimension.

function cardCount(n: number, labels: ExportLabels): string {
  return `${n} ${n === 1 ? labels.cardOne : labels.cards}`;
}

const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const POS_ORDER: FlashcardPartOfSpeech[] = [
  'noun', 'verb', 'adjective', 'adverb', 'phrase', 'preposition', 'question', 'number', 'other',
];

/** Sort key that puts known values in curated order and unknowns last, A–Z. */
function orderIndex(order: readonly string[], value: string): number {
  const i = order.indexOf(value);
  return i === -1 ? order.length : i;
}

function byGermanWord(a: ExportCard, b: ExportCard): number {
  return a.word.localeCompare(b.word, 'de-DE');
}

interface PosGroup {
  pos: string;
  cards: ExportCard[];
}

interface LevelSection {
  level: string;
  groups: PosGroup[];
  count: number;
}

function groupCards(cards: ExportCard[], labels: ExportLabels): LevelSection[] {
  const byLevel = new Map<string, ExportCard[]>();
  for (const card of cards) {
    const key = card.level ?? labels.noLevel;
    const bucket = byLevel.get(key);
    if (bucket) bucket.push(card);
    else byLevel.set(key, [card]);
  }

  const sections: LevelSection[] = [];
  for (const [level, levelCards] of byLevel) {
    const byPos = new Map<string, ExportCard[]>();
    for (const card of levelCards) {
      const key = card.partOfSpeech ?? 'other';
      const bucket = byPos.get(key);
      if (bucket) bucket.push(card);
      else byPos.set(key, [card]);
    }

    const groups = [...byPos.entries()]
      .map(([pos, group]) => ({ pos, cards: group.sort(byGermanWord) }))
      .sort((a, b) => orderIndex(POS_ORDER, a.pos) - orderIndex(POS_ORDER, b.pos) || a.pos.localeCompare(b.pos));

    sections.push({ level, groups, count: levelCards.length });
  }

  return sections.sort(
    (a, b) => orderIndex(LEVEL_ORDER, a.level) - orderIndex(LEVEL_ORDER, b.level) || a.level.localeCompare(b.level),
  );
}

// ─── Encoding safety ─────────────────────────────────────────────────────────
//
// Helvetica is a WinAnsi (CP1252) font. German text fits entirely, but free-text
// fields (notes, tags) can hold anything a user typed — an emoji or a Cyrillic
// character would otherwise be written as a garbage glyph. Drop what can't be
// encoded rather than render mojibake.

/** CP1252's 0x80–0x9F block: chars above U+00FF that Helvetica still handles. */
const CP1252_EXTRAS = new Set(
  '€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ'.split('').map((c) => c.codePointAt(0)!),
);

function safe(text: string): string {
  let out = '';
  for (const char of text) {
    const code = char.codePointAt(0)!;
    if (code <= 0xff || CP1252_EXTRAS.has(code)) out += char;
  }
  return out;
}

function safeList(values?: string[]): string[] | undefined {
  return values?.map(safe);
}

function sanitizeCard(card: ExportCard): ExportCard {
  return {
    ...card,
    word: safe(card.word),
    translation: safe(card.translation),
    plural: card.plural ? safe(card.plural) : undefined,
    pronunciation: card.pronunciation ? safe(card.pronunciation) : undefined,
    theme: card.theme ? safe(card.theme) : undefined,
    notes: card.notes ? safe(card.notes) : undefined,
    tags: safeList(card.tags),
    forms: card.forms
      ? {
          present: card.forms.present ? safe(card.forms.present) : undefined,
          preterite: card.forms.preterite ? safe(card.forms.preterite) : undefined,
          perfect: card.forms.perfect ? safe(card.forms.perfect) : undefined,
        }
      : card.forms,
    examples: card.examples?.map((ex) => ({ de: safe(ex.de), en: ex.en ? safe(ex.en) : undefined })),
  };
}

// ─── Drawing ─────────────────────────────────────────────────────────────────

function drawChip(doc: jsPDF, text: string, x: number, y: number, color: RGB): number {
  setFont(doc, 'bold', 7, color);
  const w = doc.getTextWidth(text) + 4.5;
  doc.setDrawColor(color[0], color[1], color[2]);
  doc.setLineWidth(0.25);
  doc.roundedRect(x, y - 3.3, w, 4.8, 1.2, 1.2, 'S');
  doc.text(text, x + 2.25, y);
  return w + 2;
}

function drawCard(doc: jsPDF, card: CardBlock, top: number, labels: ExportLabels) {
  const x = MARGIN_X + 8;
  const textW = CONTENT_W - 8;
  let y = top;

  for (const block of card.blocks) {
    switch (block.kind) {
      case 'headword': {
        // Card number, in the left gutter
        setFont(doc, 'bold', 8, FAINT);
        doc.text(String(card.index), MARGIN_X, y + 4, { align: 'left' });

        let cursor = x;
        if (block.article) {
          const color = ARTICLE_COLORS[block.article] ?? MUTED;
          setFont(doc, 'bold', 14, color);
          doc.text(block.article, cursor, y + 5);
          cursor += doc.getTextWidth(block.article) + 2.5;
        }
        setFont(doc, 'bold', 14, INK);
        doc.text(block.word, cursor, y + 5);
        cursor += doc.getTextWidth(block.word) + 3;

        if (block.starred) {
          setFont(doc, 'bold', 9, CORAL);
          doc.text(labels.starred, cursor, y + 5);
        }
        y += block.h;
        break;
      }

      case 'translation': {
        setFont(doc, 'normal', 10.5, INK);
        doc.text(block.lines, x, y + 3.2);
        y += block.h;
        break;
      }

      case 'chips': {
        let cursor = x;
        for (const chip of block.chips) cursor += drawChip(doc, chip, cursor, y + 3.4, MUTED);
        y += block.h;
        break;
      }

      case 'field': {
        setFont(doc, 'bold', 7, FAINT);
        doc.text(block.label.toUpperCase(), x, y + 3);
        setFont(doc, 'normal', 9, MUTED);
        doc.text(block.lines, x + 26, y + 3);
        y += block.h;
        break;
      }

      case 'examples': {
        setFont(doc, 'bold', 7, FAINT);
        doc.text(block.label.toUpperCase(), x, y + 3);
        y += 4.5;
        for (const item of block.items) {
          doc.setDrawColor(RULE[0], RULE[1], RULE[2]);
          doc.setLineWidth(0.4);
          const blockH = item.de.length * SMALL_LINE_H + item.en.length * SMALL_LINE_H;
          doc.line(x + 1, y - 0.5, x + 1, y + blockH - 1.5);

          setFont(doc, 'normal', 9.5, INK);
          doc.text(item.de, x + 6, y + 2.8);
          y += item.de.length * SMALL_LINE_H;

          if (item.en.length > 0) {
            setFont(doc, 'italic', 9, MUTED);
            doc.text(item.en, x + 6, y + 2.8);
            y += item.en.length * SMALL_LINE_H;
          }
          y += 1.6;
        }
        break;
      }

      case 'space':
        y += block.h;
        break;
    }
  }

  // Left accent rule spanning the whole card
  doc.setDrawColor(RULE[0], RULE[1], RULE[2]);
  doc.setLineWidth(0.6);
  doc.line(MARGIN_X + 4, top + 1, MARGIN_X + 4, top + card.height - 6);
}

/** Big level banner — each level starts its own page. */
function drawLevelHeader(doc: jsPDF, level: string, count: number, labels: ExportLabels, y: number): number {
  doc.setFillColor(CORAL[0], CORAL[1], CORAL[2]);
  doc.rect(MARGIN_X, y, 3, 11, 'F');

  setFont(doc, 'bold', 20, INK);
  doc.text(level, MARGIN_X + 7, y + 9);
  const w = doc.getTextWidth(level);

  setFont(doc, 'normal', 9, FAINT);
  doc.text(cardCount(count, labels), MARGIN_X + 11 + w, y + 9);

  return y + 16;
}

/** Part-of-speech subheading within a level. */
function drawPosHeader(doc: jsPDF, pos: string, count: number, y: number): number {
  setFont(doc, 'bold', 8, CORAL);
  const label = `${titleCase(pos)}  (${count})`;
  doc.text(label.toUpperCase(), MARGIN_X, y + 3);

  const w = doc.getTextWidth(label.toUpperCase());
  doc.setDrawColor(RULE[0], RULE[1], RULE[2]);
  doc.setLineWidth(0.3);
  doc.line(MARGIN_X + w + 4, y + 2, PAGE_W - MARGIN_X, y + 2);

  return y + 8;
}

interface RefGroup {
  label: string;
  color?: RGB;
  /** `sortKey` lets "die Bäckerei" display with its article but sort under B. */
  entries: { word: string; page: number; sortKey?: string }[];
}

/**
 * Compact "der / die / das" and "Verbs / Adjectives" lookup sections — word plus
 * the page its full card is on, so these are navigable without reprinting cards.
 */
function drawReferenceSection(doc: jsPDF, title: string, groups: RefGroup[]) {
  const usable = groups.filter((g) => g.entries.length > 0);
  if (usable.length === 0) return;

  doc.addPage();
  let y = MARGIN_TOP + 6;

  setFont(doc, 'bold', 14, INK);
  doc.text(title, MARGIN_X, y);
  y += 10;

  for (const group of usable) {
    if (y > BODY_BOTTOM - 16) {
      doc.addPage();
      y = MARGIN_TOP + 6;
    }

    const color = group.color ?? INK;
    setFont(doc, 'bold', 10, color);
    doc.text(group.label, MARGIN_X, y);
    setFont(doc, 'normal', 8, FAINT);
    doc.text(String(group.entries.length), MARGIN_X + CONTENT_W, y, { align: 'right' });
    y += 5;

    doc.setDrawColor(RULE[0], RULE[1], RULE[2]);
    doc.setLineWidth(0.3);
    doc.line(MARGIN_X, y - 2, PAGE_W - MARGIN_X, y - 2);
    y += 2;

    // Three columns of "word 12"
    const cols = 3;
    const colW = CONTENT_W / cols;
    const sorted = [...group.entries].sort((a, b) =>
      (a.sortKey ?? a.word).localeCompare(b.sortKey ?? b.word, 'de-DE'),
    );
    const rows = Math.ceil(sorted.length / cols);

    for (let row = 0; row < rows; row += 1) {
      if (y > BODY_BOTTOM - 4) {
        doc.addPage();
        y = MARGIN_TOP + 6;
      }
      for (let col = 0; col < cols; col += 1) {
        const entry = sorted[row + col * rows];
        if (!entry) continue;
        const cx = MARGIN_X + col * colW;
        setFont(doc, 'normal', 8.5, INK);
        doc.text(doc.splitTextToSize(entry.word, colW - 12)[0] as string, cx, y);
        setFont(doc, 'normal', 8.5, FAINT);
        doc.text(String(entry.page), cx + colW - 6, y, { align: 'right' });
      }
      y += 4.4;
    }
    y += 6;
  }
}

function drawFooter(doc: jsPDF, meta: DeckExportMeta, pageNumber: number, totalPages: number) {
  doc.setDrawColor(RULE[0], RULE[1], RULE[2]);
  doc.setLineWidth(0.3);
  doc.line(MARGIN_X, PAGE_H - 13, PAGE_W - MARGIN_X, PAGE_H - 13);

  setFont(doc, 'normal', 7.5, FAINT);
  doc.text(meta.title, MARGIN_X, PAGE_H - 9);
  doc.text(
    `${meta.labels.page} ${pageNumber} / ${totalPages}`,
    PAGE_W - MARGIN_X,
    PAGE_H - 9,
    { align: 'right' },
  );
}

// ─── Cover ───────────────────────────────────────────────────────────────────

function drawCover(doc: jsPDF, meta: DeckExportMeta, cards: ExportCard[]) {
  const { labels } = meta;

  doc.setFillColor(CORAL[0], CORAL[1], CORAL[2]);
  doc.rect(0, 0, PAGE_W, 3, 'F');

  setFont(doc, 'bold', 8, CORAL);
  doc.text('DEUTSCHFLOW', MARGIN_X, 26);

  setFont(doc, 'bold', 28, INK);
  const titleLines = wrap(doc, meta.title, CONTENT_W);
  doc.text(titleLines, MARGIN_X, 42);
  let y = 42 + titleLines.length * 11;

  if (meta.subtitle) {
    setFont(doc, 'normal', 12, MUTED);
    const subLines = wrap(doc, meta.subtitle, CONTENT_W);
    doc.text(subLines, MARGIN_X, y);
    y += subLines.length * 6 + 2;
  }

  setFont(doc, 'bold', 11, CORAL);
  doc.text(cardCount(cards.length, labels), MARGIN_X, y + 4);
  y += 12;

  if (meta.facts && meta.facts.length > 0) {
    let cursor = MARGIN_X;
    for (const fact of meta.facts) {
      // Measure at the chip's own size — drawChip renders at bold 7.
      setFont(doc, 'bold', 7, MUTED);
      const w = doc.getTextWidth(fact) + 6;
      if (cursor + w > PAGE_W - MARGIN_X) {
        cursor = MARGIN_X;
        y += 7;
      }
      cursor += drawChip(doc, fact, cursor, y, MUTED);
    }
    y += 10;
  }

  doc.setDrawColor(RULE[0], RULE[1], RULE[2]);
  doc.setLineWidth(0.4);
  doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
  y += 12;

  // ── Breakdown tables ──
  const tally = (pick: (c: ExportCard) => string | undefined) => {
    const counts = new Map<string, number>();
    for (const c of cards) {
      const key = pick(c);
      if (!key) continue;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  };

  const sections: { label: string; rows: [string, number][] }[] = [
    { label: labels.byLevel, rows: tally((c) => c.level) },
    { label: labels.byType, rows: tally((c) => (c.partOfSpeech ? titleCase(c.partOfSpeech) : undefined)) },
    {
      label: labels.byArticle,
      rows: tally((c) => (c.partOfSpeech === 'noun' ? c.article || labels.noArticle : undefined)),
    },
  ].filter((s) => s.rows.length > 0);

  setFont(doc, 'bold', 9, INK);
  doc.text(labels.contents.toUpperCase(), MARGIN_X, y);
  y += 8;

  const colW = CONTENT_W / Math.max(sections.length, 1);
  const startY = y;
  sections.forEach((section, i) => {
    const cx = MARGIN_X + i * colW;
    let cy = startY;

    setFont(doc, 'bold', 7, FAINT);
    doc.text(section.label.toUpperCase(), cx, cy);
    cy += 5.5;

    for (const [key, count] of section.rows.slice(0, 10)) {
      const color = ARTICLE_COLORS[key] ?? INK;
      setFont(doc, 'normal', 9, color);
      doc.text(key, cx, cy);
      setFont(doc, 'bold', 9, MUTED);
      doc.text(String(count), cx + colW - 8, cy, { align: 'right' });
      cy += 5;
    }
  });

  setFont(doc, 'normal', 8, FAINT);
  doc.text(`${meta.labels.generated} ${new Date().toISOString().slice(0, 10)}`, MARGIN_X, PAGE_H - 20);
}

// ─── Word index ──────────────────────────────────────────────────────────────

function drawIndex(doc: jsPDF, cards: ExportCard[], labels: ExportLabels, pageOf: number[]) {
  doc.addPage();
  let y = MARGIN_TOP + 6;

  setFont(doc, 'bold', 14, INK);
  doc.text(labels.index, MARGIN_X, y);
  y += 9;

  const entries = cards
    .map((c, i) => ({
      label: `${c.article ? `${c.article} ` : ''}${c.word}`,
      sortKey: c.word.toLocaleLowerCase('de-DE'),
      page: pageOf[i],
    }))
    .sort((a, b) => a.sortKey.localeCompare(b.sortKey, 'de-DE'));

  const colW = CONTENT_W / 2;
  const colTop = y;
  const maxY = BODY_BOTTOM - 4;
  let col = 0;

  for (const entry of entries) {
    if (y > maxY) {
      col += 1;
      y = colTop;
      if (col > 1) {
        doc.addPage();
        col = 0;
        y = MARGIN_TOP + 6;
      }
    }
    const cx = MARGIN_X + col * colW;
    setFont(doc, 'normal', 8.5, INK);
    doc.text(doc.splitTextToSize(entry.label, colW - 16)[0] as string, cx, y);
    setFont(doc, 'normal', 8.5, FAINT);
    doc.text(String(entry.page), cx + colW - 10, y, { align: 'right' });
    y += 4.6;
  }
}

// ─── Entry point ─────────────────────────────────────────────────────────────

export async function buildDeckPdf(
  rawMeta: DeckExportMeta,
  rawCards: ExportCard[],
): Promise<Blob> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });

  const labels: ExportLabels = { ...rawMeta.labels };
  for (const key of Object.keys(labels) as (keyof ExportLabels)[]) {
    labels[key] = safe(labels[key]);
  }

  const meta: DeckExportMeta = {
    title: safe(rawMeta.title),
    subtitle: rawMeta.subtitle ? safe(rawMeta.subtitle) : undefined,
    facts: safeList(rawMeta.facts),
    labels,
  };
  const cards = rawCards.map(sanitizeCard);

  doc.setProperties({
    title: meta.title,
    subject: meta.subtitle ?? 'Deutschflow flashcard deck',
    creator: 'Deutschflow',
  });

  drawCover(doc, meta, cards);

  const sections = groupCards(cards, labels);
  const usable = BODY_BOTTOM - MARGIN_TOP;

  // Page each card landed on, so every reference list can point at it.
  const pageOf = new Map<ExportCard, number>();
  const ordered: ExportCard[] = [];
  let cardNumber = 0;

  for (const section of sections) {
    // Each level starts its own page — that's what makes them browsable.
    doc.addPage();
    let y = drawLevelHeader(doc, section.level, section.count, labels, MARGIN_TOP);

    for (const group of section.groups) {
      // Never strand a subheading at the foot of a page.
      if (y + 8 > BODY_BOTTOM - 12) {
        doc.addPage();
        y = MARGIN_TOP;
      }
      y = drawPosHeader(doc, group.pos, group.cards.length, y);

      for (const card of group.cards) {
        cardNumber += 1;
        const compiled = compileCard(doc, card, cardNumber, labels);

        // A card taller than a full page can't be kept whole — let it start
        // fresh and overflow rather than looping forever.
        if (y + compiled.height > BODY_BOTTOM && compiled.height <= usable) {
          doc.addPage();
          y = MARGIN_TOP;
        }

        pageOf.set(card, doc.getCurrentPageInfo().pageNumber);
        ordered.push(card);
        drawCard(doc, compiled, y, labels);
        y += compiled.height;
      }
    }
  }

  const pageFor = (card: ExportCard) => pageOf.get(card) ?? 0;

  // ── Reference sections: the dimensions we did NOT group by ──
  const articleGroups: RefGroup[] = ['der', 'die', 'das'].map((article) => ({
    label: article,
    color: ARTICLE_COLORS[article],
    entries: ordered
      .filter((c) => c.article === article)
      .map((c) => ({ word: c.word, page: pageFor(c) })),
  }));
  articleGroups.push({
    label: labels.noArticle,
    entries: ordered
      .filter((c) => c.partOfSpeech === 'noun' && !c.article)
      .map((c) => ({ word: c.word, page: pageFor(c) })),
  });
  drawReferenceSection(doc, labels.byArticle, articleGroups);

  const posPresent = [...new Set(ordered.map((c) => c.partOfSpeech ?? 'other'))].sort(
    (a, b) => orderIndex(POS_ORDER, a) - orderIndex(POS_ORDER, b) || a.localeCompare(b),
  );
  drawReferenceSection(
    doc,
    labels.byType,
    posPresent.map((pos) => ({
      label: titleCase(pos),
      entries: ordered
        .filter((c) => (c.partOfSpeech ?? 'other') === pos)
        .map((c) => ({
          word: `${c.article ? `${c.article} ` : ''}${c.word}`,
          page: pageFor(c),
          sortKey: c.word,
        })),
    })),
  );

  if (cards.length > 1) drawIndex(doc, ordered, labels, ordered.map(pageFor));

  // Footers last, once the total page count is known. Page 1 (cover) stays clean.
  const total = doc.getNumberOfPages();
  for (let page = 2; page <= total; page += 1) {
    doc.setPage(page);
    drawFooter(doc, meta, page, total);
  }

  return doc.output('blob');
}

// ─── Adapters: the three card sources → ExportCard ───────────────────────────

export function srsItemToExportCard(item: SRSItem): ExportCard {
  return {
    word: item.word,
    translation: item.translation,
    article: item.article,
    plural: item.plural,
    partOfSpeech: item.partOfSpeech,
    pronunciation: item.pronunciation,
    forms: item.forms,
    examples: normalizeExamples(item.examples, item.example),
    level: item.level,
    theme: item.theme,
    tags: item.tags,
    notes: item.notes,
    isStarred: item.isStarred,
    srs: {
      status: item.status,
      dueDate: item.dueDate ?? item.nextReview,
      reviewCount: item.repetitionCount,
      lapseCount: item.lapseCount,
    },
  };
}

export function staticFlashcardToExportCard(card: StaticFlashcard): ExportCard {
  return {
    word: card.word,
    translation: card.translation,
    article: card.article,
    plural: card.plural,
    partOfSpeech: card.partOfSpeech,
    pronunciation: card.pronunciation,
    forms: card.forms,
    examples: normalizeExamples(card.examples),
    level: card.level,
    theme: card.theme,
    tags: card.tags,
  };
}

export function draftToExportCard(draft: FlashcardDraft): ExportCard {
  return {
    word: draft.word,
    translation: draft.translation,
    article: draft.article,
    plural: draft.plural,
    partOfSpeech: draft.partOfSpeech,
    pronunciation: draft.pronunciation,
    forms: draft.forms,
    examples: normalizeExamples(draft.examples, draft.example),
    level: draft.level,
    theme: draft.theme,
    tags: draft.tags,
    notes: draft.notes,
    isStarred: draft.isStarred,
  };
}

/** Cards carry either the `examples[]` array or the legacy single `example` string. */
function normalizeExamples(
  examples?: FlashcardExample[],
  legacy?: string,
): FlashcardExample[] {
  const list = (examples ?? []).filter((ex) => ex?.de?.trim());
  if (list.length > 0) return list;
  return legacy?.trim() ? [{ de: legacy }] : [];
}
