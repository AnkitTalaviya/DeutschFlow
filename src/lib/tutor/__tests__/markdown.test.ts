import { describe, expect, it } from 'vitest';

import { parseInline, parseMarkdown, settlePartial, type Inline } from '../markdown';

const plain = (nodes: Inline[]): string =>
  nodes.map((n) => ('text' in n ? n.text : `<${n.type}>${plain(n.children)}</${n.type}>`)).join('');

describe('parseInline', () => {
  it.each([
    ['**dem** Mann', '<strong>dem</strong> Mann'],
    ['*Ich fahre **mit dem** Bus.*', '<em>Ich fahre <strong>mit dem</strong> Bus.</em>'],
    ['**Dativ *oder* Akkusativ**', '<strong>Dativ <em>oder</em> Akkusativ</strong>'],
    ['~~habe gegangen~~ → bin gegangen', '<del>habe gegangen</del> → bin gegangen'],
    ['3 * 4 = 12', '3 * 4 = 12'],
    ['Ich fahre mit ___ Bus.', 'Ich fahre mit ___ Bus.'],
  ])('%s', (source, expected) => {
    expect(plain(parseInline(source))).toBe(expected);
  });

  it('leaves links and HTML as text', () => {
    expect(parseInline('<img src=x onerror=alert(1)>')).toEqual([{ type: 'text', text: '<img src=x onerror=alert(1)>' }]);
    expect(plain(parseInline('[here](https://example.com)'))).toBe('[here](https://example.com)');
  });
});

describe('parseMarkdown', () => {
  it('reads a case table', () => {
    const [table] = parseMarkdown('| | der | die |\n|---|---|---|\n| Dativ | **dem** | der |');
    expect(table).toMatchObject({ type: 'table' });
    if (table?.type !== 'table') return;
    expect(table.header.map(plain)).toEqual(['', 'der', 'die']);
    expect(table.rows.map((r) => r.map(plain))).toEqual([['Dativ', '<strong>dem</strong>', 'der']]);
  });

  it('keeps a numbered list together across blank lines, with its own numbers', () => {
    const blocks = parseMarkdown('1. weil\n\n2. denn\n   - Position 0');
    expect(blocks).toHaveLength(1);
    expect(blocks[0]).toMatchObject({ type: 'list', items: [{ number: 1, depth: 0 }, { number: 2, depth: 0 }, { number: null, depth: 1 }] });
  });

  it('separates paragraphs and keeps single line breaks', () => {
    const blocks = parseMarkdown('Falsch: a\nRichtig: b\n\nNeu');
    expect(blocks.map((b) => (b.type === 'paragraph' ? plain(b.content) : b.type))).toEqual(['Falsch: a\nRichtig: b', 'Neu']);
  });
});

describe('settlePartial', () => {
  it.each([
    ['Ich fahre **mit de', 'Ich fahre **mit de**'],
    ['Ich fahre **mit dem*', 'Ich fahre **mit dem**'],
    ['Ich fahre **mit dem** Bus', 'Ich fahre **mit dem** Bus'],
    ['Ich fahre **', 'Ich fahre '],
  ])('closes open bold: %s', (source, expected) => {
    expect(settlePartial(source)).toBe(expected);
  });

  it('holds a table back until it is recognisable as one', () => {
    expect(settlePartial('Hier:\n| | der |')).toBe('Hier:');
    expect(settlePartial('Hier:\n| | der |\n|---|---|\n| Dat')).toContain('| Dat');
  });
});
