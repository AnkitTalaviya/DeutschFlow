import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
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
  const { t } = useTranslation();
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
        <h1 className="text-3xl font-black tracking-tight text-slate-950 dark:text-white">{t('phrasebook.title')}</h1>
        <button
          onClick={() => (onBack ? onBack() : setView('dashboard'))}
          className="rounded-2xl bg-slate-100 p-3 text-slate-500 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
          aria-label="Go back"
        >
          <ArrowLeft size={18} />
        </button>
      </header>

      <section className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3 rounded-[1.4rem] border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
          <Search size={16} className="text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('phrasebook.searchPlaceholder')}
            className="w-full bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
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
                  ? 'bg-slate-950 text-white dark:bg-indigo-500'
                  : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300',
              )}
            >
              {t(`phrasebook.categories.${scenario.id}`, { defaultValue: scenario.label })}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">{t(`phrasebook.categories.${activeScenario.id}`, { defaultValue: activeScenario.label })}</h2>

        <div className="space-y-3">
          {loading ? (
            <div className="flex items-center justify-center gap-3 rounded-[1.6rem] border border-slate-100 bg-slate-50 p-8 text-sm font-bold text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
              <Loader2 size={18} className="animate-spin" />
              {t('phrasebook.loading')}
            </div>
          ) : (
            filteredPhrases.map((phrase) => {
              const starred = isStarred(activeScenario.id, phrase.id);

              return (
                <div
                  key={phrase.id}
                  className="rounded-[1.6rem] border border-slate-100 bg-slate-50 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-black tracking-tight text-slate-950 dark:text-white">
                          {phrase.german}
                        </h3>
                        <span className="rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:bg-slate-900 dark:text-slate-300">
                          {phrase.level}
                        </span>
                      </div>
                      <p className="text-sm font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {phrase.english}
                      </p>
                      {phrase.pronunciation && (
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">/{phrase.pronunciation}/</p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => speak(phrase.german, { lang: 'de-DE' })}
                        className="rounded-2xl bg-white p-3 text-slate-600 shadow-sm transition-colors hover:text-indigo-600 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-indigo-300"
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
                          'rounded-2xl p-3 shadow-sm transition-colors',
                          starred
                            ? 'bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300'
                            : 'bg-white text-slate-400 hover:text-amber-500 dark:bg-slate-900 dark:text-slate-400',
                        )}
                        aria-label={starred ? `Remove ${phrase.german} from phrasebook stars` : `Star ${phrase.german}`}
                      >
                        <Star size={16} fill={starred ? 'currentColor' : 'none'} />
                      </button>
                      <button
                        onClick={() => void handleSavePhrase(phrase.id)}
                        disabled={savingPhraseId === phrase.id}
                        className="rounded-2xl bg-slate-950 p-3 text-white transition-colors hover:bg-slate-800 disabled:bg-slate-300 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:disabled:bg-slate-700"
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
          <div className="rounded-[1.6rem] border border-dashed border-slate-200 px-4 py-8 text-center text-sm font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
            {t('phrasebook.comingSoon')}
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
