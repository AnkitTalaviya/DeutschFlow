import type { AIClient } from '../ai/types';
import type { CEFRLevel, TipCategory, TipExample } from '../../types';
import { TIP_CATEGORIES, TIP_CATEGORY_META } from '../../types';

const RECENT_CATEGORIES_KEY = 'df:tip:recent-categories';
const RECENT_LIMIT = 5;

// ── Category rotation ────────────────────────────────────────────────────────

function userSeed(userId: string): number {
  return userId.split('').reduce((acc, c) => (acc * 31 + c.charCodeAt(0)) & 0xffff, 0);
}

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = (seed * (i + 1) * 2654435761) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function pickTipCategory(userId: string): TipCategory {
  const recent: TipCategory[] = JSON.parse(
    localStorage.getItem(RECENT_CATEGORIES_KEY) ?? '[]',
  );
  const recentSet = new Set(recent.slice(-RECENT_LIMIT));
  const ordered = seededShuffle([...TIP_CATEGORIES], userSeed(userId));
  const picked = ordered.find((c) => !recentSet.has(c)) ?? ordered[0];

  const next = [...recent, picked].slice(-RECENT_LIMIT);
  localStorage.setItem(RECENT_CATEGORIES_KEY, JSON.stringify(next));
  return picked;
}

// ── AI prompt ────────────────────────────────────────────────────────────────

const LEVEL_CONTEXT: Record<CEFRLevel, string> = {
  A1: 'absolute beginner — simple present tense, basic nouns, numbers, greetings',
  A2: 'elementary — past tense, common everyday situations, simple sentences',
  B1: 'intermediate — can handle most everyday situations, forming opinions',
  B2: 'upper-intermediate — complex sentences, nuanced vocabulary, idiomatic expressions',
  C1: 'advanced — near-native fluency, subtle distinctions, formal/informal registers',
  C2: 'mastery — sophisticated grammar, rare vocabulary, cultural nuances',
};

export interface GeneratedTipData {
  title: string;
  tip: string;
  examples: TipExample[];
  memoryTrick?: string;
  proTip?: string;
}

export async function generateTip(
  client: AIClient,
  level: CEFRLevel,
  category: TipCategory,
  model: string,
): Promise<GeneratedTipData> {
  const meta = TIP_CATEGORY_META[category];

  const prompt = `You are a premium German language teacher. Generate ONE high-quality daily learning tip.

Category: ${meta.label} ${meta.emoji}
Learner level: ${level} (${LEVEL_CONTEXT[level]})

Rules:
- Be SPECIFIC and ACTIONABLE — no generic advice
- Pitch difficulty perfectly for ${level}: not too easy, not too hard
- Use real German that natives actually say
- Include 2–3 diverse examples (different contexts if possible)
- Memory trick: a mnemonic, rhyme, visual association, or pattern — only if genuinely helpful
- Pro tip: an insight that surprises even intermediate learners — only if relevant
- Keep the "tip" field to 2–4 clear, direct sentences

Respond ONLY with valid JSON — no markdown, no explanation:
{
  "title": "Catchy title under 8 words",
  "tip": "Core explanation. Specific. Educational.",
  "examples": [
    {"german": "German sentence or word", "english": "English translation", "note": "Optional grammar or usage note"},
    {"german": "...", "english": "..."}
  ],
  "memoryTrick": "Mnemonic or memory aid (omit key if not applicable)",
  "proTip": "Expert insight (omit key if not applicable)"
}`;

  const raw = await client.generateText({ prompt, model });
  const jsonMatch = raw.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('AI returned non-JSON response');

  const parsed = JSON.parse(jsonMatch[0]) as Record<string, unknown>;

  return {
    title: String(parsed.title ?? 'Today\'s German Tip'),
    tip: String(parsed.tip ?? ''),
    examples: Array.isArray(parsed.examples)
      ? (parsed.examples as TipExample[]).slice(0, 3)
      : [],
    memoryTrick: typeof parsed.memoryTrick === 'string' ? parsed.memoryTrick : undefined,
    proTip: typeof parsed.proTip === 'string' ? parsed.proTip : undefined,
  };
}
