import { useCallback, useEffect, useRef, useState } from 'react';
import { ID, Query } from 'appwrite';
import { COLLECTIONS, DATABASE_ID, databases } from '../lib/appwrite';
import { useAuth } from './useAuth';
import { useAIProvider } from './useAIProvider';
import { generateTip, pickTipCategory } from '../lib/tips/tipGenerator';
import type { DailyTip, TipCategory } from '../types';

const TIPS_ENABLED_KEY = 'df:tip:enabled';

function todayDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function docToTip(doc: Record<string, unknown>): DailyTip {
  return {
    id: doc.$id as string,
    userId: doc.userId as string,
    date: doc.date as string,
    level: doc.level as DailyTip['level'],
    category: doc.category as TipCategory,
    title: doc.title as string,
    tip: doc.tip as string,
    examples: JSON.parse((doc.examplesJson as string) ?? '[]'),
    memoryTrick: doc.memoryTrick as string | undefined,
    proTip: doc.proTip as string | undefined,
    helpful: doc.helpful == null ? null : Boolean(doc.helpful),
    saved: Boolean(doc.saved),
    createdAt: doc.createdAt as string,
  };
}

export type TipState = 'loading' | 'ready' | 'generating' | 'no-ai' | 'disabled' | 'error';

export interface UseDailyTipReturn {
  tip: DailyTip | null;
  state: TipState;
  tipsEnabled: boolean;
  setTipsEnabled: (v: boolean) => void;
  markHelpful: (helpful: boolean) => Promise<void>;
  toggleSaved: () => Promise<void>;
  regenerate: () => Promise<void>;
}

export function useDailyTip(): UseDailyTipReturn {
  const { user, profile } = useAuth();
  const { client, selectedModel } = useAIProvider();
  const [tip, setTip] = useState<DailyTip | null>(null);
  const [state, setState] = useState<TipState>('loading');
  const [tipsEnabled, setTipsEnabledState] = useState<boolean>(
    () => localStorage.getItem(TIPS_ENABLED_KEY) !== 'false',
  );
  const generatingRef = useRef(false);

  const setTipsEnabled = useCallback((v: boolean) => {
    localStorage.setItem(TIPS_ENABLED_KEY, v ? 'true' : 'false');
    setTipsEnabledState(v);
  }, []);

  const generate = useCallback(async () => {
    if (!user || !profile || !client || generatingRef.current) return;
    generatingRef.current = true;
    setState('generating');
    try {
      const category = pickTipCategory(user.uid);
      const data = await generateTip(client, profile.level, category, selectedModel ?? 'gemini-2.0-flash');
      const now = new Date().toISOString();
      const doc = await databases.createDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.dailyTips,
        documentId: ID.unique(),
        data: {
          userId: user.uid,
          date: todayDate(),
          level: profile.level,
          category,
          title: data.title,
          tip: data.tip,
          examplesJson: JSON.stringify(data.examples),
          memoryTrick: data.memoryTrick ?? null,
          proTip: data.proTip ?? null,
          helpful: null,
          saved: false,
          createdAt: now,
        },
      });
      setTip(docToTip(doc as unknown as Record<string, unknown>));
      setState('ready');
    } catch {
      setState('error');
    } finally {
      generatingRef.current = false;
    }
  }, [user, profile, client, selectedModel]);

  // Load or generate today's tip
  useEffect(() => {
    if (!user || !profile) return;

    if (!tipsEnabled) {
      setState('disabled');
      return;
    }

    let cancelled = false;

    const load = async () => {
      setState('loading');
      try {
        const res = await databases.listDocuments({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.dailyTips,
          queries: [
            Query.equal('userId', user.uid),
            Query.equal('date', todayDate()),
            Query.equal('level', profile.level),
            Query.limit(1),
          ],
        });

        if (cancelled) return;

        if (res.documents.length > 0) {
          setTip(docToTip(res.documents[0] as unknown as Record<string, unknown>));
          setState('ready');
        } else if (client) {
          await generate();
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
    await databases.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.dailyTips,
      documentId: tip.id,
      data: { helpful },
    });
    setTip((prev) => prev ? { ...prev, helpful } : null);
  }, [tip]);

  const toggleSaved = useCallback(async () => {
    if (!tip) return;
    const next = !tip.saved;
    await databases.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.dailyTips,
      documentId: tip.id,
      data: { saved: next },
    });
    setTip((prev) => prev ? { ...prev, saved: next } : null);
  }, [tip]);

  const regenerate = useCallback(async () => {
    if (tip) {
      // Delete today's tip so generate() creates a fresh one
      await databases.deleteDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.dailyTips,
        documentId: tip.id,
      }).catch(() => undefined);
      setTip(null);
    }
    await generate();
  }, [tip, generate]);

  return { tip, state, tipsEnabled, setTipsEnabled, markHelpful, toggleSaved, regenerate };
}

// Separate hook for history page
export async function fetchTipHistory(userId: string, bookmarkedOnly = false): Promise<DailyTip[]> {
  const queries = [
    Query.equal('userId', userId),
    Query.orderDesc('date'),
    Query.limit(50),
  ];
  if (bookmarkedOnly) queries.push(Query.equal('saved', true));

  const res = await databases.listDocuments({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.dailyTips,
    queries,
  });
  return res.documents.map((d) => docToTip(d as unknown as Record<string, unknown>));
}
