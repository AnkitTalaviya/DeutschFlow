import { useCallback, useEffect, useRef, useState } from 'react';
import { useAuth } from './useAuth';
import { useAIProvider } from './useAIProvider';
import { generateTip, pickTipCategory } from '../lib/tips/tipGenerator';
import { tipsApi, type BackendDailyTip } from '../lib/api/index';
import type { DailyTip, TipCategory } from '../types';
import { getFeatureToggle, setFeatureToggle, incrementDailyCallCount, resetDailyCallCount } from '../lib/ai/aiFeatureToggles';

function todayDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function backendToFrontend(row: BackendDailyTip): DailyTip {
  return {
    id: String(row.id),
    userId: row.userId,
    date: row.date,
    level: row.level,
    category: row.category as TipCategory,
    title: row.title,
    tip: row.tip,
    examples: row.examples,
    memoryTrick: row.memoryTrick ?? undefined,
    proTip: row.proTip ?? undefined,
    helpful: row.helpful,
    saved: row.saved,
    createdAt: row.createdAt,
  };
}

// 'offer' = there is no tip for today yet and generating one costs credits,
// so the user is asked rather than charged silently on a dashboard load.
export type TipState = 'loading' | 'ready' | 'generating' | 'offer' | 'no-ai' | 'disabled' | 'error';

export interface UseDailyTipReturn {
  tip: DailyTip | null;
  state: TipState;
  tipsEnabled: boolean;
  setTipsEnabled: (v: boolean) => void;
  markHelpful: (helpful: boolean) => Promise<void>;
  toggleSaved: () => Promise<void>;
  regenerate: () => Promise<void>;
  /** Generate today's tip on demand. Spends credits, so call it from a tap. */
  generate: () => Promise<void>;
}

export function useDailyTip(): UseDailyTipReturn {
  const { user, profile } = useAuth();
  const { client, selectedModel } = useAIProvider();
  const [tip, setTip] = useState<DailyTip | null>(null);
  const [state, setState] = useState<TipState>('loading');
  const [tipsEnabled, setTipsEnabledState] = useState<boolean>(
    () => getFeatureToggle('dailyTip'),
  );
  const generatingRef = useRef(false);

  const setTipsEnabled = useCallback((v: boolean) => {
    setFeatureToggle('dailyTip', v);
    setTipsEnabledState(v);
  }, []);

  const generate = useCallback(async () => {
    if (!user || !profile || !client || generatingRef.current) return;
    // The daily cap existed to bound *unattended* spending, back when this ran
    // itself on dashboard load. Generation is a deliberate tap now, so the cap
    // would only silently swallow the button press. The on/off toggle still
    // applies — someone who turned tips off should not be able to buy one.
    if (!getFeatureToggle('dailyTip')) return;
    generatingRef.current = true;
    setState('generating');
    try {
      const category = pickTipCategory(user.uid);
      const data = await generateTip(client, profile.level, category, selectedModel ?? 'gemini-2.5-flash');
      const row = await tipsApi.create({
        date: todayDate(),
        level: profile.level,
        category,
        title: data.title,
        tip: data.tip,
        examples: data.examples,
        memoryTrick: data.memoryTrick,
        proTip: data.proTip,
      });
      // Count only after a successful save — a failed attempt should not burn the daily slot
      incrementDailyCallCount('dailyTip');
      setTip(backendToFrontend(row));
      setState('ready');
    } catch {
      setState('error');
    } finally {
      generatingRef.current = false;
    }
  }, [user, profile, client, selectedModel]);

  useEffect(() => {
    // Drop the previous tip before deciding what to do. Both early returns below
    // used to leave it rendered, so one learner's tip stayed on screen through a
    // sign-out and through the whole refetch for the next one.
    setTip(null);

    if (!user || !profile) return;

    if (!tipsEnabled) {
      setState('disabled');
      return;
    }

    let cancelled = false;

    const load = async () => {
      setState('loading');
      try {
        const row = await tipsApi.today();
        if (cancelled) return;

        if (row) {
          if (row.level !== profile.level) {
            // Level changed since this tip was generated — discard and regenerate
            await tipsApi.delete(row.id).catch(() => undefined);
            if (cancelled) return;
            if (client) {
              resetDailyCallCount('dailyTip');
              setState('offer');
            } else {
              setState('no-ai');
            }
          } else {
            setTip(backendToFrontend(row));
            setState('ready');
          }
        } else if (client) {
          // No tip exists today. Any stored daily count is stale (from a prior
          // failed attempt), so reset it and offer — generating spends credits,
          // and this used to happen on first dashboard load with no prompt at
          // all, which is the worst way for a user to meet the credit system.
          resetDailyCallCount('dailyTip');
          setState('offer');
        } else {
          setState('no-ai');
        }
      } catch {
        if (!cancelled) setState('error');
      }
    };

    void load();
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.uid, profile?.level, tipsEnabled, !!client]);

  const markHelpful = useCallback(async (helpful: boolean) => {
    if (!tip) return;
    const updated = await tipsApi.update(Number(tip.id), { helpful });
    setTip(backendToFrontend(updated));
  }, [tip]);

  const toggleSaved = useCallback(async () => {
    if (!tip) return;
    const next = !tip.saved;
    const updated = await tipsApi.update(Number(tip.id), { saved: next });
    setTip(backendToFrontend(updated));
  }, [tip]);

  const regenerate = useCallback(async () => {
    if (tip) {
      await tipsApi.delete(Number(tip.id)).catch(() => undefined);
      setTip(null);
    }
    await generate();
  }, [tip, generate]);

  return { tip, state, tipsEnabled, setTipsEnabled, markHelpful, toggleSaved, regenerate, generate };
}

export async function fetchTipHistory(
  _userId: string,
  bookmarkedOnly = false,
): Promise<DailyTip[]> {
  const rows = await tipsApi.history(bookmarkedOnly);
  return rows.map(backendToFrontend);
}
