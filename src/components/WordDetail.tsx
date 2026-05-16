import { useEffect, useRef, useState } from 'react';
import { BookOpen, GitFork, Lightbulb, MessageSquare, RefreshCw, Repeat2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { languageService } from '../services/language';
import type { WordLookupResult } from '../services/language';

// ── Tab definitions ────────────────────────────────────────────────────────────

type TabId = 'meaning' | 'synonyms' | 'antonyms' | 'examples' | 'conjugation' | 'related' | 'sources';

interface Tab {
  id: TabId;
  label: string;
  icon: React.ElementType;
}

const ALL_TABS: Tab[] = [
  { id: 'meaning', label: 'Meaning', icon: BookOpen },
  { id: 'synonyms', label: 'Synonyms', icon: Repeat2 },
  { id: 'antonyms', label: 'Antonyms', icon: GitFork },
  { id: 'examples', label: 'Examples', icon: MessageSquare },
  { id: 'conjugation', label: 'Conjugation', icon: RefreshCw },
  { id: 'related', label: 'Related', icon: Lightbulb },
  { id: 'sources', label: 'Sources', icon: BookOpen },
];

// ── Source badge ───────────────────────────────────────────────────────────────

const SOURCE_LABEL: Record<string, string> = {
  openthesaurus: 'OpenThesaurus',
  wiktionary: 'Wiktionary',
  kaikki: 'Kaikki',
  tatoeba: 'Tatoeba',
  'german-verbs-api': 'German Verbs API',
  manual: 'Manual',
};

function SourceBadge({ source }: { source: string }) {
  return (
    <span className="rounded-full bg-[rgba(14,37,71,0.08)] px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:bg-[rgba(250,246,236,0.08)] dark:text-[rgba(250,246,236,0.55)]">
      {SOURCE_LABEL[source] ?? source}
    </span>
  );
}

// ── Skeletons ──────────────────────────────────────────────────────────────────

function LineSkeleton({ w = 'w-48' }: { w?: string }) {
  return (
    <div className={cn('h-4 animate-pulse rounded bg-[rgba(14,37,71,0.08)] dark:bg-[rgba(250,246,236,0.08)]', w)} />
  );
}

function SkeletonBlock() {
  return (
    <div className="space-y-2 py-2">
      <LineSkeleton w="w-40" />
      <LineSkeleton w="w-56" />
      <LineSkeleton w="w-32" />
    </div>
  );
}

// ── Empty state ────────────────────────────────────────────────────────────────

function EmptyState({ message }: { message: string }) {
  return (
    <p className="py-6 text-center text-sm font-medium text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
      {message}
    </p>
  );
}

// ── Tab panels ─────────────────────────────────────────────────────────────────

function MeaningPanel({ data }: { data: WordLookupResult }) {
  if (!data.definitions.length) return <EmptyState message="No definitions found." />;
  return (
    <ul className="divide-y divide-[rgba(14,37,71,0.06)] dark:divide-[rgba(250,246,236,0.06)]">
      {data.definitions.slice(0, 6).map((def, i) => (
        <li key={i} className="flex items-start gap-3 py-3">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[rgba(201,162,78,0.12)] text-[9px] font-bold text-[#C9A24E]">
            {i + 1}
          </span>
          <div className="space-y-1">
            <p className="text-sm font-medium leading-snug text-[#0E2547] dark:text-[#FAF6EC]">
              {def.text}
            </p>
            <div className="flex flex-wrap gap-1">
              {def.partOfSpeech && (
                <span className="rounded bg-[rgba(14,37,71,0.06)] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:bg-[rgba(250,246,236,0.06)] dark:text-[rgba(250,246,236,0.55)]">
                  {def.partOfSpeech}
                </span>
              )}
              <SourceBadge source={def.source} />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function ChipList({
  items,
  emptyMessage,
}: {
  items: Array<{ text: string; source: string }>;
  emptyMessage: string;
}) {
  if (!items.length) return <EmptyState message={emptyMessage} />;
  return (
    <div className="flex flex-wrap gap-2 py-2">
      {items.map((item, i) => (
        <div key={i} className="group flex items-center gap-1.5">
          <span className="rounded-lg border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] px-3 py-1.5 text-sm font-semibold text-[#0E2547] transition-colors group-hover:border-[rgba(201,162,78,0.40)] group-hover:bg-[rgba(201,162,78,0.08)] group-hover:text-[#C9A24E] dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)] dark:text-[#FAF6EC]">
            {item.text}
          </span>
        </div>
      ))}
    </div>
  );
}

function ExamplesPanel({ data }: { data: WordLookupResult }) {
  if (!data.examples.length) return <EmptyState message="No examples found." />;
  return (
    <ul className="space-y-3">
      {data.examples.map((ex, i) => (
        <li
          key={i}
          className="rounded-xl border border-[rgba(14,37,71,0.08)] bg-[#FAF6EC] p-4 dark:border-[rgba(250,246,236,0.08)] dark:bg-[rgba(250,246,236,0.04)]"
        >
          <p className="font-bold text-[#0E2547] dark:text-[#FAF6EC]">{ex.de}</p>
          {ex.en && (
            <p className="mt-1 text-sm text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{ex.en}</p>
          )}
          <div className="mt-2">
            <SourceBadge source={ex.source} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function ConjugationPanel({ data }: { data: WordLookupResult }) {
  if (!data.conjugation) {
    return <EmptyState message="Conjugation unavailable. Configure VITE_GERMAN_VERBS_API_BASE_URL to enable." />;
  }

  const { forms } = data.conjugation;
  const tenseEntries = Object.entries(forms);

  if (!tenseEntries.length) return <EmptyState message="No conjugation data available." />;

  const TENSE_LABELS: Record<string, string> = {
    present: 'Present (Präsens)',
    past: 'Simple Past (Präteritum)',
    perfect: 'Perfect (Perfekt)',
    pluperfect: 'Pluperfect (Plusquamperfekt)',
    future1: 'Future I (Futur I)',
    future2: 'Future II (Futur II)',
    imperative: 'Imperative (Imperativ)',
    subjunctive1: 'Subjunctive I (Konjunktiv I)',
    subjunctive2: 'Subjunctive II (Konjunktiv II)',
  };

  return (
    <div className="space-y-4">
      {tenseEntries.map(([tense, formsOrStr]) => (
        <div key={tense}>
          <h4 className="mb-2 text-[9px] font-bold uppercase tracking-widest text-[#C9A24E]">
            {TENSE_LABELS[tense] ?? tense}
          </h4>
          {typeof formsOrStr === 'object' ? (
            <div className="grid grid-cols-2 gap-1">
              {Object.entries(formsOrStr as Record<string, string>).map(([pronoun, form]) => (
                <div
                  key={pronoun}
                  className="flex items-baseline justify-between rounded-lg bg-[rgba(14,37,71,0.04)] px-3 py-2 dark:bg-[rgba(250,246,236,0.04)]"
                >
                  <span className="mr-2 text-xs text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">{pronoun}</span>
                  <span className="font-bold text-[#0E2547] dark:text-[#FAF6EC]">{form}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm font-medium text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)]">{formsOrStr as string}</p>
          )}
        </div>
      ))}
    </div>
  );
}

function RelatedPanel({ data }: { data: WordLookupResult }) {
  if (!data.relatedWords.length) return <EmptyState message="No related words found." />;

  const byRelation = data.relatedWords.reduce<Record<string, typeof data.relatedWords>>(
    (acc, rw) => {
      const key = rw.relation ?? 'other';
      if (!acc[key]) acc[key] = [];
      acc[key].push(rw);
      return acc;
    },
    {},
  );

  return (
    <div className="space-y-4">
      {Object.entries(byRelation).map(([relation, words]) => (
        <div key={relation}>
          <h4 className="mb-2 text-[9px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
            {relation}
          </h4>
          <div className="flex flex-wrap gap-2">
            {words.map((rw, i) => (
              <span
                key={i}
                className="rounded-lg border border-[rgba(14,37,71,0.10)] bg-white px-3 py-1 text-sm font-medium text-[rgba(14,37,71,0.70)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)] dark:text-[rgba(250,246,236,0.70)]"
              >
                {rw.text}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function SourcesPanel({ data }: { data: WordLookupResult }) {
  const sources = data.metadata.sourcesUsed;
  const descriptions: Record<string, string> = {
    openthesaurus: 'German synonyms — openthesaurus.de',
    wiktionary: 'Definitions, antonyms, related terms — en.wiktionary.org',
    tatoeba: 'German–English example sentences — tatoeba.org',
    'german-verbs-api': 'German verb conjugations — self-hosted german-verbs-api',
  };

  return (
    <div className="space-y-2 py-2">
      {sources.length === 0 && <EmptyState message="No sources available." />}
      {sources.map((src) => (
        <div
          key={src}
          className="flex items-start gap-3 rounded-xl border border-[rgba(14,37,71,0.08)] p-3 dark:border-[rgba(250,246,236,0.08)]"
        >
          <SourceBadge source={src} />
          <p className="text-xs text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{descriptions[src] ?? src}</p>
        </div>
      ))}
      <p className="pt-2 text-[10px] text-[rgba(14,37,71,0.25)] dark:text-[rgba(250,246,236,0.25)]">
        Cache hit: {data.metadata.cacheHit ? 'Yes' : 'No'} · Fetched:{' '}
        {new Date(data.metadata.fetchedAt).toLocaleTimeString()}
      </p>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────

interface WordDetailProps {
  word: string;
}

export function WordDetail({ word }: WordDetailProps) {
  const [activeTab, setActiveTab] = useState<TabId>('meaning');
  const [data, setData] = useState<WordLookupResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const lastWordRef = useRef('');
  const tabBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!word || word === lastWordRef.current) return;
    lastWordRef.current = word;
    setLoading(true);
    setError(null);
    setData(null);
    setActiveTab('meaning');

    languageService
      .lookupWord({ word, sourceLang: 'de', targetLang: 'en' })
      .then(setData)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [word]);

  // Determine which tabs are visible
  const visibleTabs = ALL_TABS.filter((tab) => {
    if (tab.id === 'conjugation') return !data || Boolean(data.conjugation);
    return true;
  });

  const renderPanel = () => {
    if (loading) return <SkeletonBlock />;
    if (error) {
      return (
        <p className="py-6 text-center text-xs font-medium text-[#B3232A]">
          Could not load details: {error}
        </p>
      );
    }
    if (!data) return null;

    switch (activeTab) {
      case 'meaning':     return <MeaningPanel data={data} />;
      case 'synonyms':    return <ChipList items={data.synonyms} emptyMessage="No synonyms found." />;
      case 'antonyms':    return <ChipList items={data.antonyms} emptyMessage="No antonyms found yet." />;
      case 'examples':    return <ExamplesPanel data={data} />;
      case 'conjugation': return <ConjugationPanel data={data} />;
      case 'related':     return <RelatedPanel data={data} />;
      case 'sources':     return <SourcesPanel data={data} />;
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white shadow-sm dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
      {/* Tab bar — horizontally scrollable on mobile */}
      <div
        ref={tabBarRef}
        className="flex overflow-x-auto border-b border-[rgba(14,37,71,0.08)] scrollbar-none dark:border-[rgba(250,246,236,0.08)]"
      >
        {visibleTabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex shrink-0 items-center gap-1.5 border-b-2 px-4 py-3 text-[10px] font-bold uppercase tracking-widest transition-colors',
                active
                  ? 'border-[#C9A24E] text-[#C9A24E]'
                  : 'border-transparent text-[rgba(14,37,71,0.38)] hover:text-[#0E2547] dark:text-[rgba(250,246,236,0.38)] dark:hover:text-[#FAF6EC]',
              )}
            >
              <Icon size={12} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Panel content */}
      <div className="min-h-[120px] p-5">{renderPanel()}</div>
    </div>
  );
}
