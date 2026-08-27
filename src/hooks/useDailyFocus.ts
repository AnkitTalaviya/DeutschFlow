/**
 * Today's one thing to learn, wired to real content.
 *
 * The selection logic lives in `lib/plan/dailyFocus.ts` and is pure. This
 * assembles the pool it chooses from, persists the dispositions, and keeps one
 * of them honest: finishing a grammar topic here is the same fact as completing
 * it in the grammar browser, so it writes `grammar_progress.completed` rather
 * than a private list. A topic already completed there never gets suggested,
 * which is the behaviour a learner expects and would otherwise have to
 * re-establish by hand.
 *
 * Decks have no equivalent server-side "completed" — the SRS items are their
 * progress — so those dispositions stay local.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useAuth } from './useAuth';
import { useGrammarProgress } from './useGrammarProgress';
import { useGrammarTopics } from './useGrammarTopics';
import { TOPICWISE_MANIFEST } from '../data/flashcards/topicwise/manifest.generated';
import { FLASHCARD_THEME_KEY } from '../lib/search/keys';
import { GRAMMAR_TOPIC_ID_KEY } from '../components/grammar/GrammarTopicPage';
import { today } from '../lib/plan/examPlan';
import {
  daysOfMaterial,
  finish,
  focusKey,
  later,
  loadFocus,
  pickFocus,
  rememberShown,
  repeatTomorrow,
  saveFocus,
  undo,
  type FocusCandidate,
  type FocusState,
} from '../lib/plan/dailyFocus';
import type { AppView, CEFRLevel } from '../types';

export interface DailyFocus {
  /** Today's card, or null once the material for this level is exhausted. */
  focus: FocusCandidate | null;
  /** Set once the day has been settled, so the card can show its done state. */
  settled: boolean;
  /** Whether the last action can still be taken back. */
  canUndo: boolean;
  /** How many more days of material remain at this level. */
  remaining: number;
  loading: boolean;
  /** "I know this" — retires it from every future day. */
  markFinished: () => void;
  /** "Not today" — returns on a random day a few weeks out, and moves on now. */
  markLater: () => void;
  /** "Again tomorrow" — settles today and pins the same card to tomorrow. */
  markTomorrow: () => void;
  undoLast: () => void;
  /** Stashes the hand-off and returns the view to open. */
  openFocus: () => AppView | null;
}

export function useDailyFocus(): DailyFocus {
  const { profile } = useAuth();
  const level = (profile?.level ?? 'A1') as CEFRLevel;
  const { topics, loading: topicsLoading } = useGrammarTopics(level);
  const { records, saveProgress, loading: progressLoading } = useGrammarProgress();

  const loading = topicsLoading || progressLoading;

  const [state, setState] = useState<FocusState>(() => loadFocus());
  const [lastAction, setLastAction] = useState<FocusCandidate | null>(null);
  const iso = today();

  // The lazy initializer above runs once for the life of the component, but the
  // focus state is stored per device rather than per user. Without this re-read
  // a learner signing in after another one would inherit their "I know this" and
  // "not today" calls — and markFinished would then write those dispositions to
  // the server as the new learner's grammar progress.
  const ownerRef = useRef(profile?.id ?? null);
  useEffect(() => {
    const owner = profile?.id ?? null;
    if (owner === ownerRef.current) return;
    ownerRef.current = owner;
    setState(loadFocus());
    setLastAction(null);
  }, [profile?.id]);

  const pool = useMemo<FocusCandidate[]>(() => {
    const grammar: FocusCandidate[] = topics.map((t) => ({
      key: focusKey('grammar', t.id),
      kind: 'grammar',
      id: t.id,
      title: t.title,
      level: t.level,
      detail: t.category,
    }));

    // Several manifest files can carry the same theme label, and the deck
    // screen opens by theme — so they are one destination, not several.
    const byTheme = new Map<string, number>();
    for (const entry of TOPICWISE_MANIFEST) {
      if (!entry.levels.includes(level)) continue;
      byTheme.set(entry.theme, (byTheme.get(entry.theme) ?? 0) + entry.count);
    }
    const decks: FocusCandidate[] = [...byTheme].map(([theme, count]) => ({
      key: focusKey('deck', theme),
      kind: 'deck',
      id: theme,
      title: theme,
      level,
      detail: String(count),
    }));

    return [...grammar, ...decks];
  }, [topics, level]);

  // A grammar topic completed anywhere counts as finished here too.
  const effective = useMemo<FocusState>(() => {
    const finished = { ...state.finished };
    for (const r of records) {
      if (r.completed) finished[focusKey('grammar', r.id)] = true;
    }
    return { ...state, finished };
  }, [state, records]);

  const focus = useMemo(() => pickFocus(pool, effective, iso), [pool, effective, iso]);

  // Pin the day's pick the first time it is shown, so a refresh cannot
  // reshuffle it.
  //
  // Not before the pool is complete, though. B2 and above load their grammar
  // topics lazily, so an early pin ran against a decks-only pool, wrote a deck
  // into `shown`, and then won against the real pick when grammar arrived —
  // which silently cost those levels every single grammar day.
  const pinnedRef = useRef<string | null>(null);
  useEffect(() => {
    if (loading) return;
    if (!focus || pinnedRef.current === focus.key) return;
    if (state.shown[iso] === focus.key) { pinnedRef.current = focus.key; return; }
    pinnedRef.current = focus.key;
    setState((prev) => {
      const next = rememberShown(prev, iso, focus.key);
      if (next !== prev) saveFocus(next);
      return next;
    });
  }, [focus, iso, loading, state.shown]);

  const apply = useCallback((next: FocusState) => {
    saveFocus(next);
    setState(next);
  }, []);

  const markFinished = useCallback(() => {
    if (!focus) return;
    setLastAction(focus);
    apply(finish(state, focus.key, iso));
    // The database is the authority for grammar; the local flag is a mirror.
    if (focus.kind === 'grammar') void saveProgress(focus.id, { completed: true });
  }, [apply, focus, iso, saveProgress, state]);

  const markLater = useCallback(() => {
    if (!focus) return;
    setLastAction(focus);
    apply(later(state, focus.key, iso));
  }, [apply, focus, iso, state]);

  const markTomorrow = useCallback(() => {
    if (!focus) return;
    setLastAction(focus);
    apply(repeatTomorrow(state, focus.key, iso));
  }, [apply, focus, iso, state]);

  const undoLast = useCallback(() => {
    if (!lastAction) return;
    apply(undo(state, lastAction.key, iso));
    if (lastAction.kind === 'grammar') void saveProgress(lastAction.id, { completed: false });
    setLastAction(null);
  }, [apply, iso, lastAction, saveProgress, state]);

  const openFocus = useCallback((): AppView | null => {
    if (!focus) return null;
    try {
      if (focus.kind === 'grammar') {
        window.sessionStorage.setItem(GRAMMAR_TOPIC_ID_KEY, focus.id);
        return 'grammar-topic';
      }
      window.sessionStorage.setItem(FLASHCARD_THEME_KEY, focus.id);
      return 'srs';
    } catch {
      // Storage disabled: the section still beats going nowhere.
      return focus.kind === 'grammar' ? 'grammar-browser' : 'srs';
    }
  }, [focus]);

  return {
    focus,
    settled: Boolean(state.done[iso]),
    canUndo: lastAction !== null,
    remaining: daysOfMaterial(pool, effective, iso),
    loading,
    markFinished,
    markLater,
    markTomorrow,
    undoLast,
    openFocus,
  };
}
