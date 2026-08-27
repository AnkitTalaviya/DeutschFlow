import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft, BookOpen, GraduationCap, Layers, Search, Settings2, SpellCheck, X,
} from 'lucide-react';

import type { AppView } from '../../types';
import type { SearchEntry } from '../../data/search/index.generated';
import {
  indexSize, searchContent, searchSuggestions, type ResultKind, type SearchHit,
} from '../../lib/search/contentSearch';
import { looksLikeSentence } from '../../lib/search/sentenceAnalysis';
import { SentenceAnalysisCard } from './SentenceAnalysisCard';
import { colors, fonts } from '../../lib/theme/tokens';
import { FLASHCARD_THEME_KEY, TRAINING_TASK_ID_KEY } from '../../lib/search/keys';
import { GRAMMAR_TOPIC_ID_KEY } from '../grammar/GrammarTopicPage';
import { SEARCH_SEED_KEY } from '../layout/TopBar';

/**
 * One search box over everything: decks, grammar, quizzes, exam training and
 * the screens themselves.
 *
 * Results are grouped, not merged. Someone searching „Dativ" is not choosing
 * between a deck and a lesson — they want to see that both exist, and a single
 * ranked list hides exactly that.
 *
 * The matching forgives spelling, because a learner searching for a German word
 * they cannot yet spell is the normal case, not the edge case. When a result
 * only survived because a typo was forgiven the screen says so, rather than
 * silently pretending the query was right.
 */

interface SearchPageProps {
  setView: (view: AppView) => void;
  onBack: () => void;
}

// Labels come from the nav registry, so a search result group is named exactly
// what the destination is named. They used to be hardcoded German inside an
// otherwise translated screen, and 'Flashcard-Decks' was half of each.
const GROUP: Record<ResultKind, { labelKey: string; icon: typeof Layers; accent: string }> = {
  deck:     { labelKey: 'nav.view.srs',        icon: Layers,        accent: colors.semantic.success },
  grammar:  { labelKey: 'nav.view.grammar-browser', icon: BookOpen, accent: colors.semantic.ai },
  quiz:     { labelKey: 'nav.view.quizzes',    icon: GraduationCap, accent: colors.semantic.attention },
  training: { labelKey: 'nav.view.training',   icon: SpellCheck,    accent: colors.brand.coral },
  tool:     { labelKey: 'search.groupAreas',   icon: Settings2,     accent: colors.text.tertiary },
};

/** How many rows a group shows before "show all". */
const PREVIEW = 5;

export function SearchPage({ setView, onBack }: SearchPageProps) {
  const { t } = useTranslation();
  // Opening this screen from the top-bar field should not make the user retype
  // what they already typed, so the bar stashes it and this consumes it once.
  const [query, setQuery] = useState(() => {
    try {
      const seed = window.sessionStorage.getItem(SEARCH_SEED_KEY);
      if (seed) window.sessionStorage.removeItem(SEARCH_SEED_KEY);
      return seed ?? '';
    } catch {
      return '';
    }
  });
  const [expanded, setExpanded] = useState<Set<ResultKind>>(new Set());
  // Whether the sentence breakdown found anything. A full sentence scores zero
  // against the title index, so without this the screen would show a "nothing
  // found" card directly above a populated breakdown.
  const [sentenceFindings, setSentenceFindings] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);
  // A new query invalidates whatever was expanded for the old one.
  useEffect(() => { setExpanded(new Set()); setSentenceFindings(false); }, [query]);

  const outcome = useMemo(() => searchContent(query), [query]);
  const suggestions = useMemo(() => searchSuggestions(), []);
  const counts = useMemo(() => indexSize(), []);

  const open = (kind: ResultKind, entry: SearchEntry) => {
    const stash = (key: string, value: string) => {
      try { window.sessionStorage.setItem(key, value); } catch { /* private mode */ }
    };
    switch (kind) {
      case 'deck':
        stash(FLASHCARD_THEME_KEY, entry.id);
        setView('srs');
        break;
      case 'grammar':
        stash(GRAMMAR_TOPIC_ID_KEY, entry.id);
        setView('grammar-topic');
        break;
      case 'quiz':
        stash(GRAMMAR_TOPIC_ID_KEY, entry.id);
        setView('grammar-quiz');
        break;
      case 'training':
        stash(TRAINING_TASK_ID_KEY, entry.id);
        setView('training');
        break;
      case 'tool':
        setView(entry.id as AppView);
        break;
    }
  };

  const searching = query.trim().length >= 2;
  const trimmed = query.trim();
  const isSentence = looksLikeSentence(trimmed);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 32 }}>
      {/* ── Search bar ───────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button
          onClick={onBack}
          aria-label={t('common.back')}
          style={{
            padding: 10, borderRadius: 12, cursor: 'pointer', display: 'flex', flexShrink: 0,
            background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
            color: colors.text.secondary,
          }}
        >
          <ArrowLeft size={16} />
        </button>
        <div style={{
          flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 9,
          padding: '10px 13px', borderRadius: 14, background: colors.surface.s1,
          border: `1px solid ${query ? colors.brand.coral : colors.line.soft}`,
        }}>
          <Search size={15} style={{ color: colors.text.tertiary, flexShrink: 0 }} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search.placeholder')}
            aria-label={t('search.placeholder')}
            spellCheck={false}
            autoCapitalize="none"
            autoCorrect="off"
            style={{
              flex: 1, minWidth: 0, background: 'transparent', border: 'none', outline: 'none',
              color: colors.text.primary, fontFamily: fonts.body, fontSize: 15,
            }}
          />
          {query && (
            <button
              onClick={() => { setQuery(''); inputRef.current?.focus(); }}
              aria-label={t('common.close')}
              style={{
                display: 'flex', padding: 4, borderRadius: 7, cursor: 'pointer',
                background: 'transparent', border: 'none', color: colors.text.tertiary,
              }}
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* ── Before typing ────────────────────────────────────────────────── */}
      {!searching && (
        <>
          <span className="wrap-anywhere" style={{
            color: colors.text.tertiary, fontSize: 12.5, lineHeight: 1.55, padding: '0 2px',
          }}>
            {t('search.scope', {
              decks: counts.deck,
              grammar: counts.grammar,
              training: counts.training,
            })}
          </span>
          <span style={{
            fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: colors.text.quaternary, marginTop: 4,
          }}>
            {t('search.jumpTo')}
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {suggestions.map((entry) => (
              <Row
                key={entry.id}
                entry={entry}
                accent={GROUP.tool.accent}
                onClick={() => open('tool', entry)}
              />
            ))}
          </div>
        </>
      )}

      {/* ── What the sentence is made of ─────────────────────────────────── */}
      {searching && isSentence && (
        <SentenceAnalysisCard
          sentence={trimmed}
          onOpenTopic={(topicId) => {
            try { window.sessionStorage.setItem(GRAMMAR_TOPIC_ID_KEY, topicId); } catch { /* private mode */ }
            setView('grammar-topic');
          }}
          onOpenDeck={(theme) => {
            try { window.sessionStorage.setItem(FLASHCARD_THEME_KEY, theme); } catch { /* private mode */ }
            setView('srs');
          }}
          onResult={setSentenceFindings}
        />
      )}

      {/* ── Nothing found ────────────────────────────────────────────────── */}
      {searching && outcome.total === 0 && !sentenceFindings && (
        <div style={{
          borderRadius: 16, padding: 18, background: colors.surface.s1,
          border: `1px solid ${colors.line.soft}`, display: 'flex', flexDirection: 'column', gap: 6,
        }}>
          <span style={{ color: colors.text.primary, fontSize: 14.5, fontWeight: 700 }}>
            {t('search.noResults', { query: query.trim() })}
          </span>
          <span className="wrap-anywhere" style={{ color: colors.text.secondary, fontSize: 13, lineHeight: 1.55 }}>
            {t('search.noResultsHint')}
          </span>
          <button
            onClick={() => setView('dictionary')}
            style={{
              alignSelf: 'flex-start', marginTop: 6, padding: '9px 13px', borderRadius: 11,
              cursor: 'pointer', background: colors.surface.s2,
              border: `1px solid ${colors.line.soft}`, color: colors.text.mid,
              fontSize: 13, fontWeight: 600,
            }}
          >
            {t('search.tryDictionary')}
          </button>
        </div>
      )}

      {/* ── Typos were forgiven — say so ─────────────────────────────────── */}
      {searching && outcome.correctedOnly && (
        <div style={{
          borderRadius: 12, padding: '10px 12px', background: colors.brand.coralGlow,
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <SpellCheck size={13} style={{ color: colors.brand.coral, flexShrink: 0 }} />
          <span className="wrap-anywhere" style={{ color: colors.text.mid, fontSize: 12.5 }}>
            {t('search.corrected', { query: query.trim() })}
          </span>
        </div>
      )}

      {/* ── Results, grouped ─────────────────────────────────────────────── */}
      {searching && outcome.groups.map((group) => {
        const meta = GROUP[group.kind];
        const Icon = meta.icon;
        const showAll = expanded.has(group.kind);
        const rows = showAll ? group.hits : group.hits.slice(0, PREVIEW);
        return (
          <div key={group.kind} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
              <Icon size={13} style={{ color: meta.accent, flexShrink: 0 }} />
              <span style={{
                fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
                textTransform: 'uppercase', color: meta.accent,
              }}>
                {t(meta.labelKey)}
              </span>
              <span style={{ fontFamily: fonts.mono, fontSize: 10, color: colors.text.quaternary }}>
                {group.hits.length}
              </span>
            </div>
            {rows.map((hit: SearchHit) => (
              <Row
                key={`${group.kind}-${hit.entry.kind}-${hit.entry.id}`}
                entry={hit.entry}
                accent={meta.accent}
                fuzzy={hit.fuzzy}
                onClick={() => open(group.kind, hit.entry)}
              />
            ))}
            {group.hits.length > PREVIEW && (
              <button
                onClick={() => setExpanded((s) => {
                  const next = new Set(s);
                  if (next.has(group.kind)) next.delete(group.kind); else next.add(group.kind);
                  return next;
                })}
                style={{
                  alignSelf: 'flex-start', padding: '7px 11px', borderRadius: 10, cursor: 'pointer',
                  background: 'transparent', border: `1px dashed ${colors.line.default}`,
                  color: colors.text.secondary, fontSize: 12, fontWeight: 600,
                }}
              >
                {showAll
                  ? t('search.showLess')
                  : t('search.showAll', { count: group.hits.length })}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

function Row({ entry, accent, fuzzy, onClick }: {
  entry: SearchEntry; accent: string; fuzzy?: boolean; onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 11, width: '100%', textAlign: 'left',
        padding: '11px 13px', borderRadius: 12, cursor: 'pointer',
        background: colors.surface.s1, border: `1px solid ${colors.line.soft}`,
      }}
    >
      <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3 }}>
        <span className="wrap-anywhere" style={{
          color: colors.text.primary, fontFamily: fonts.display, fontSize: 15, lineHeight: 1.3,
        }}>
          {entry.title}
        </span>
        {entry.subtitle && (
          <span className="wrap-anywhere" style={{
            color: colors.text.tertiary, fontSize: 12, lineHeight: 1.45,
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>
            {entry.subtitle}
          </span>
        )}
        {(entry.group || fuzzy) && (
          <span style={{
            fontFamily: fonts.mono, fontSize: 9.5, color: colors.text.quaternary, marginTop: 1,
          }}>
            {entry.group}
            {entry.group && fuzzy ? ' · ' : ''}
            {fuzzy ? '≈' : ''}
          </span>
        )}
      </span>
      {entry.level && (
        <span style={{
          flexShrink: 0, padding: '3px 7px', borderRadius: 6,
          fontFamily: fonts.mono, fontSize: 9.5, fontWeight: 700,
          background: `${accent}1A`, color: accent,
        }}>
          {entry.level}
        </span>
      )}
    </button>
  );
}
