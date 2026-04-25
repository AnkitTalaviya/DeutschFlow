import { useMemo, useState } from 'react';
import { ArrowLeft, Check, Plus, Search, Star, Volume2 } from 'lucide-react';

import { CEFR_LEVELS } from '../../data/cefrLevels';
import { PHRASEBOOK_SCENARIOS } from '../../data/phrasebook';
import { useAuth } from '../../hooks/useAuth';
import { usePhrasebookStars } from '../../hooks/usePhrasebookStars';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import { useSRSDeck } from '../../hooks/useSRSDeck';
import { cn } from '../../lib/utils';
import type { AppView, CEFRLevel } from '../../types';

export function Phrasebook({ setView }: { setView: (view: AppView) => void }) {
  const { profile } = useAuth();
  const { speak, error: speechError, mobileTip } = useSpeechSynthesis();
  const { upsertCard } = useSRSDeck();
  const { isStarred, toggleStar } = usePhrasebookStars();
  const [activeScenarioId, setActiveScenarioId] = useState(PHRASEBOOK_SCENARIOS[0].id);
  const [query, setQuery] = useState('');
  const [savingPhraseId, setSavingPhraseId] = useState<string | null>(null);

  const currentLevelIndex = profile ? CEFR_LEVELS.indexOf(profile.level) : 0;
  const activeScenario = PHRASEBOOK_SCENARIOS.find((scenario) => scenario.id === activeScenarioId) ?? PHRASEBOOK_SCENARIOS[0];

  const filteredPhrases = useMemo(() => {
    const loweredQuery = query.trim().toLocaleLowerCase('de-DE');
    return activeScenario.phrases.filter((phrase) => {
      if (!loweredQuery) {
        return true;
      }

      return (
        phrase.german.toLocaleLowerCase('de-DE').includes(loweredQuery) ||
        phrase.english.toLocaleLowerCase('en-US').includes(loweredQuery)
      );
    });
  }, [activeScenario.phrases, query]);

  const handleSavePhrase = async (phraseId: string) => {
    const phrase = activeScenario.phrases.find((entry) => entry.id === phraseId);
    if (!phrase) {
      return;
    }

    setSavingPhraseId(phraseId);
    try {
      await upsertCard({
        word: phrase.german,
        translation: phrase.english,
        pronunciation: phrase.pronunciation,
        examples: phrase.example ? [{ de: phrase.example.de, en: phrase.example.en }] : [],
        level: phrase.level,
        theme: activeScenario.label,
        tags: phrase.tags ?? [activeScenario.label],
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
      <header className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Offline-friendly</p>
            <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-950 dark:text-white">Phrasebook</h1>
          </div>
          <button
            onClick={() => setView('dashboard')}
            className="rounded-2xl bg-slate-100 p-3 text-slate-500 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
            aria-label="Back to dashboard"
          >
            <ArrowLeft size={18} />
          </button>
        </div>
        <p className="max-w-2xl text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
          Learn practical German for real-life situations, star useful phrases, hear pronunciation, and send anything important straight into your flashcard deck.
        </p>
      </header>

      <section className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3 rounded-[1.4rem] border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
          <Search size={16} className="text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search within this scenario"
            className="w-full bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
          />
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {PHRASEBOOK_SCENARIOS.map((scenario) => (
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
              {scenario.label}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Scenario</p>
            <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-950 dark:text-white">{activeScenario.label}</h2>
            <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">{activeScenario.description}</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">
            No AI needed
          </span>
        </div>

        <div className="space-y-3">
          {filteredPhrases.map((phrase) => {
            const suggested = CEFR_LEVELS.indexOf(phrase.level) <= currentLevelIndex;
            const starred = isStarred(activeScenario.id, phrase.id);

            return (
              <div
                key={phrase.id}
                className="rounded-[1.6rem] border border-slate-100 bg-slate-50 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-black tracking-tight text-slate-950 dark:text-white">{phrase.german}</h3>
                      <span className="rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:bg-slate-900 dark:text-slate-300">
                        {phrase.level}
                      </span>
                      {suggested && (
                        <span className="rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
                          Matches your level
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">{phrase.english}</p>
                    {phrase.pronunciation && (
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">/{phrase.pronunciation}/</p>
                    )}
                    {phrase.example && (
                      <div className="rounded-2xl bg-white px-4 py-3 dark:bg-slate-900">
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{phrase.example.de}</p>
                        <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">{phrase.example.en}</p>
                      </div>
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
                      onClick={() => void toggleStar(activeScenario.id, phrase)}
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
          })}
        </div>

        {filteredPhrases.length === 0 && (
          <div className="rounded-[1.6rem] border border-dashed border-slate-200 px-4 py-8 text-center text-sm font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
            No phrases match this search inside {activeScenario.label}.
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
