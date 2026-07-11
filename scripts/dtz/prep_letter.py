#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Extract one letter's worth of entries from the DTZ Wortliste PDF and dump a
readable listing + structured JSON so a deck can be authored.

Usage:
    pip install pymupdf
    python scripts/dtz/prep_letter.py <letter> [outdir]

Example:
    python scripts/dtz/prep_letter.py e /tmp/dtz
    -> writes /tmp/dtz/e_full.txt   (human-readable listing to author from)
       and    /tmp/dtz/e_struct.json (parsed entries: pos, forms, article, examples)

The PDF is a two-column layout; each main column has a headword sub-column and
an example sub-column. Verbs wrap their conjugation to a 2nd line whose first
line ends with a comma. See README.md in this folder for the deck schema.
"""
import json, os, re, sys, tempfile

try:
    import fitz  # PyMuPDF
except ImportError:
    sys.exit("PyMuPDF is required. Run: pip install pymupdf")

HERE = os.path.dirname(os.path.abspath(__file__))
PDF = os.path.normpath(os.path.join(HERE, '..', '..', 'src', 'data', 'flashcards', 'dtz_wortliste.pdf'))

# x-boundaries (points) validated on this A4 PDF (595 wide). Page splits at 297;
# each main column = [headword sub-col][example sub-col].
LEFT_HW, LEFT_EX = (30, 149), (149, 297)
RIGHT_HW, RIGHT_EX = (297, 408), (408, 596)


def col_lines(words, hw_lo, hw_hi, ex_lo, ex_hi):
    from collections import defaultdict
    lines = defaultdict(list)
    for w in words:
        if w[0] < hw_lo or w[0] >= ex_hi:
            continue
        lines[round(w[1])].append(w)
    merged = []
    for y in sorted(lines):
        if merged and y - merged[-1][0] <= 3:
            merged[-1][1].extend(lines[y])
        else:
            merged.append([y, list(lines[y])])
    out = []
    for y, ws in merged:
        hw = [w for w in sorted(ws, key=lambda w: w[0]) if hw_lo <= w[0] < hw_hi]
        ex = [w for w in sorted(ws, key=lambda w: w[0]) if ex_lo <= w[0] < ex_hi]
        out.append((y, ' '.join(w[4] for w in hw).strip(), ' '.join(w[4] for w in ex).strip()))
    return out


def build_entries(lines):
    entries, cur = [], None
    for _y, hw, ex in lines:
        if hw:
            if len(hw) == 1 and hw.isalpha() and hw.isupper():  # A/B/C… divider
                cur = None
                continue
            if cur is not None and cur['headword'].endswith(','):
                cur['headword'] = (cur['headword'] + ' ' + hw).strip()
            else:
                if cur:
                    entries.append(cur)
                cur = {'headword': hw, 'example': ''}
        if ex and cur is not None:
            cur['example'] = (cur['example'] + ' ' + ex).strip()
    if cur:
        entries.append(cur)
    return entries


def all_entries():
    doc = fitz.open(PDF)
    out = []
    for pno in range(len(doc)):
        words = [w for w in doc[pno].get_text('words') if 118 < w[1] < 792]
        left = [w for w in words if w[0] < 297]
        right = [w for w in words if w[0] >= 297]
        for col, (hl, hh), (el, eh) in ((left, LEFT_HW, LEFT_EX), (right, RIGHT_HW, RIGHT_EX)):
            for e in build_entries(col_lines(col, hl, hh, el, eh)):
                e['page'] = pno + 1
                out.append(e)
    return out


def firstl(hw):
    s = hw
    # The Wortliste alphabetises reflexive/placeholder entries by the *following*
    # word (e.g. "sich amüsieren" sits under A, "jdn. loben" under L). Strip those
    # leading markers so the letter key is the real headword — otherwise scattered
    # "sich …" verbs make the S section look like it starts at the very top.
    for a in ('der ', 'die ', 'das ', '(der) ', '(die) ', '(das) ',
              'sich ', '(sich) ', 'jdn. ', 'jdm. ', 'jemanden ', 'jemandem ', 'etwas '):
        if s.startswith(a):
            s = s[len(a):]
            break
    c = s.lstrip('(')[:1].lower()
    return {'ä': 'a', 'ö': 'o', 'ü': 'u'}.get(c, c)


AUX = ('hat', 'ist', 'haben', 'sind', 'hat/ist', 'ist/hat')


def parse(hw):
    hw = re.sub(r'\s+', ' ', hw).strip()
    parts = [p.strip() for p in hw.split(',')]
    m = re.match(r'^\(?(der|die|das)\)?\s+(\S+)$', parts[0])
    if m:
        return {'pos': 'noun', 'article': m.group(1), 'word': m.group(2),
                'plural_note': parts[1] if len(parts) > 1 else '',
                'extra': ', '.join(parts[2:]) if len(parts) > 2 else ''}
    if len(parts) >= 4 and parts[-1].split(' ')[0] in AUX:
        return {'pos': 'verb', 'infinitive': parts[0], 'present': parts[1],
                'preterite': parts[2], 'perfect': parts[-1]}
    return {'pos': 'other', 'word': parts[0], 'extra': ', '.join(parts[1:])}


def split_ex(text):
    text = re.sub(r'\s+', ' ', text).strip()
    if not text:
        return []
    if re.match(r'^\s*1\.\s', text):
        return [p.strip() for p in re.split(r'\s*\d+\.\s+', text) if p.strip()]
    return [text]


def main():
    if len(sys.argv) < 2:
        sys.exit("usage: python scripts/dtz/prep_letter.py <letter> [outdir]")
    letter = sys.argv[1].lower()
    outdir = sys.argv[2] if len(sys.argv) > 2 else os.path.join(tempfile.gettempdir(), 'dtz')
    os.makedirs(outdir, exist_ok=True)

    E = all_entries()
    nxt = chr(ord(letter) + 1)
    fls = [firstl(e['headword']) for e in E]

    # A section begins where the letter starts a *dense* run — this pins the real
    # alphabetical block while ignoring isolated cross-letter headwords ("ein
    # bisschen" in B) and small themed boxes (e.g. an "S-Bahn / Straßenbahn /
    # U-Bahn" transport box sitting inside the B section). Falls back to the old
    # "twice in a row" rule, then a single match, for very small letters (Q, X…).
    def run_start(target, frm=0, window=20, ratio=0.6):
        for i in range(frm, len(E) - 1):
            if fls[i] == target and fls[i + 1] == target:
                win = fls[i:i + window]
                if win.count(target) >= len(win) * ratio:
                    return i
        for i in range(frm, len(E) - 1):   # fallback: twice in a row
            if fls[i] == target and fls[i + 1] == target:
                return i
        for i in range(frm, len(E)):        # fallback: first single match
            if fls[i] == target:
                return i
        return len(E)

    start = run_start(letter)

    # The section ends at the next *non-empty* letter's dense run (skipping
    # letters with no entries, e.g. X/Y), capped by the start of any back-matter
    # (appendix / bibliography / ISBNs), whose headwords begin with a digit.
    def find_stop(start):
        bm = next((i for i in range(start + 1, len(E))
                   if re.match(r'^\s*(\d|ISBN|978)', E[i]['headword'])), len(E))
        for i in range(start + 1, bm):
            c = fls[i]
            if c.isalpha() and c > letter:
                win = fls[i:i + 20]
                if win.count(c) >= len(win) * 0.6:
                    return min(i, bm)
        return bm

    stop = find_stop(start)
    block = E[start:stop]

    struct = []
    for e in block:
        p = parse(e['headword'])
        p['raw'] = e['headword']
        p['examples'] = split_ex(e.get('example', ''))
        p['page'] = e['page']
        struct.append(p)

    from collections import Counter
    struct_path = os.path.join(outdir, f'{letter}_struct.json')
    full_path = os.path.join(outdir, f'{letter}_full.txt')
    json.dump(struct, open(struct_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

    lines = []
    for i, p in enumerate(struct):
        if p['pos'] == 'verb':
            h = f"[{i:3}] V  {p['infinitive']}  ||  {p['present']} | {p['preterite']} | {p['perfect']}"
        elif p['pos'] == 'noun':
            h = f"[{i:3}] N  {p['article']} {p['word']}  [{p['plural_note']}]" + (f" ({p['extra']})" if p['extra'] else '')
        else:
            h = f"[{i:3}] O  {p['word']}" + (f"  [{p['extra']}]" if p['extra'] else '')
        lines.append(h)
        for j, ex in enumerate(p['examples']):
            lines.append(f"      e{j+1}: {ex}")
    open(full_path, 'w', encoding='utf-8').write('\n'.join(lines))

    idx = E.index(block[-1]) if block else -1
    print(f"letter {letter.upper()}: {len(block)} entries | POS: {dict(Counter(p['pos'] for p in struct))}")
    print("FIRST 3:", [b['headword'] for b in block[:3]])
    print("LAST 3 :", [b['headword'] for b in block[-3:]])
    print("NEXT after block:", E[idx + 1]['headword'] if 0 <= idx + 1 < len(E) else 'END')
    print("wrote:", struct_path)
    print("wrote:", full_path)


if __name__ == '__main__':
    main()
