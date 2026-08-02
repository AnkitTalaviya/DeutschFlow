import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, Eye } from 'lucide-react';

import type { GrammarExample } from '../../data/grammarTopics';
import { cn } from '../../lib/utils';
import { colors, fonts } from '../../lib/theme/tokens';

/**
 * The Muster step.
 *
 * It used to print every pattern at once as identical grey lines — up to 16 on
 * one screen for the Satzbausteine topics — with nothing to do and no example
 * of a pattern actually in use. An abstract skeleton like
 * "weil + Subjekt + Objekt + Partizip II + Hilfsverb" teaches very little on
 * its own; you have to see it filled in.
 *
 * So: three at a time, the rest behind a expander, and each one taps open to a
 * real sentence from the topic's own examples. The two pattern shapes in the
 * data get different treatments — slot chips for the "A + B + C" structures,
 * highlighted gaps for the sentence frames.
 */

// Role → colour, so the same part of speech is always the same colour.
const ROLE_TONE: [RegExp, string][] = [
  [/^(Subjekt|Person|man|ich|wir)$/i, colors.semantic.ai],
  [/(Verb|Hilfsverb|Modalverb|Infinitiv|Partizip|werden|sein|haben)/i, colors.brand.coral],
  [/(Objekt|Akkusativ|Dativ|Genitiv|Nomen)/i, colors.semantic.success],
  [/^(weil|dass|wenn|ob|obwohl|damit|nachdem|bevor|während|seit|als)$/i, colors.semantic.attention],
];

function toneFor(part: string): string | null {
  for (const [re, tone] of ROLE_TONE) if (re.test(part.trim())) return tone;
  return null;
}

/** "weil + Subjekt + Partizip II + Hilfsverb" → coloured slot chips. */
function SlotChips({ pattern }: { pattern: string }) {
  const parts = pattern.split('+').map((p) => p.trim()).filter(Boolean);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, alignItems: 'center' }}>
      {parts.map((p, i) => {
        const tone = toneFor(p);
        return (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            {i > 0 && <span style={{ color: colors.text.quaternary, fontSize: 12 }}>›</span>}
            <span style={{
              padding: '5px 9px', borderRadius: 7,
              fontFamily: tone ? fonts.body : fonts.display,
              fontSize: 12.5, fontWeight: tone ? 700 : 500,
              background: tone ? `${tone}1F` : colors.surface.s3,
              color: tone ?? colors.text.primary,
              whiteSpace: 'nowrap',
            }}>
              {p}
            </span>
          </span>
        );
      })}
    </div>
  );
}

/** A sentence frame with its gaps shown as gaps rather than as "…". */
function FrameLine({ pattern }: { pattern: string }) {
  const bits = pattern.split(/(…|\.\.\.)/g);
  return (
    <span className="wrap-anywhere" style={{
      fontFamily: fonts.display, fontSize: 15.5, lineHeight: 1.55, color: colors.text.primary,
    }}>
      {bits.map((b, i) =>
        b === '…' || b === '...' ? (
          <span key={i} style={{
            display: 'inline-block', minWidth: 34, height: 3, borderRadius: 2,
            background: colors.brand.coral, opacity: 0.5, margin: '0 4px 4px',
            verticalAlign: 'middle',
          }} />
        ) : (
          <span key={i}>{b}</span>
        ),
      )}
    </span>
  );
}

const PLACEHOLDER = /^(…|\.\.\.|\+|\/|etw\.?|jmd\.?|Subjekt|Verb|Objekt|Nomen|Person|Akk\.?|Dat\.?|Gen\.?)$/i;

/** Best-matching example for a pattern, by overlap of its distinctive words. */
function matchExample(pattern: string, examples: GrammarExample[]): GrammarExample | null {
  const words = pattern
    .replace(/[…(),.?!„“"]/g, ' ')
    .split(/[\s/+]+/)
    .map((w) => w.trim())
    .filter((w) => w.length > 2 && !PLACEHOLDER.test(w));
  if (words.length === 0) return null;

  let best: GrammarExample | null = null;
  let bestScore = 0;
  for (const ex of examples) {
    const hay = ex.german.toLowerCase();
    let score = 0;
    for (const w of words) if (hay.includes(w.toLowerCase())) score += w.length;
    if (score > bestScore) { bestScore = score; best = ex; }
  }

  // Slot patterns ("weil + Subjekt + Partizip II + Hilfsverb") are nearly all
  // role names, so their only literal word is usually the connector. One
  // connector is a legitimate match there — it is exactly the structure being
  // shown. Sentence frames carry real words, so they must clear a higher bar
  // or an unrelated example gets attached.
  const minScore = pattern.includes(' + ') ? 4 : 8;
  return bestScore >= minScore ? best : null;
}

export function PatternCards({ patterns, examples, exampleNotes, textClass }: {
  patterns: string[];
  examples: GrammarExample[];
  exampleNotes?: Record<string, string>;
  textClass: string;
}) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<Set<number>>(new Set());

  const withExamples = useMemo(
    () => patterns.map((p) => ({ pattern: p, example: matchExample(p, examples) })),
    [patterns, examples],
  );

  const VISIBLE = 3;
  const shown = expanded ? withExamples : withExamples.slice(0, VISIBLE);
  const hidden = withExamples.length - shown.length;

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {shown.map((row, i) => {
        const isOpen = open.has(i);
        const isChips = row.pattern.includes(' + ');
        return (
          <div key={i} style={{
            borderRadius: 14, background: colors.surface.s2,
            border: `1px solid ${isOpen ? `${colors.brand.coral}44` : colors.line.soft}`,
            overflow: 'hidden', transition: 'border-color 200ms',
          }}>
            <button
              onClick={() => row.example && toggle(i)}
              disabled={!row.example}
              aria-expanded={isOpen}
              style={{
                width: '100%', textAlign: 'left', background: 'none', border: 'none',
                padding: '12px 13px', cursor: row.example ? 'pointer' : 'default',
                display: 'flex', alignItems: 'flex-start', gap: 10,
              }}
            >
              <span style={{
                fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, color: colors.text.quaternary,
                marginTop: 3, flexShrink: 0,
              }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                {isChips ? <SlotChips pattern={row.pattern} /> : <FrameLine pattern={row.pattern} />}
              </span>
              {row.example && (
                <Eye
                  size={13}
                  style={{
                    color: isOpen ? colors.brand.coral : colors.text.quaternary,
                    marginTop: 4, flexShrink: 0,
                  }}
                />
              )}
            </button>

            {isOpen && row.example && (
              <div style={{
                padding: '0 13px 12px 45px', display: 'flex', flexDirection: 'column', gap: 3,
              }}>
                <span className="wrap-anywhere" style={{
                  fontFamily: fonts.display, fontSize: 15, lineHeight: 1.45,
                  color: colors.brand.coral,
                }}>
                  {row.example.german}
                </span>
                <span className={cn('wrap-anywhere', textClass)} style={{ color: colors.text.secondary }}>
                  {exampleNotes?.[row.example.german] ?? row.example.english}
                </span>
              </div>
            )}
          </div>
        );
      })}

      {hidden > 0 && (
        <button
          onClick={() => setExpanded(true)}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            padding: '11px 14px', borderRadius: 12, cursor: 'pointer',
            background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
            color: colors.text.mid, fontWeight: 600, fontSize: 13,
          }}
        >
          <ChevronDown size={14} />
          {t('grammarLesson.morePatterns', { count: hidden })}
        </button>
      )}

      <span style={{
        fontFamily: fonts.mono, fontSize: 9.5, letterSpacing: '0.08em',
        textTransform: 'uppercase', color: colors.text.quaternary,
      }}>
        {t('grammarLesson.tapForExample')}
      </span>
    </div>
  );
}
