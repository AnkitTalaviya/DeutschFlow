import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Layers, Sparkles } from 'lucide-react';

import { SEARCH_INDEX } from '../../data/search/index.generated';
import { analyseSentence, type SentenceAnalysis } from '../../lib/search/sentenceAnalysis';
import { colors, fonts, radius } from '../../lib/theme/tokens';

/**
 * What a German sentence is made of, shown above the ordinary search results.
 *
 * Typing a sentence into search used to return nothing at all — the matcher
 * scored the whole string against 507 titles, so only single terms worked.
 *
 * Every grammar row carries the words that triggered it. That is deliberate:
 * this is pattern spotting rather than parsing, it will occasionally be wrong,
 * and a learner who can see *why* it said Perfekt can dismiss it. A bare label
 * with nothing to check would be worse than saying nothing at all.
 */

interface Props {
  sentence: string;
  onOpenTopic: (topicId: string) => void;
  onOpenDeck: (theme: string) => void;
  /** Lets the page hide its own "nothing found" card once this has something. */
  onResult?: (hasFindings: boolean) => void;
}

/** Grammar titles are already in the search index — no extra chunk to load. */
const TOPIC_TITLES = new Map(
  SEARCH_INDEX.filter((e) => e.kind === 'grammar').map((e) => [e.id, e.title]),
);

export function SentenceAnalysisCard({ sentence, onOpenTopic, onOpenDeck, onResult }: Props) {
  const { t } = useTranslation();
  const [analysis, setAnalysis] = useState<SentenceAnalysis | null>(null);

  useEffect(() => {
    let live = true;
    setAnalysis(null);
    analyseSentence(sentence)
      .then((result) => {
        if (!live) return;
        setAnalysis(result);
        onResult?.(result.grammar.length > 0 || result.vocab.length > 0);
      })
      .catch(() => {
        // The index is a lazy chunk; if it fails to load the page still works.
        if (live) onResult?.(false);
      });
    return () => { live = false; };
    // Deliberately keyed on the sentence alone. onResult is a setState function
    // and therefore stable, and re-running this for anything else would refetch
    // the index on unrelated renders.
  }, [sentence, onResult]);

  if (!analysis) return null;
  const { grammar, vocab, decks } = analysis;
  if (grammar.length === 0 && vocab.length === 0) return null;

  return (
    <section
      style={{
        borderRadius: radius.xl,
        background: `linear-gradient(135deg, ${colors.surface.s2} 0%, ${colors.surface.s1} 100%)`,
        border: `1px solid ${colors.brand.coral}44`,
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Sparkles size={13} style={{ color: colors.brand.coral, flexShrink: 0 }} />
        <span style={{
          fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, letterSpacing: '0.12em',
          textTransform: 'uppercase', color: colors.brand.coral,
        }}>
          {t('search.sentence.title')}
        </span>
      </div>

      {/* ── Grammar ──────────────────────────────────────────────────────── */}
      {grammar.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          <Heading>{t('search.sentence.grammarHeading')}</Heading>
          {grammar.map((finding) => (
            <button
              key={`${finding.id}-${finding.evidence}`}
              onClick={() => onOpenTopic(finding.topicIds[0])}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10,
                width: '100%', textAlign: 'left', cursor: 'pointer',
                padding: '10px 12px', borderRadius: 12,
                background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
              }}
            >
              <span style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <span className="wrap-anywhere" style={{
                  fontFamily: fonts.body, fontSize: 13.5, fontWeight: 600, color: colors.text.primary,
                }}>
                  {t(`search.sentence.grammar.${finding.id}`)}
                </span>
                <span className="wrap-anywhere" style={{
                  fontSize: 11.5, color: colors.text.tertiary, lineHeight: 1.4,
                }}>
                  {/* The evidence, then where tapping goes. */}
                  <em style={{ color: colors.brand.coral, fontStyle: 'normal' }}>
                    „{finding.evidence}"
                  </em>
                  {TOPIC_TITLES.has(finding.topicIds[0])
                    ? ` · ${TOPIC_TITLES.get(finding.topicIds[0])}`
                    : ''}
                </span>
              </span>
              <ArrowRight size={13} style={{ color: colors.text.tertiary, flexShrink: 0 }} />
            </button>
          ))}
        </div>
      )}

      {/* ── Words that are already in a deck ─────────────────────────────── */}
      {vocab.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          <Heading>{t('search.sentence.vocabHeading', { count: vocab.length })}</Heading>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {vocab.map((word) => (
              <button
                key={word.headword}
                onClick={() => onOpenDeck(word.themes[0])}
                title={word.themes.join(' · ')}
                style={{
                  display: 'inline-flex', alignItems: 'baseline', gap: 5,
                  padding: '6px 10px', borderRadius: 999, cursor: 'pointer',
                  background: colors.surface.s3, border: `1px solid ${colors.line.soft}`,
                }}
              >
                {word.article && (
                  <span style={{ fontSize: 10.5, color: articleColour(word.article) }}>
                    {word.article}
                  </span>
                )}
                <span style={{ fontSize: 13, color: colors.text.mid }}>{word.headword}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Decks worth studying, and why ────────────────────────────────── */}
      {decks.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          <Heading>{t('search.sentence.deckHeading')}</Heading>
          {decks.map((deck) => (
            <button
              key={deck.theme}
              onClick={() => onOpenDeck(deck.theme)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10,
                width: '100%', textAlign: 'left', cursor: 'pointer',
                padding: '10px 12px', borderRadius: 12,
                background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
              }}
            >
              <span style={{ minWidth: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Layers size={13} style={{ color: colors.semantic.success, flexShrink: 0 }} />
                <span style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span className="wrap-anywhere" style={{
                    fontFamily: fonts.body, fontSize: 13, fontWeight: 600, color: colors.text.primary,
                  }}>
                    {deck.theme}
                  </span>
                  {/* Which words put it here, so the suggestion can be judged. */}
                  <span className="wrap-anywhere" style={{ fontSize: 11, color: colors.text.tertiary }}>
                    {deck.matched.slice(0, 4).join(', ')}
                  </span>
                </span>
              </span>
              <ArrowRight size={13} style={{ color: colors.text.tertiary, flexShrink: 0 }} />
            </button>
          ))}
        </div>
      )}

      <span className="wrap-anywhere" style={{
        fontSize: 11, color: colors.text.quaternary, lineHeight: 1.5,
      }}>
        {t('search.sentence.hint')}
      </span>
    </section>
  );
}

/** The design system defines gender colours; this is what they are for. */
function articleColour(article: string): string {
  if (article === 'der') return colors.gender.der;
  if (article === 'die') return colors.gender.die;
  if (article === 'das') return colors.gender.das;
  return colors.text.tertiary;
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      fontFamily: fonts.mono, fontSize: 9.5, fontWeight: 600, letterSpacing: '0.1em',
      textTransform: 'uppercase', color: colors.text.quaternary,
    }}>
      {children}
    </span>
  );
}
