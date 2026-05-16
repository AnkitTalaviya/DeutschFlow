import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  Search,
  Star,
  X,
} from 'lucide-react';

import { CEFR_LEVEL_DETAILS, CEFR_LEVELS } from '../data/cefrLevels';
import type { GrammarTopicDefinition } from '../data/grammarTopics';
import { useAuth } from '../hooks/useAuth';
import { useContentSearch } from '../hooks/useContentSearch';
import { useGrammarProgress } from '../hooks/useGrammarProgress';
import { useGrammarTopics } from '../hooks/useGrammarTopics';
import { normalizeGrammarTopic } from '../lib/content/appwriteContent';
import { cn } from '../lib/utils';
import type { AppView, CEFRLevel } from '../types';
import { GRAMMAR_TOPIC_ID_KEY } from './grammar/GrammarTopicPage';

function TopicCard({
  topic,
  progress,
  index,
  onOpen,
}: {
  topic: GrammarTopicDefinition;
  progress: ReturnType<typeof useGrammarProgress>['recordMap'] extends Map<string, infer R> ? R | undefined : never;
  index: number;
  onOpen: (topic: GrammarTopicDefinition) => void;
}) {
  const hasQuizScore = typeof progress?.quizBestScore === 'number';
  const isDone = Boolean(progress?.completed);
  const isHard = Boolean(progress?.difficult);

  return (
    <button
      onClick={() => onOpen(topic)}
      className="w-full flex items-start gap-4 text-left py-4 group transition-colors hover:bg-[rgba(201,162,78,0.04)] px-1 rounded-xl"
    >
      {/* Left connector */}
      <div className="flex flex-col items-center shrink-0 pt-0.5" style={{ width: '28px' }}>
        <div className={cn(
          'w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0',
          isDone
            ? 'border-[#3B7A4D] bg-[#3B7A4D]'
            : isHard
              ? 'border-[#C9A24E] bg-[rgba(201,162,78,0.18)]'
              : 'border-[rgba(14,37,71,0.20)] dark:border-[rgba(250,246,236,0.20)] bg-transparent'
        )}>
          {isDone && <CheckCircle2 size={11} className="text-white" />}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <em className="font-serif text-[13px] italic text-[#C9A24E] shrink-0">
                {String(index + 1).padStart(2, '0')}
              </em>
              <h3 className="text-sm font-semibold text-[#0E2547] dark:text-[#FAF6EC] leading-tight">
                {topic.title}
              </h3>
            </div>
            <p className="text-[11px] font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              {topic.summary || 'Grammar lesson from the content library.'}
            </p>
          </div>
          {/* Status badge */}
          <div className="shrink-0 flex items-center gap-1.5">
            {isDone && (
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] px-2 py-0.5 rounded-sm bg-[rgba(59,122,77,0.12)] text-[#3B7A4D] border border-[rgba(59,122,77,0.30)]">
                ✓
              </span>
            )}
            {isHard && <Star size={12} className="text-[#C9A24E]" fill="currentColor" />}
            {hasQuizScore && (
              <span className={cn(
                'text-[9px] font-bold uppercase tracking-[0.16em] px-2 py-0.5 rounded-sm border',
                (progress.quizBestScore ?? 0) >= 85
                  ? 'bg-[rgba(59,122,77,0.12)] text-[#3B7A4D] border-[rgba(59,122,77,0.30)]'
                  : 'bg-[rgba(201,162,78,0.12)] text-[#A8842F] border-[rgba(201,162,78,0.30)]'
              )}>
                {progress.quizBestScore}%
              </span>
            )}
          </div>
        </div>
      </div>
    </button>
  );
}

export function LearningPath({ setView }: { setView: (view: AppView) => void }) {
  const { profile } = useAuth();
  const { recordMap } = useGrammarProgress();
  const [browsingLevel, setBrowsingLevel] = useState<CEFRLevel>(profile?.level ?? 'A1');
  const [searchQuery, setSearchQuery] = useState('');
  const detailRef = useRef<HTMLDivElement>(null);
  const levelButtonRefs = useRef<Partial<Record<CEFRLevel, HTMLButtonElement | null>>>({});
  const { topics, loading, error: topicsError } = useGrammarTopics(browsingLevel);
  const {
    results: searchResults,
    loading: searchLoading,
  } = useContentSearch(searchQuery);

  useEffect(() => {
    levelButtonRefs.current[browsingLevel]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }, [browsingLevel]);

  const completedCount = topics.filter((topic) => recordMap.get(topic.id)?.completed).length;
  const difficultCount = topics.filter((topic) => recordMap.get(topic.id)?.difficult).length;
  const isSearching = searchQuery.trim().length > 0;
  const grammarSearchResults = useMemo(
    () =>
      searchResults
        .filter((result) => result.type === 'grammar')
        .map((result) => normalizeGrammarTopic(result.item)),
    [searchResults],
  );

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

  return (
    <div className="mx-auto max-w-3xl bg-[#FAF6EC] dark:bg-[#0E2547] min-h-screen">
      {/* Status bar spacer */}
      <div className="h-14" />

      {/* Editorial header */}
      <div className="flex items-center justify-between px-5 h-11 mb-4">
        <div className="flex items-center gap-2.5">
          <svg width="22" height="22" viewBox="0 0 40 40">
            <rect x="1" y="1" width="38" height="38" rx="9" fill="currentColor" className="text-[#0E2547] dark:text-[#FAF6EC]"/>
            <path d="M11 10h10c5 0 9 4.4 9 10s-4 10-9 10H11V10Zm5 4v12h4.5c2.7 0 4.7-2.6 4.7-6S23.2 14 20.5 14H16Z" fill="#C9A24E"/>
            <rect x="10" y="9" width="3" height="1.5" fill="#C9A24E"/>
            <rect x="10" y="29.5" width="3" height="1.5" fill="#C9A24E"/>
          </svg>
          <span className="font-serif text-lg font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">
            Deutsch<em className="text-[#C9A24E] not-italic font-medium">Flow</em>
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSearchQuery(isSearching ? '' : '🔍')}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] text-[#0E2547] dark:text-[#FAF6EC]"
          aria-label="Search"
        >
          <Search size={16} />
        </button>
      </div>

      <div className="px-5 pb-28 space-y-6">

        {/* Big serif headline */}
        <div>
          <p className="df-eyebrow mb-1">Grammatikbibliothek</p>
          <h1 className="font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]" style={{ fontSize: '32px', lineHeight: 1.15 }}>
            Die deutsche Sprache,{' '}
            <em style={{ fontStyle: 'italic', color: '#C9A24E' }}>von A1 bis C2.</em>
          </h1>
        </div>

        {/* Gold rule divider */}
        <div className="df-gold-rule" />

        {/* Search bar */}
        <div className="relative">
          <Search
            size={14}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]"
          />
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Grammatikthemen durchsuchen..."
            className="w-full rounded-xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] py-3 pl-10 pr-10 text-sm font-medium text-[#0E2547] dark:text-[#FAF6EC] placeholder:text-[rgba(14,37,71,0.38)] dark:placeholder:text-[rgba(250,246,236,0.38)] focus:border-[rgba(201,162,78,0.60)] focus:outline-none transition-colors"
          />
          {isSearching && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {isSearching ? (
          <section className="space-y-3">
            <p className="df-eyebrow">
              {searchLoading
                ? 'Suche läuft...'
                : grammarSearchResults.length === 0
                  ? 'Keine Ergebnisse'
                  : `${grammarSearchResults.length} Ergebnis${grammarSearchResults.length !== 1 ? 'se' : ''}`}
            </p>
            <div className="divide-y divide-[rgba(14,37,71,0.06)] dark:divide-[rgba(250,246,236,0.06)]">
              {searchLoading ? (
                <div className="flex items-center justify-center gap-3 py-8 text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                  <Loader2 size={18} className="animate-spin text-[#C9A24E]" />
                  Inhalte werden durchsucht...
                </div>
              ) : grammarSearchResults.length > 0 ? (
                grammarSearchResults.map((topic, idx) => (
                  <TopicCard
                    key={topic.id}
                    topic={topic}
                    progress={recordMap.get(topic.id)}
                    index={idx}
                    onOpen={handleTopicOpen}
                  />
                ))
              ) : (
                <div className="py-10 text-center text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                  Diese Aktivität kommt bald.
                </div>
              )}
            </div>
          </section>
        ) : (
          <>
            {/* CEFR pill row */}
            <div className="flex rounded-full border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-[#FBF8F1] dark:bg-[rgba(250,246,236,0.04)] overflow-hidden">
              {CEFR_LEVELS.map((level) => {
                const isActive = browsingLevel === level;
                return (
                  <button
                    key={level}
                    ref={(node) => { levelButtonRefs.current[level] = node; }}
                    onClick={() => handleLevelSelect(level)}
                    className={cn(
                      'flex-1 text-center py-2 text-[11px] font-bold transition-all duration-200',
                      isActive
                        ? 'bg-[#0E2547] dark:bg-[#FAF6EC] text-[#C9A24E] dark:text-[#0E2547] rounded-full'
                        : 'text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]'
                    )}
                  >
                    {level}
                  </button>
                );
              })}
            </div>

            {/* Level summary card */}
            <div className="rounded-2xl bg-[#0E2547] dark:bg-[#16315A] border border-[rgba(201,162,78,0.20)] p-5">
              <p className="df-eyebrow mb-2">{browsingLevel} · Fokus</p>
              <h2 className="font-serif text-[22px] font-semibold text-[#FAF6EC] leading-tight mb-2">
                <em style={{ fontStyle: 'italic', color: '#C9A24E' }}>{browsingLevel}</em> {CEFR_LEVEL_DETAILS[browsingLevel].learnerFocus}
              </h2>
              <p className="text-sm font-medium text-[rgba(250,246,236,0.55)] mb-4 leading-relaxed">
                {CEFR_LEVEL_DETAILS[browsingLevel].summary}
              </p>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="text-center">
                  <p className="font-serif text-[28px] font-semibold text-[#FAF6EC] leading-none">{completedCount}</p>
                  <p className="df-eyebrow mt-0.5" style={{ letterSpacing: '0.18em' }}>Erledigt</p>
                </div>
                <div className="text-center">
                  <p className="font-serif text-[28px] font-semibold text-[#FAF6EC] leading-none">{difficultCount}</p>
                  <p className="df-eyebrow mt-0.5" style={{ letterSpacing: '0.18em' }}>Schwer</p>
                </div>
              </div>
              {/* Progress bar */}
              <div className="h-0.5 bg-[rgba(250,246,236,0.15)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#C9A24E] transition-all duration-700"
                  style={{ width: topics.length > 0 ? `${Math.round((completedCount / topics.length) * 100)}%` : '0%' }}
                />
              </div>
            </div>

            {/* Topics list */}
            <div ref={detailRef}>
              <p className="df-eyebrow mb-3">Themen</p>
              <div className="bg-white dark:bg-[#16315A] rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] overflow-hidden">
                {loading ? (
                  <div className="flex items-center justify-center gap-3 p-8 text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                    <Loader2 size={18} className="animate-spin text-[#C9A24E]" />
                    {browsingLevel}-Grammatikthemen werden geladen...
                  </div>
                ) : topicsError ? (
                  <div className="p-6 text-center">
                    <p className="text-sm font-semibold text-[#B3232A]">Grammatikthemen konnten nicht geladen werden</p>
                    <p className="mt-1 text-xs font-medium text-[rgba(179,35,42,0.70)]">{topicsError}</p>
                  </div>
                ) : topics.length > 0 ? (
                  <div className="px-4 divide-y divide-[rgba(14,37,71,0.06)] dark:divide-[rgba(250,246,236,0.06)]">
                    {topics.map((topic, idx) => (
                      <TopicCard
                        key={topic.id}
                        topic={topic}
                        progress={recordMap.get(topic.id)}
                        index={idx}
                        onOpen={handleTopicOpen}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                    Keine Grammatikthemen für {browsingLevel} gefunden.
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
