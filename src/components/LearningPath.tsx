import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Loader2,
  Search,
  Sparkles,
  Star,
  Trophy,
  X,
} from 'lucide-react';

import { CEFR_LEVEL_DETAILS, CEFR_LEVELS } from '../data/cefrLevels';
import type { GrammarTopicDefinition } from '../data/grammarTopics';
import { useAuth } from '../hooks/useAuth';
import { useContentSearch } from '../hooks/useContentSearch';
import { useGrammarProgress } from '../hooks/useGrammarProgress';
import { useGrammarTopics } from '../hooks/useGrammarTopics';
import { normalizeGrammarTopic } from '../lib/content/appwriteContent';
import { groupTopicsByCategory } from '../lib/grammar/categoryLabels';
import { colors, fonts, radius, transition } from '../lib/theme/tokens';
import type { AppView, CEFRLevel } from '../types';
import { CEFRBadge } from './ui/Badge';
import { GRAMMAR_TOPIC_ID_KEY } from './grammar/GrammarTopicPage';

type GrammarProgressRecord =
  ReturnType<typeof useGrammarProgress>['recordMap'] extends Map<string, infer R> ? R : never;

// ── Per-level accent — colour-codes the CEFR band across the browser ──────────
// A1/A2 mint · B1/B2 amber · C1/C2 indigo (mirrors CEFRBadge).
const LEVEL_ACCENT: Record<CEFRLevel, { c: string; tint: string; ring: string }> = {
  A1: { c: '#6BE2B5', tint: 'rgba(107,226,181,0.12)', ring: 'rgba(107,226,181,0.30)' },
  A2: { c: '#6BE2B5', tint: 'rgba(107,226,181,0.12)', ring: 'rgba(107,226,181,0.30)' },
  B1: { c: '#FFB23E', tint: 'rgba(255,178,62,0.12)',  ring: 'rgba(255,178,62,0.30)' },
  B2: { c: '#FFB23E', tint: 'rgba(255,178,62,0.12)',  ring: 'rgba(255,178,62,0.30)' },
  C1: { c: '#7B8CFF', tint: 'rgba(123,140,255,0.12)', ring: 'rgba(123,140,255,0.30)' },
  C2: { c: '#7B8CFF', tint: 'rgba(123,140,255,0.12)', ring: 'rgba(123,140,255,0.30)' },
};

const eyebrow = {
  fontFamily: fonts.mono,
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: '0.22em',
  textTransform: 'uppercase' as const,
  color: colors.text.tertiary,
  margin: 0,
};

function quizScoreColor(score: number): string {
  if (score >= 85) return colors.semantic.success;
  if (score >= 65) return colors.semantic.attention;
  return colors.semantic.error;
}

// ── Category section ──────────────────────────────────────────────────────────
// Groups the topic list under its authored categories ("A2 Review", "Past
// Tenses", …). Expanded by default so nothing is hidden; collapsing is there for
// levels with 60+ topics.
function CategorySection({
  label,
  accent,
  doneCount,
  total,
  collapsed,
  onToggle,
  children,
}: {
  label: string;
  accent: string;
  doneCount: number;
  total: number;
  collapsed: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  const allDone = total > 0 && doneCount === total;

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <button
        onClick={onToggle}
        aria-expanded={!collapsed}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          width: '100%',
          padding: '10px 14px',
          borderRadius: radius.xl,
          background: colors.surface.s2,
          border: `1px solid ${colors.line.soft}`,
          cursor: 'pointer',
          textAlign: 'left',
          transition: transition('border-color'),
        }}
      >
        <span
          aria-hidden
          style={{
            flexShrink: 0,
            width: 3,
            height: 16,
            borderRadius: radius.full,
            background: accent,
            opacity: allDone ? 1 : 0.6,
          }}
        />
        <span
          className="wrap-anywhere"
          style={{
            flex: 1,
            minWidth: 0,
            fontFamily: fonts.mono,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: colors.text.secondary,
          }}
        >
          {label}
        </span>
        <span
          style={{
            flexShrink: 0,
            fontFamily: fonts.mono,
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.08em',
            color: allDone ? colors.semantic.success : colors.text.quaternary,
          }}
        >
          {doneCount}/{total}
        </span>
        <ChevronDown
          size={15}
          color={colors.text.tertiary}
          style={{
            flexShrink: 0,
            transform: collapsed ? 'rotate(-90deg)' : 'none',
            transition: transition('transform'),
          }}
        />
      </button>
      {!collapsed && <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>{children}</div>}
    </section>
  );
}

// ── Topic card ────────────────────────────────────────────────────────────────
function TopicCard({
  topic,
  progress,
  onOpen,
}: {
  topic: GrammarTopicDefinition;
  progress: GrammarProgressRecord | undefined;
  onOpen: (topic: GrammarTopicDefinition) => void;
}) {
  const { t } = useTranslation();
  const [hover, setHover] = useState(false);
  const accent = LEVEL_ACCENT[topic.level as CEFRLevel] ?? LEVEL_ACCENT.A1;
  const hasQuizScore = typeof progress?.quizBestScore === 'number';
  const done = progress?.completed;

  return (
    <button
      onClick={() => onOpen(topic)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex',
        gap: 14,
        width: '100%',
        textAlign: 'left',
        padding: 16,
        borderRadius: radius['2xl'],
        background: colors.surface.s1,
        border: `1px solid ${hover ? accent.ring : colors.line.default}`,
        cursor: 'pointer',
        transform: hover ? 'translateY(-2px)' : 'none',
        boxShadow: hover ? `0 10px 24px -14px ${accent.c}` : 'none',
        transition: `${transition('transform')}, ${transition('border-color')}, ${transition('box-shadow')}`,
      }}
    >
      {/* Level accent rail */}
      <span
        aria-hidden
        style={{
          flexShrink: 0,
          width: 4,
          alignSelf: 'stretch',
          borderRadius: radius.full,
          background: accent.c,
          opacity: done ? 1 : 0.55,
        }}
      />

      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
          <h3
            className="wrap-anywhere"
            style={{
              flex: 1,
              minWidth: 0,
              fontFamily: fonts.body,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: '-0.01em',
              lineHeight: 1.25,
              color: colors.text.primary,
              margin: 0,
            }}
          >
            {topic.title}
          </h3>
          {/* Status glyph */}
          <span style={{ flexShrink: 0, display: 'inline-flex', gap: 6, marginTop: 1 }}>
            {progress?.completedQuiz && <Trophy size={16} color={colors.brand.coral} />}
            {progress?.difficult && <Star size={16} color={colors.semantic.attention} fill={colors.semantic.attention} />}
            {done && <CheckCircle2 size={16} color={colors.semantic.success} />}
          </span>
        </div>

        <p
          className="wrap-anywhere"
          style={{
            marginTop: 6,
            fontFamily: fonts.body,
            fontSize: 13,
            fontWeight: 500,
            lineHeight: 1.5,
            color: colors.text.secondary,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {topic.summary || t('learningPath.backendTopic')}
        </p>

        <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
          <CEFRBadge level={topic.level} />
          {topic.quiz.length > 0 && (
            <span
              style={{
                fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.04em',
                padding: '3px 8px', borderRadius: radius.sm,
                background: colors.surface.s3, color: colors.text.tertiary,
              }}
            >
              {t('grammarTopic.questions', { count: topic.quiz.length })}
            </span>
          )}
          {hasQuizScore && (
            <span
              style={{
                fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, letterSpacing: '0.04em',
                padding: '3px 8px', borderRadius: radius.sm,
                background: `${quizScoreColor(progress!.quizBestScore ?? 0)}22`,
                color: quizScoreColor(progress!.quizBestScore ?? 0),
              }}
            >
              Quiz {progress!.quizBestScore}%
            </span>
          )}
        </div>
      </div>

      <ChevronRight
        size={18}
        color={hover ? accent.c : colors.text.quaternary}
        style={{ flexShrink: 0, alignSelf: 'center', transition: transition('color') }}
      />
    </button>
  );
}

// ── Level chip in the horizontal selector ─────────────────────────────────────
function LevelChip({
  level,
  isActive,
  isCurrent,
  completed,
  total,
  chipRef,
  onSelect,
}: {
  level: CEFRLevel;
  isActive: boolean;
  isCurrent: boolean;
  completed: number;
  total: number;
  chipRef: (node: HTMLButtonElement | null) => void;
  onSelect: (level: CEFRLevel) => void;
}) {
  const { t } = useTranslation();
  const [hover, setHover] = useState(false);
  const accent = LEVEL_ACCENT[level];
  const pct = isActive && total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <button
      ref={chipRef}
      onClick={() => onSelect(level)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative',
        flexShrink: 0,
        minWidth: 140,
        scrollSnapAlign: 'center',
        textAlign: 'left',
        padding: 16,
        borderRadius: radius['2xl'],
        cursor: 'pointer',
        background: isActive ? accent.tint : colors.surface.s1,
        border: `1px solid ${isActive ? accent.ring : hover ? colors.line.default : colors.line.soft}`,
        boxShadow: isActive ? `0 0 0 3px ${accent.tint}` : 'none',
        transform: !isActive && hover ? 'translateY(-2px)' : 'none',
        transition: `${transition('transform')}, ${transition('border-color')}, ${transition('background')}`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
        <p
          style={{
            fontFamily: fonts.display,
            fontSize: 30,
            fontWeight: 500,
            letterSpacing: '-0.03em',
            lineHeight: 1,
            color: isActive ? accent.c : colors.text.primary,
            margin: 0,
          }}
        >
          {level}
        </p>
        {isCurrent && (
          <span
            style={{
              flexShrink: 0,
              fontFamily: fonts.mono, fontSize: 8, fontWeight: 700,
              letterSpacing: '0.14em', textTransform: 'uppercase',
              padding: '3px 7px', borderRadius: radius.full,
              background: colors.brand.coral, color: '#fff',
            }}
          >
            {t('learningPath.current')}
          </span>
        )}
      </div>
      <p
        style={{
          marginTop: 4, fontFamily: fonts.mono, fontSize: 9, fontWeight: 700,
          letterSpacing: '0.14em', textTransform: 'uppercase', color: colors.text.tertiary,
        }}
      >
        {CEFR_LEVEL_DETAILS[level].label}
      </p>
      <div style={{ marginTop: 12, height: 4, borderRadius: radius.full, background: colors.surface.s3, overflow: 'hidden' }}>
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            borderRadius: radius.full,
            background: isActive ? accent.c : colors.text.quaternary,
            transition: transition('width', 'transition'),
          }}
        />
      </div>
      <p
        style={{
          marginTop: 8, fontFamily: fonts.mono, fontSize: 9, fontWeight: 700,
          letterSpacing: '0.1em', textTransform: 'uppercase',
          color: isActive ? accent.c : colors.text.quaternary,
        }}
      >
        {isActive && total > 0
          ? t('learningPath.completeProgress', { done: completed, total })
          : CEFR_LEVEL_DETAILS[level].label}
      </p>
    </button>
  );
}

export function LearningPath({ setView, onBack }: { setView: (view: AppView) => void; onBack?: () => void }) {
  const { t } = useTranslation();
  const { profile } = useAuth();
  const { recordMap } = useGrammarProgress();
  const [browsingLevel, setBrowsingLevel] = useState<CEFRLevel>(profile?.level ?? 'A1');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocus, setSearchFocus] = useState(false);
  const [collapsedCategories, setCollapsedCategories] = useState<Set<string>>(new Set());
  const detailRef = useRef<HTMLDivElement>(null);
  const levelButtonRefs = useRef<Partial<Record<CEFRLevel, HTMLButtonElement | null>>>({});
  const { topics, loading, error: topicsError } = useGrammarTopics(browsingLevel);
  const { results: searchResults, loading: searchLoading } = useContentSearch(searchQuery);

  useEffect(() => {
    levelButtonRefs.current[browsingLevel]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
    // Categories repeat across levels (Cases, Word Order, …); start each level open.
    setCollapsedCategories(new Set());
  }, [browsingLevel]);

  const completedCount = topics.filter((topic) => recordMap.get(topic.id)?.completed).length;
  const difficultCount = topics.filter((topic) => recordMap.get(topic.id)?.difficult).length;
  const isSearching = searchQuery.trim().length > 0;
  const accent = LEVEL_ACCENT[browsingLevel];
  const grammarSearchResults = useMemo(
    () =>
      searchResults
        .filter((result) => result.type === 'grammar')
        .map((result) => normalizeGrammarTopic(result.item)),
    [searchResults],
  );
  const topicGroups = useMemo(
    () => groupTopicsByCategory(topics, browsingLevel),
    [topics, browsingLevel],
  );
  // A1 topics carry no category — one nameless group means render the flat list.
  const isGrouped = topicGroups.length > 1 || Boolean(topicGroups[0]?.category);

  const toggleCategory = (category: string) => {
    setCollapsedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(category)) next.delete(category);
      else next.add(category);
      return next;
    });
  };

  if (!profile) return null;

  const handleLevelSelect = (level: CEFRLevel) => {
    setBrowsingLevel(level);
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleTopicOpen = (topic: GrammarTopicDefinition) => {
    sessionStorage.setItem(GRAMMAR_TOPIC_ID_KEY, topic.id);
    setView('grammar-topic');
  };

  const cardBase = {
    borderRadius: radius.sheet,
    background: colors.surface.s1,
    border: `1px solid ${colors.line.default}`,
  } as const;

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* ── Hero header ─────────────────────────────────────────────────────── */}
      <header style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            <div
              style={{
                flexShrink: 0, width: 48, height: 48,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: radius.xl, background: colors.brand.coralGlow, color: colors.brand.coral,
              }}
            >
              <BookOpen size={22} />
            </div>
            <div style={{ minWidth: 0 }}>
              <p style={{ ...eyebrow, color: colors.brand.coral }}>{t('learningPath.title')}</p>
              <h1
                style={{
                  marginTop: 2, fontFamily: fonts.display, fontSize: 30, fontWeight: 600,
                  letterSpacing: '-0.03em', lineHeight: 1.05, color: colors.text.primary,
                }}
              >
                {t('learningPath.subtitle')}
              </h1>
            </div>
          </div>
          <button
            onClick={() => (onBack ? onBack() : setView('learn'))}
            style={{
              flexShrink: 0, width: 40, height: 40,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderRadius: radius.lg, background: colors.surface.s2,
              border: `1px solid ${colors.line.default}`, color: colors.text.secondary, cursor: 'pointer',
            }}
            aria-label={t('learningPath.backToCourse')}
          >
            <ArrowLeft size={18} />
          </button>
        </div>

        {/* Search */}
        <div style={{ position: 'relative' }}>
          <Search
            size={16}
            color={searchFocus ? colors.brand.coral : colors.text.tertiary}
            style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', transition: transition('color') }}
          />
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            onFocus={() => setSearchFocus(true)}
            onBlur={() => setSearchFocus(false)}
            placeholder={t('learningPath.searchPlaceholder')}
            style={{
              width: '100%', boxSizing: 'border-box',
              padding: '13px 40px 13px 40px',
              borderRadius: radius.xl,
              background: colors.surface.s1,
              border: `1px solid ${searchFocus ? colors.brand.coral : colors.line.default}`,
              boxShadow: searchFocus ? `0 0 0 3px ${colors.brand.coralGlow}` : 'none',
              fontFamily: fonts.body, fontSize: 14, fontWeight: 500, color: colors.text.primary,
              outline: 'none', transition: `${transition('border-color')}, ${transition('box-shadow')}`,
            }}
          />
          {isSearching && (
            <button
              onClick={() => setSearchQuery('')}
              style={{
                position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
                display: 'flex', padding: 4, borderRadius: radius.sm,
                background: 'none', border: 'none', color: colors.text.tertiary, cursor: 'pointer',
              }}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </header>

      {isSearching ? (
        /* ── Search results ─────────────────────────────────────────────────── */
        <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <p style={{ ...eyebrow, paddingInline: 4 }}>
            {searchLoading
              ? t('learningPath.searching')
              : grammarSearchResults.length === 0
                ? t('learningPath.noResults')
                : t('learningPath.results', { count: grammarSearchResults.length })}
          </p>
          {searchLoading ? (
            <LoadingCard label={t('learningPath.searchingContent')} />
          ) : grammarSearchResults.length > 0 ? (
            grammarSearchResults.map((topic) => (
              <TopicCard key={topic.id} topic={topic} progress={recordMap.get(topic.id)} onOpen={handleTopicOpen} />
            ))
          ) : (
            <EmptyCard label={t('learningPath.noResults')} />
          )}
        </section>
      ) : (
        <>
          {/* ── Level selector ───────────────────────────────────────────────── */}
          <section
            style={{
              marginInline: -16, paddingInline: 16, paddingBottom: 4,
              overflowX: 'auto', scrollSnapType: 'x mandatory', scrollPaddingInline: 16, isolation: 'isolate',
            }}
          >
            <div style={{ display: 'flex', gap: 12, width: 'max-content' }}>
              {CEFR_LEVELS.map((level) => (
                <LevelChip
                  key={level}
                  level={level}
                  isActive={browsingLevel === level}
                  isCurrent={profile.level === level}
                  completed={browsingLevel === level ? completedCount : 0}
                  total={browsingLevel === level ? topics.length : 0}
                  chipRef={(node) => { levelButtonRefs.current[level] = node; }}
                  onSelect={handleLevelSelect}
                />
              ))}
            </div>
          </section>

          <div ref={detailRef} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* ── Level focus hero ───────────────────────────────────────────── */}
            <section
              style={{
                ...cardBase,
                padding: 20,
                background: `linear-gradient(135deg, ${accent.tint}, ${colors.surface.s1} 62%)`,
                borderColor: accent.ring,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    flexShrink: 0, width: 44, height: 44,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    borderRadius: radius.lg, background: accent.tint, color: accent.c,
                  }}
                >
                  <GraduationCap size={20} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={{ ...eyebrow, color: accent.c }}>{t('learningPath.levelFocus', { level: browsingLevel })}</p>
                  <h2
                    style={{
                      marginTop: 3, fontFamily: fonts.display, fontSize: 20, fontWeight: 600,
                      letterSpacing: '-0.02em', lineHeight: 1.15, color: colors.text.primary,
                    }}
                  >
                    {CEFR_LEVEL_DETAILS[browsingLevel].learnerFocus}
                  </h2>
                </div>
              </div>
              <p style={{ marginTop: 14, fontFamily: fonts.body, fontSize: 14, fontWeight: 500, lineHeight: 1.5, color: colors.text.secondary }}>
                {CEFR_LEVEL_DETAILS[browsingLevel].summary}
              </p>

              {/* Stat row */}
              <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
                <StatTile label={t('learningPath.done')} value={completedCount} accent={colors.semantic.success} />
                <StatTile label={t('srs.hard')} value={difficultCount} accent={colors.semantic.attention} />
                <StatTile label={t('learningPath.topics')} value={topics.length} accent={accent.c} />
              </div>
            </section>

            {/* ── Topics list ─────────────────────────────────────────────────── */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', paddingInline: 4 }}>
                <p style={eyebrow}>{t('learningPath.topics')}</p>
                {!loading && topics.length > 0 && (
                  <p style={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: colors.text.quaternary }}>
                    {t('learningPath.completeProgress', { done: completedCount, total: topics.length })}
                  </p>
                )}
              </div>

              {loading ? (
                <LoadingCard label={t('learningPath.loadingTopics', { level: browsingLevel })} />
              ) : topicsError ? (
                <div
                  style={{
                    borderRadius: radius['2xl'], padding: 20, textAlign: 'center',
                    background: 'rgba(255,122,138,0.08)', border: '1px solid rgba(255,122,138,0.22)',
                  }}
                >
                  <p style={{ fontFamily: fonts.body, fontSize: 14, fontWeight: 700, color: colors.semantic.error, margin: 0 }}>
                    {t('learningPath.failedToLoad')}
                  </p>
                  <p style={{ marginTop: 4, fontFamily: fonts.body, fontSize: 12, fontWeight: 500, color: colors.text.tertiary }}>
                    {topicsError}
                  </p>
                </div>
              ) : topics.length > 0 ? (
                isGrouped ? (
                  topicGroups.map((group) => (
                    <CategorySection
                      key={group.category}
                      label={group.label || t('learningPath.topics')}
                      accent={accent.c}
                      doneCount={group.topics.filter((topic) => recordMap.get(topic.id)?.completed).length}
                      total={group.topics.length}
                      collapsed={collapsedCategories.has(group.category)}
                      onToggle={() => toggleCategory(group.category)}
                    >
                      {group.topics.map((topic) => (
                        <TopicCard key={topic.id} topic={topic} progress={recordMap.get(topic.id)} onOpen={handleTopicOpen} />
                      ))}
                    </CategorySection>
                  ))
                ) : (
                  topics.map((topic) => (
                    <TopicCard key={topic.id} topic={topic} progress={recordMap.get(topic.id)} onOpen={handleTopicOpen} />
                  ))
                )
              ) : (
                <EmptyCard label={t('learningPath.noTopicsFound', { level: browsingLevel })} />
              )}
            </section>
          </div>
        </>
      )}
    </div>
  );
}

// ── Small building blocks ─────────────────────────────────────────────────────
function StatTile({ label, value, accent }: { label: string; value: number; accent: string }) {
  return (
    <div
      style={{
        flex: 1, borderRadius: radius.xl, padding: '12px 14px',
        background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
      }}
    >
      <p style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: colors.text.tertiary, margin: 0 }}>
        {label}
      </p>
      <p style={{ marginTop: 4, fontFamily: fonts.mono, fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', color: accent, lineHeight: 1 }}>
        {value}
      </p>
    </div>
  );
}

function LoadingCard({ label }: { label: string }) {
  return (
    <div
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
        borderRadius: radius['2xl'], padding: 24,
        background: colors.surface.s1, border: `1px solid ${colors.line.default}`,
        fontFamily: fonts.body, fontSize: 14, fontWeight: 600, color: colors.text.secondary,
      }}
    >
      <Loader2 size={18} className="animate-spin" color={colors.brand.coral} />
      {label}
    </div>
  );
}

function EmptyCard({ label }: { label: string }) {
  return (
    <div
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        borderRadius: radius['2xl'], padding: 28, textAlign: 'center',
        background: colors.surface.s1, border: `1px dashed ${colors.line.default}`,
      }}
    >
      <Sparkles size={20} color={colors.text.quaternary} />
      <p style={{ fontFamily: fonts.body, fontSize: 13, fontWeight: 600, color: colors.text.tertiary, margin: 0 }}>
        {label}
      </p>
    </div>
  );
}
