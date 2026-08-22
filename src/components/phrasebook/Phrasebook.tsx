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
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-3xl font-black tracking-tight text-df-tx">{t('phrasebook.title')}</h1>
          <p className="mt-1 text-sm font-medium text-df-tx4">{t('phrasebook.subtitle')}</p>
        </div>
        <button
          onClick={() => onBack?.()}
          className="shrink-0 rounded-2xl bg-df-s2 p-3 text-df-tx3 transition-colors hover:bg-df-s3"
          aria-label={t('common.back')}
        >
          <ArrowLeft size={18} />
        </button>
      </header>

      <section className="rounded-[2rem] border border-df-line p-5 shadow-sm bg-df-s1">
        <div className="flex items-center gap-3 rounded-[1.4rem] border border-df-line bg-df-s2 px-4 py-3 bg-df-bg">
          <Search size={16} className="text-df-tx4" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('phrasebook.searchPlaceholder')}
            className="w-full bg-transparent text-sm font-medium text-df-tx outline-none placeholder:text-df-tx4"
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
                  ? 'bg-df-bg text-white bg-df-coral/10'
                  : 'bg-df-s2 text-df-tx3 text-df-tx2',
              )}
            >
              {t(`phrasebook.categories.${scenario.id}`, { defaultValue: scenario.label })}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4 rounded-[2rem] border border-df-line p-5 shadow-sm bg-df-s1">
        <h2 className="text-2xl font-black tracking-tight text-df-tx">{t(`phrasebook.categories.${activeScenario.id}`, { defaultValue: activeScenario.label })}</h2>

        <div className="space-y-3">
          {loading ? (
            <div className="flex items-center justify-center gap-3 rounded-[1.6rem] border border-df-line bg-df-s2 p-8 text-sm font-bold text-df-tx3 bg-df-bg">
              <Loader2 size={18} className="animate-spin" />
              {t('phrasebook.loading')}
            </div>
          ) : (
            filteredPhrases.map((phrase) => {
              const starred = isStarred(activeScenario.id, phrase.id);

              return (
                <div
                  key={phrase.id}
                  className="rounded-[1.6rem] border border-df-line bg-df-s2 p-4 shadow-sm bg-df-bg"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-black tracking-tight text-df-tx">
                          {phrase.german}
                        </h3>
                        <span className="rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-df-tx3 bg-df-s1 text-df-tx2">
                          {phrase.level}
                        </span>
                      </div>
                      <p className="text-sm font-bold uppercase tracking-wide text-df-tx3">
                        {phrase.english}
                      </p>
                      {phrase.pronunciation && (
                        <p className="text-xs font-medium text-df-tx3">/{phrase.pronunciation}/</p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => speak(phrase.german, { lang: 'de-DE' })}
                        className="rounded-2xl p-3 text-df-tx2 shadow-sm transition-colors hover:text-df-coral bg-df-s1 dark:hover:text-df-coral"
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
                            ? 'bg-df-amber/10 text-df-amber dark:text-df-amber'
                            : 'text-df-tx4 hover:text-df-amber bg-df-s1 text-df-tx3',
                        )}
                        aria-label={starred ? `Remove ${phrase.german} from phrasebook stars` : `Star ${phrase.german}`}
                      >
                        <Star size={16} fill={starred ? 'currentColor' : 'none'} />
                      </button>
                      <button
                        onClick={() => void handleSavePhrase(phrase.id)}
                        disabled={savingPhraseId === phrase.id}
                        className="rounded-2xl bg-df-bg p-3 text-white transition-colors hover:bg-df-s2 disabled:bg-df-s3 hover:bg-df-coral-dim dark:disabled:bg-df-s3"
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
          <div className="rounded-[1.6rem] border border-dashed border-df-line px-4 py-8 text-center text-sm font-medium text-df-tx3">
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
