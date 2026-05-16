import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Loader2, Plus, Search, Star, Volume2 } from 'lucide-react';

import { useAuth } from '../../hooks/useAuth';
import { usePhrasebookStars } from '../../hooks/usePhrasebookStars';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import { useSRSDeck } from '../../hooks/useSRSDeck';
import { getPhrasebookItems } from '../../lib/content/phrasebookApi';
import { cn } from '../../lib/utils';
import type { AppView, CEFRLevel } from '../../types';

const PHRASEBOOK_CATEGORIES = [
  { id: 'greetings', label: 'Greetings' },
  { id: 'supermarket', label: 'Supermarket' },
  { id: 'restaurant', label: 'Restaurant' },
  { id: 'housing', label: 'Housing' },
  { id: 'university', label: 'University' },
  { id: 'doctor', label: 'Doctor' },
  { id: 'visa-office', label: 'Visa Office' },
  { id: 'public-transport', label: 'Transport' },
  { id: 'work', label: 'Work' },
  { id: 'emergencies', label: 'Emergencies' },
] as const;

type PhrasebookCategoryId = (typeof PHRASEBOOK_CATEGORIES)[number]['id'];

interface BackendPhrase {
  id: string;
  german: string;
  english: string;
  level: CEFRLevel;
  pronunciation?: string;
  tags?: string[];
}

function parseTags(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((tag): tag is string => typeof tag === 'string');
  }

  if (typeof value !== 'string') {
    return [];
  }

  try {
    const parsed = JSON.parse(value || '[]');
    return Array.isArray(parsed) ? parsed.filter((tag): tag is string => typeof tag === 'string') : [];
  } catch {
    return [];
  }
}

function normalizePhrase(raw: Record<string, unknown>): BackendPhrase {
  return {
    id: typeof raw.phraseId === 'string' ? raw.phraseId : typeof raw.$id === 'string' ? raw.$id : '',
    german: typeof raw.german === 'string' ? raw.german : '',
    english: typeof raw.english === 'string' ? raw.english : '',
    level: (typeof raw.level === 'string' ? raw.level : 'A1') as CEFRLevel,
    pronunciation: typeof raw.phonetic === 'string' ? raw.phonetic : undefined,
    tags: parseTags(raw.tags),
  };
}

export function Phrasebook({ setView, onBack }: { setView: (view: AppView) => void; onBack?: () => void }) {
  const { profile } = useAuth();
  const { speak, error: speechError, mobileTip } = useSpeechSynthesis();
  const { upsertCard } = useSRSDeck();
  const { isStarred, toggleStar } = usePhrasebookStars();
  const [activeScenarioId, setActiveScenarioId] = useState<PhrasebookCategoryId>('greetings');
  const [query, setQuery] = useState('');
  const [savingPhraseId, setSavingPhraseId] = useState<string | null>(null);
  const [phrases, setPhrases] = useState<BackendPhrase[]>([]);
  const [loading, setLoading] = useState(true);
  const activeScenario = PHRASEBOOK_CATEGORIES.find((scenario) => scenario.id === activeScenarioId) ?? PHRASEBOOK_CATEGORIES[0];

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    void getPhrasebookItems(activeScenarioId)
      .then((items) => {
        if (!cancelled) {
          setPhrases(items.map(normalizePhrase));
        }
      })
      .catch((error) => {
        console.error('Loading phrasebook items failed:', error);
        if (!cancelled) {
          setPhrases([]);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeScenarioId]);

  const filteredPhrases = useMemo(() => {
    const loweredQuery = query.trim().toLocaleLowerCase('de-DE');
    return phrases.filter((phrase) => {
      if (!loweredQuery) {
        return true;
      }

      return (
        phrase.german.toLocaleLowerCase('de-DE').includes(loweredQuery) ||
        phrase.english.toLocaleLowerCase('en-US').includes(loweredQuery)
      );
    });
  }, [phrases, query]);

  const handleSavePhrase = async (phraseId: string) => {
    const phrase = phrases.find((entry) => entry.id === phraseId);
    if (!phrase) {
      return;
    }

    setSavingPhraseId(phraseId);
    try {
      await upsertCard({
        word: phrase.german,
        translation: phrase.english,
        pronunciation: phrase.pronunciation,
        examples: [],
        level: phrase.level,
        theme: activeScenario.label,
        tags: phrase.tags?.length ? phrase.tags : [activeScenario.label],
        isStarred: true,
        source: 'manual',
      });
    } finally {
      setSavingPhraseId(null);
    }
  };

  if (!profile) {
    return null;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 pb-28 sm:p-6 sm:pb-32">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">Phrasebook</h1>
        <button
          onClick={() => (onBack ? onBack() : setView('dashboard'))}
          className="rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[rgba(14,37,71,0.55)] transition-colors dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
          aria-label="Go back"
        >
          <ArrowLeft size={18} />
        </button>
      </header>

      <section className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <div className="flex items-center gap-3 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] px-4 py-3 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547]">
          <Search size={16} className="text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search within this scenario"
            className="w-full bg-transparent text-sm font-medium text-[#0E2547] outline-none placeholder:text-[rgba(14,37,71,0.38)] dark:text-[#FAF6EC] dark:placeholder:text-[rgba(250,246,236,0.38)]"
          />
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {PHRASEBOOK_CATEGORIES.map((scenario) => (
            <button
              key={scenario.id}
              onClick={() => setActiveScenarioId(scenario.id)}
              className={cn(
                'shrink-0 rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] transition-colors',
                activeScenarioId === scenario.id
                  ? 'bg-[#0E2547] text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547]'
                  : 'border border-[rgba(14,37,71,0.10)] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]',
              )}
            >
              {scenario.label}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <h2 className="text-2xl font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">{activeScenario.label}</h2>

        <div className="space-y-3">
          {loading ? (
            <div className="flex items-center justify-center gap-3 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] p-8 text-sm font-bold text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547] dark:text-[rgba(250,246,236,0.55)]">
              <Loader2 size={18} className="animate-spin" />
              Loading phrases...
            </div>
          ) : (
            filteredPhrases.map((phrase) => {
              const starred = isStarred(activeScenario.id, phrase.id);

              return (
                <div
                  key={phrase.id}
                  className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">
                          {phrase.german}
                        </h3>
                        <span className="rounded-full border border-[rgba(14,37,71,0.10)] bg-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)]">
                          {phrase.level}
                        </span>
                      </div>
                      <p className="text-sm font-bold uppercase tracking-wide text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                        {phrase.english}
                      </p>
                      {phrase.pronunciation && (
                        <p className="text-xs font-medium text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">/{phrase.pronunciation}/</p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => speak(phrase.german, { lang: 'de-DE' })}
                        className="rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[rgba(14,37,71,0.55)] transition-colors hover:text-[#C9A24E] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
                        aria-label={`Play pronunciation for ${phrase.german}`}
                      >
                        <Volume2 size={16} />
                      </button>
                      <button
                        onClick={() => void toggleStar(activeScenario.id, {
                          id: phrase.id,
                          german: phrase.german,
                          english: phrase.english,
                          level: phrase.level,
                          pronunciation: phrase.pronunciation,
                          tags: phrase.tags,
                        })}
                        className={cn(
                          'rounded-full w-9 h-9 flex items-center justify-center transition-colors',
                          starred
                            ? 'border border-[#C9A24E] text-[#C9A24E]'
                            : 'border border-[rgba(14,37,71,0.10)] text-[rgba(14,37,71,0.38)] hover:text-[#C9A24E] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.38)]',
                        )}
                        aria-label={starred ? `Remove ${phrase.german} from phrasebook stars` : `Star ${phrase.german}`}
                      >
                        <Star size={16} fill={starred ? 'currentColor' : 'none'} />
                      </button>
                      <button
                        onClick={() => void handleSavePhrase(phrase.id)}
                        disabled={savingPhraseId === phrase.id}
                        className="rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center bg-[#0E2547] text-[#FAF6EC] transition-colors hover:opacity-90 disabled:opacity-40 dark:bg-[#C9A24E] dark:text-[#0E2547] dark:border-transparent"
                        aria-label={`Add ${phrase.german} to flashcards`}
                      >
                        {savingPhraseId === phrase.id ? <Check size={16} /> : <Plus size={16} />}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {!loading && filteredPhrases.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[rgba(14,37,71,0.10)] px-4 py-8 text-center text-sm font-medium text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]">
            This activity is coming soon.
          </div>
        )}

        {(speechError || mobileTip) && (
          <div className="rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm font-medium text-sky-700 dark:border-sky-900/40 dark:bg-sky-950/30 dark:text-sky-300">
            {speechError ?? mobileTip}
          </div>
        )}
      </section>
    </div>
  );
}
