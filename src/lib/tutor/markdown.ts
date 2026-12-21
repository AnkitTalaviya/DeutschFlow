/**
 * The markdown the tutor writes, parsed into data: headings, lists, tables, bold,
 * italic, strikethrough and code.
 *
 * Small on purpose. The output becomes React elements, never an HTML string, so nothing
 * the model writes can inject markup. Links and images are left as plain text for the
 * same reason: the tutor has no business sending a learner to a URL it made up.
 *
 * Underscores are not emphasis here. In this app `___` is the gap in an exercise.
 */

export type Inline =
  | { type: 'text';   text: string }
  | { type: 'code';   text: string }
  | { type: 'strong' | 'em' | 'del'; children: Inline[] };

export interface ListItem {
  depth:   number;
  /** The number as written, so a list split by an explanation keeps counting. */
  number:  number | null;
  content: Inline[];
}

export type Block =
  | { type: 'heading';   content: Inline[] }
  | { type: 'paragraph'; content: Inline[] }
  | { type: 'quote';     content: Inline[] }
  | { type: 'list';      items: ListItem[] }
  | { type: 'table';     header: Inline[][]; rows: Inline[][][] }
  | { type: 'rule' };

// Bold may contain italics and the other way round: "*Ich fahre **mit dem** Bus.*"
const INLINE = new RegExp([
  /`([^`\n]+)`/,
  /\*\*((?:[^*]|\*[^*]+\*)+)\*\*/,
  /\*(?!\s)((?:[^*]|\*\*[^*]+\*\*)+)\*(?!\*)/,
  /~~([^~]+)~~/,
].map((r) => r.source).join('|'));

export function parseInline(source: string): Inline[] {
  const out: Inline[] = [];
  let rest = source;
  for (let match = INLINE.exec(rest); match; match = INLINE.exec(rest)) {
    if (match.index > 0) out.push({ type: 'text', text: rest.slice(0, match.index) });
    const [whole, code, strong, em, del] = match;
    if (code !== undefined)        out.push({ type: 'code', text: code });
    else if (strong !== undefined) out.push({ type: 'strong', children: parseInline(strong) });
    else if (em !== undefined)     out.push({ type: 'em', children: parseInline(em) });
    else                           out.push({ type: 'del', children: parseInline(del ?? '') });
    rest = rest.slice(match.index + whole.length);
  }
  if (rest) out.push({ type: 'text', text: rest });
  return out;
}

const HEADING   = /^#{1,6}\s+(.+?)\s*#*$/;
const LIST_ITEM = /^(\s*)(?:[-*•]|(\d{1,3})[.)])\s+(.*)$/;
const QUOTE     = /^>\s?(.*)$/;
const RULE      = /^\s*(?:-{3,}|\*{3,})\s*$/;
const FENCE     = /^\s*```/;
const TABLE_ROW = /^\s*\|/;
const TABLE_SEPARATOR = /^\s*\|?(?:\s*:?-+:?\s*\|)+\s*(?::?-+:?\s*)?$/;

const cells = (line: string): Inline[][] =>
  line.trim().replace(/^\||\|$/g, '').split('|').map((cell) => parseInline(cell.trim()));

export function parseMarkdown(source: string): Block[] {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const blocks: Block[] = [];
  let paragraph: string[] = [];

  const flush = () => {
    if (paragraph.length) blocks.push({ type: 'paragraph', content: parseInline(paragraph.join('\n')) });
    paragraph = [];
  };

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]!;

    if (!line.trim()) { flush(); continue; }
    if (FENCE.test(line)) { flush(); continue; }
    if (RULE.test(line)) { flush(); blocks.push({ type: 'rule' }); continue; }

    const heading = HEADING.exec(line);
    if (heading) { flush(); blocks.push({ type: 'heading', content: parseInline(heading[1]!) }); continue; }

    if (TABLE_ROW.test(line) && TABLE_SEPARATOR.test(lines[i + 1] ?? '')) {
      flush();
      const header = cells(line);
      const rows: Inline[][][] = [];
      i += 1;
      while (TABLE_ROW.test(lines[i + 1] ?? '')) rows.push(cells(lines[(i += 1)]!));
      blocks.push({ type: 'table', header, rows });
      continue;
    }

    const item = LIST_ITEM.exec(line);
    if (item) {
      flush();
      const parsed: ListItem = {
        depth:   Math.min(2, Math.floor(item[1]!.replace(/\t/g, '  ').length / 2)),
        number:  item[2] ? Number(item[2]) : null,
        content: parseInline(item[3]!),
      };
      // Models put blank lines between items; that is still one list.
      const last = blocks[blocks.length - 1];
      if (last?.type === 'list') last.items.push(parsed);
      else blocks.push({ type: 'list', items: [parsed] });
      continue;
    }

    const quote = QUOTE.exec(line);
    if (quote) { flush(); blocks.push({ type: 'quote', content: parseInline(quote[1]!) }); continue; }

    paragraph.push(line.trim());
  }
  flush();
  return blocks;
}

/**
 * Makes half-streamed markdown presentable: closes bold that is still open, and holds
 * back a table until its separator line shows it is one. Without this, asterisks and
 * pipes flash on screen while the answer arrives.
 */
export function settlePartial(source: string): string {
  const lines = source.split('\n');
  let tableStart = lines.length;
  while (tableStart > 0 && TABLE_ROW.test(lines[tableStart - 1]!)) tableStart -= 1;
  const tableLines = lines.length - tableStart;
  if (tableLines > 0 && !(tableLines > 1 && TABLE_SEPARATOR.test(lines[tableStart + 1]!))) lines.length = tableStart;

  const lastLine = lines[lines.length - 1] ?? '';
  if (!lastLine) return lines.join('\n');
  let settled = lastLine.replace(/\*+$/, '');
  if ((settled.match(/\*\*/g)?.length ?? 0) % 2 === 1) settled += '**';
  lines[lines.length - 1] = settled;
  return lines.join('\n');
}
