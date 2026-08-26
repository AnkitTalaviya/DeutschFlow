import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Loader2, RefreshCw, Sparkles, Star, Type } from 'lucide-react';

import { useAIClient } from '../../hooks/useAIClient';
import { useAIProvider } from '../../hooks/useAIProvider';
import { useFeatureToggle } from '../../hooks/useAIFeatureToggles';
import { FeatureOffBanner } from '../billing/FeatureOffBanner';
import { useAuth } from '../../hooks/useAuth';
import { useGrammarProgress } from '../../hooks/useGrammarProgress';
import { useGrammarTopic, useGrammarTopics } from '../../hooks/useGrammarTopics';
import { useLearningSession } from '../../hooks/useLearningSession';
import {
  LINE_SPACING_CLASSES,
  TEXT_SIZE_CLASSES,
  useReadingPreferences,
} from '../../hooks/useReadingPreferences';
import type { AIGrammarExplanation } from '../../lib/ai/types';
import { readContentCache, writeContentCache } from '../../lib/content/contentCache';
import { learningPathRepository } from '../../lib/content/learningPathRepository';
import { LEARN_RETURN_CHAPTER_KEY } from '../../lib/learn/activityIntents';
import { recordLearningActivityProgress } from '../../lib/learn/progressService';
import { claimDailyReward, recordActivity } from '../../lib/progress/activityRewards';
import { cn } from '../../lib/utils';
import type { AppView } from '../../types';
import { AIRestrictedNotice } from '../AIRestrictedNotice';
import { GenderChip, CEFRBadge } from '../ui/Badge';
import { colors, fonts, radius } from '../../lib/theme/tokens';
import { GrammarLesson } from './GrammarLesson';
import { QuizHistorySummary } from './QuizHistorySummary';
import { ReadingControls } from './ReadingControls';
import { FLASHCARD_THEME_KEY } from '../../lib/search/keys';

export const GRAMMAR_TOPIC_ID_KEY = 'sprako:grammar:topicId';

interface GrammarTopicPageProps {
  setView: (view: AppView) => void;
  onBack: () => void;
}

function estimateReadingTime(words: string): number {
  const count = words.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(count / 200));
}

// Minimum seconds on page before grammar reading XP is awarded
const MIN_READ_SECONDS = 30;

/** Extract the first definite article from a German example sentence for GenderChip. */
function extractArticle(german: string): 'der' | 'die' | 'das' | null {
  const match = /\b(der|die|das)\b/i.exec(german);
  if (!match) return null;
  return match[1].toLowerCase() as 'der' | 'die' | 'das';
}

/**
 * Set the final word of a heading in coral italic — the signature headline
 * treatment in df_design (Deutsch*flow*, "German that *actually* sticks").
 * Single-word titles are left alone; italicising the whole thing looks broken.
 */
function emphasiseLastWord(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length < 2) return title;
  const last = words.pop() as string;
  return (
    <>
      {words.join(' ')}{' '}
      <span style={{ fontStyle: 'italic', color: colors.brand.coral }}>{last}</span>
    </>
  );
}

/** True for topics where the article declension reference table adds value. */
function isCaseTopic(topicId: string): boolean {
  return /article|nominativ|akkusativ|dativ|genitiv|accusativ|nominative|accusative|dative|genitive/i.test(topicId);
}

// ── Static definite-article declension table ───────────────────────────────
const DEF_TABLE_ROWS: { label: string; article: 'der' | 'die' | 'das'; cells: string[] }[] = [
  { label: 'Mask.', article: 'der', cells: ['der', 'den', 'dem', 'des'] },
  { label: 'Fem.',  article: 'die', cells: ['die', 'die', 'der', 'der'] },
  { label: 'Neut.', article: 'das', cells: ['das', 'das', 'dem', 'des'] },
  { label: 'Pl.',   article: 'die', cells: ['die', 'die', 'den', 'der'] },
];
const CASE_HEADERS = ['', 'Nom.', 'Akk.', 'Dat.', 'Gen.'];

const genderCell: Record<'der' | 'die' | 'das', { text: string; bg: string }> = {
  der: { text: colors.gender.der, bg: 'rgba(123,140,255,0.08)' },
  die: { text: colors.gender.die, bg: 'rgba(255,122,138,0.08)' },
  das: { text: colors.gender.das, bg: 'rgba(107,226,181,0.08)' },
};

function ArticleDeclensionTable() {
  return (
    <section style={{ marginBottom: 0 }}>
      <p style={{
        fontFamily: fonts.mono, fontSize: 9, fontWeight: 700,
        letterSpacing: '0.12em', textTransform: 'uppercase',
        color: colors.text.quaternary, margin: '0 0 10px',
      }}>
        Artikel-Deklination (bestimmt)
      </p>
      <div style={{
        borderRadius: radius['2xl'], overflow: 'hidden',
        border: `1px solid ${colors.line.default}`,
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: colors.surface.s3 }}>
              {CASE_HEADERS.map((h) => (
                <th key={h} style={{
                  padding: '8px 12px', textAlign: h === '' ? 'left' : 'center',
                  fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  color: colors.text.tertiary, borderBottom: `1px solid ${colors.line.default}`,
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DEF_TABLE_ROWS.map((row, ri) => {
              const gc = genderCell[row.article];
              return (
                <tr
                  key={row.label}
                  style={{ background: ri % 2 === 0 ? colors.surface.s1 : colors.surface.s2 }}
                >
                  {/* Row label */}
                  <td style={{
                    padding: '9px 12px',
                    fontFamily: fonts.mono, fontSize: 11, fontWeight: 700,
                    color: colors.text.tertiary,
                    borderBottom: ri < DEF_TABLE_ROWS.length - 1 ? `1px solid ${colors.line.soft}` : undefined,
                    whiteSpace: 'nowrap',
                  }}>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6,
                    }}>
                      {row.label}
                      <GenderChip article={row.article} showLabel={false} size="sm" />
                    </span>
                  </td>
                  {/* Case cells */}
                  {row.cells.map((cell, ci) => (
                    <td key={ci} style={{
                      padding: '9px 12px', textAlign: 'center',
                      fontFamily: fonts.mono, fontSize: 13, fontWeight: 700,
                      color: gc.text, background: gc.bg,
                      borderBottom: ri < DEF_TABLE_ROWS.length - 1 ? `1px solid ${colors.line.soft}` : undefined,
                      borderLeft: `1px solid ${colors.line.soft}`,
                    }}>
                      {cell}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function GrammarTopicPage({ setView, onBack }: GrammarTopicPageProps) {
  const { t } = useTranslation();
  // State rather than a bare sessionStorage read, so the "next topic" links at
  // the end of a lesson can move to a neighbour without a full navigation.
  const [topicId, setTopicId] = useState(() => sessionStorage.getItem(GRAMMAR_TOPIC_ID_KEY) ?? '');
  const { topic, loading: topicLoading } = useGrammarTopic(topicId);
  const { topics: siblingTopics } = useGrammarTopics(topic?.level);
  const { user } = useAuth();
  const { recordMap, saveProgress } = useGrammarProgress();
  const { getFeatureAvailability, openSetup, formatProviderError } = useAIProvider();
  const { explainGrammar } = useAIClient();
  const { prefs, setPrefs } = useReadingPreferences();
  const ls = useLearningSession();
  // Track when the user arrived on this page for reading-time validation
  const pageOpenedAtRef = useRef(Date.now());

  const [showControls, setShowControls] = useState(false);
  const [aiExplanation, setAIExplanation] = useState<AIGrammarExplanation | null>(null);
  const [aiFromCache, setAIFromCache] = useState(false);
  const [aiLoading, setAILoading] = useState(false);
  const [aiError, setAIError] = useState<string | null>(null);
  const [grammarBlocked, setGrammarBlocked] = useState(false);

  // Auto-load cached explanation when topic becomes available — no API call needed.
  useEffect(() => {
    if (!topic) return;
    const key = `grammar-explain:${topic.id}:${topic.level}`;
    const cached = readContentCache<AIGrammarExplanation>(key, 30 * 24 * 60 * 60 * 1000);
    if (cached) {
      setAIExplanation(cached);
      setAIFromCache(true);
    }
  // Only run when the topic changes, not on every render.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic?.id]);

  // Signal interactions when user opens the AI explanation or controls
  useEffect(() => {
    ls.signalInteraction();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showControls, aiExplanation]);

  const grammarFeature = getFeatureAvailability('grammar_explanations');
  const grammarToggled = useFeatureToggle('grammarExplanation');

  if (topicLoading) {
    return (
      <div style={{
        minHeight: '50dvh', display: 'flex', alignItems: 'center',
        justifyContent: 'center', padding: 24, textAlign: 'center',
      }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 12,
          borderRadius: radius['2xl'], background: colors.surface.s2,
          padding: '14px 20px',
          fontFamily: fonts.body, fontSize: 14, fontWeight: 600,
          color: colors.text.secondary,
        }}>
          <Loader2 size={18} className="animate-spin" color={colors.brand.coral} />
          {t('grammarTopic.loading')}
        </div>
      </div>
    );
  }

  if (!topic) {
    return (
      <div style={{
        minHeight: '50dvh', display: 'flex', alignItems: 'center',
        justifyContent: 'center', padding: 24, textAlign: 'center',
      }}>
        <div>
          <p style={{ fontFamily: fonts.body, fontSize: 14, fontWeight: 600, color: colors.text.tertiary }}>
            {t('common.comingSoon')}
          </p>
          <button
            onClick={onBack}
            style={{
              marginTop: 16, background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: fonts.body, fontSize: 14, fontWeight: 700,
              color: colors.brand.coral,
            }}
          >
            {t('common.back')}
          </button>
        </div>
      </div>
    );
  }

  const progress = recordMap.get(topic.id);
  const textClass = cn(TEXT_SIZE_CLASSES[prefs.textSize], LINE_SPACING_CLASSES[prefs.lineSpacing]);

  const allText = [
    topic.explanation,
    topic.whyItMatters,
    topic.quickTip,
    ...topic.examples.map((e) => `${e.german} ${e.english}`),
    ...topic.commonMistakes,
  ].join(' ');
  const readingMinutes = estimateReadingTime(allText);

  const handleStartQuiz = () => {
    setView('grammar-quiz');
  };

  // Related-topic ids resolved to titles. Ids that no longer exist are dropped
  // rather than rendered as dead links.
  const relatedLinks = (topic?.relatedTopics ?? [])
    .map((id) => {
      const match = siblingTopics.find((s) => s.id === id);
      return match ? { id: match.id, title: match.title } : null;
    })
    .filter((x): x is { id: string; title: string } => x !== null);

  /**
   * Hand the deck generator a theme and jump there — the same one-shot
   * sessionStorage hand-off the search screen and the exam plan already use,
   * so arriving at the deck screen any other way does not reopen this deck.
   */
  const handleOpenDeck = (theme: string) => {
    try {
      window.sessionStorage.setItem(FLASHCARD_THEME_KEY, theme);
    } catch {
      // private mode: the deck screen still opens, just without the preselection
    }
    setView('srs');
  };

  const handleOpenTopic = (nextId: string) => {
    window.sessionStorage.setItem(GRAMMAR_TOPIC_ID_KEY, nextId);
    setTopicId(nextId);
    pageOpenedAtRef.current = Date.now();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarkComplete = async () => {
    const nextCompleted = !progress?.completed;
    await saveProgress(topic.id, { completed: nextCompleted });

    if (nextCompleted && user) {
      // Only award grammar XP when the user actually spent time reading
      const readSeconds = (Date.now() - pageOpenedAtRef.current) / 1_000;
      if (readSeconds >= MIN_READ_SECONDS && claimDailyReward(`grammar_read:${topic.id}`)) {
        const award = ls.trackEvent('grammar_section_read');
        void recordActivity({
          uid: user.uid,
          activityType: 'grammar_read',
          theme: `grammar:${topic.id}`,
          xpEarned: award?.finalXp ?? 8,
          // One topic, read to the end.
          itemsSeen: 1,
          itemsCorrect: 1,
        });
      }

      const chapterId = window.sessionStorage.getItem(LEARN_RETURN_CHAPTER_KEY);
      if (chapterId) {
        const chapter = await learningPathRepository.getChapterById(chapterId);
        if (chapter) {
          void recordLearningActivityProgress({
            userId: user.uid,
            chapter,
            completedActivityId: `${chapterId}-grammar`,
          });
        }
      }
    }
  };

  const requestAI = async (forceRefresh = false) => {
    if (!grammarToggled) {
      setGrammarBlocked(true);
      return;
    }
    setGrammarBlocked(false);
    if (!grammarFeature.enabled) {
      openSetup(grammarFeature.setupMode);
      return;
    }

    const cacheKey = `grammar-explain:${topic.id}:${topic.level}`;

    // Serve from cache unless the user explicitly requested a refresh.
    if (!forceRefresh) {
      const cached = readContentCache<AIGrammarExplanation>(cacheKey, 30 * 24 * 60 * 60 * 1000);
      if (cached) {
        setAIExplanation(cached);
        setAIFromCache(true);
        return;
      }
    }

    setAILoading(true);
    setAIError(null);
    setAIFromCache(false);
    try {
      const res = await explainGrammar({ topic: topic.title, level: topic.level });
      setAIExplanation(res);
      writeContentCache(cacheKey, res);
    } catch (err) {
      setAIError(formatProviderError(err));
    } finally {
      setAILoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Header ──────────────────────────────────────────────────────────── */}
      <header style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button
          onClick={onBack}
          style={{
            flexShrink: 0, width: 40, height: 40,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            borderRadius: radius.lg, background: colors.surface.s2,
            border: `1px solid ${colors.line.default}`,
            color: colors.text.secondary, cursor: 'pointer',
          }}
          aria-label={t('common.back')}
        >
          <ArrowLeft size={18} />
        </button>

        {/* Level + progress badges */}
        <div style={{ display: 'flex', minWidth: 0, flex: 1, flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
          <CEFRBadge level={topic.level} />
          {progress?.completed && (
            <span style={{
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              padding: '3px 10px', borderRadius: radius.full,
              background: 'rgba(107,226,181,0.15)', color: colors.semantic.success,
            }}>
              {t('grammarTopic.done')}
            </span>
          )}
          {progress?.completedQuiz && (
            <span style={{
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              padding: '3px 10px', borderRadius: radius.full,
              background: 'rgba(123,140,255,0.15)', color: colors.semantic.ai,
            }}>
              {t('grammarTopic.quizPassed')}
            </span>
          )}
          {progress?.difficult && (
            <span style={{
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              padding: '3px 10px', borderRadius: radius.full,
              background: 'rgba(255,178,62,0.15)', color: colors.semantic.attention,
            }}>
              {t('grammarTopic.difficult')}
            </span>
          )}
        </div>

        {/* Reading controls toggle */}
        <button
          onClick={() => setShowControls((v) => !v)}
          style={{
            flexShrink: 0, width: 40, height: 40,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            borderRadius: radius.lg, cursor: 'pointer',
            background: showControls ? 'rgba(123,140,255,0.15)' : colors.surface.s2,
            border: `1px solid ${showControls ? 'rgba(123,140,255,0.3)' : colors.line.default}`,
            color: showControls ? colors.semantic.ai : colors.text.secondary,
          }}
          aria-label={t('grammarTopic.readingSettings')}
        >
          <Type size={18} />
        </button>
      </header>

      {/* ── Reading controls panel (child component — untouched) ────────────── */}
      {showControls && (
        <ReadingControls
          prefs={prefs}
          onChange={setPrefs}
          onClose={() => setShowControls(false)}
        />
      )}

      {/* ── Title + meta ─────────────────────────────────────────────────────
          Fraunces at weight 400 with the last word set in coral italic, which
          is the headline treatment used throughout df_design (Deutsch*flow*,
          "German that *actually* sticks"). */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={{
          fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
          textTransform: 'uppercase', color: colors.semantic.ai,
          background: `${colors.semantic.ai}1A`, padding: '4px 9px', borderRadius: 6,
          alignSelf: 'flex-start',
        }}>
          {topic.level}{topic.category ? ` · ${topic.category}` : ''}
        </span>
        <h1
          className="wrap-anywhere"
          style={{ fontFamily: fonts.display, fontSize: 27, fontWeight: 400, letterSpacing: '-0.025em', color: colors.text.primary, margin: 0, lineHeight: 1.15 }}
        >
          {emphasiseLastWord(topic.title)}
        </h1>
        <p
          className={cn('wrap-anywhere', textClass)}
          style={{ color: colors.text.secondary, margin: 0 }}
        >
          {topic.summary}
        </p>
        <p style={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: colors.text.quaternary, margin: 0 }}>
          {t('grammarTopic.readingQuiz', { min: readingMinutes, count: topic.quiz.length })}
        </p>
      </div>

      {/* ── Declension reference table (case/article topics only) ────────────── */}
      {isCaseTopic(topic.id) && <ArticleDeclensionTable />}

      {/* ── Lesson ───────────────────────────────────────────────────────────
          Topics that come through the backend adapter (B1+) carry a structured
          `lesson`, so they get the stepped, interactive view. The inline A1/A2
          topics have no structured lesson and keep the original prose card. */}
      {topic.lesson ? (
        <GrammarLesson
          lesson={topic.lesson}
          examples={topic.examples}
          exampleNotes={topic.exampleNotes}
          textClass={textClass}
          onStartQuiz={handleStartQuiz}
          quizCount={topic.quiz.length}
          related={relatedLinks}
          onOpenTopic={handleOpenTopic}
          decks={topic.practiceDecks}
          onOpenDeck={handleOpenDeck}
        />
      ) : (
        <section style={{
          borderRadius: radius['3xl'], background: colors.surface.s1,
          border: `1px solid ${colors.line.default}`, padding: 20,
          display: 'flex', flexDirection: 'column', gap: 16,
        }}>
          {topic.explanation.split('\n\n').filter(Boolean).map((para, i) => (
            <p
              key={i}
              className={cn('wrap-anywhere font-medium', textClass)}
              style={{ color: colors.text.secondary, margin: 0 }}
            >
              {para}
            </p>
          ))}
        </section>
      )}

      {/* ── Why it matters + quick tip ───────────────────────────────────────── */}
      <section style={{
        borderRadius: radius['3xl'], background: colors.surface.s1,
        border: `1px solid ${colors.line.default}`, padding: 20,
        display: 'flex', flexDirection: 'column', gap: 16,
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <p style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: colors.text.quaternary, margin: '0 0 4px' }}>
              {t('grammarTopic.whyItMatters')}
            </p>
            <p
              className={cn('wrap-anywhere font-medium', textClass)}
              style={{ color: colors.text.secondary, margin: 0 }}
            >
              {topic.whyItMatters}
            </p>
          </div>
          <div>
            <p style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: colors.brand.coral, margin: '0 0 4px' }}>
              {t('grammarTopic.quickTip')}
            </p>
            <p
              className={cn('wrap-anywhere font-medium', textClass)}
              style={{ color: colors.text.secondary, margin: 0 }}
            >
              {topic.quickTip}
            </p>
          </div>
        </div>
      </section>

      {/* ── Examples ─────────────────────────────────────────────────────────── */}
      {prefs.showExamples && topic.examples.length > 0 && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: colors.text.quaternary, margin: 0 }}>
            {t('grammarTopic.examples')}
          </h2>
          {topic.examples.map((ex) => {
            const article = extractArticle(ex.german);
            return (
              <div
                key={ex.german}
                style={{
                  borderRadius: radius['2xl'],
                  border: `1px solid ${colors.line.default}`,
                  background: colors.surface.s1,
                  padding: 16,
                }}
              >
                {/* German sentence with GenderChip */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  {article && (
                    <span style={{ flexShrink: 0, marginTop: 2 }}>
                      <GenderChip article={article} size="sm" />
                    </span>
                  )}
                  <p
                    className={cn('wrap-anywhere font-bold', textClass)}
                    style={{ color: colors.text.primary, margin: 0 }}
                  >
                    {ex.german}
                  </p>
                </div>
                {/* Translation */}
                {prefs.showTranslations && (
                  <p
                    className={cn('mt-2 wrap-anywhere font-medium', textClass)}
                    style={{ color: colors.text.tertiary, margin: '8px 0 0' }}
                  >
                    {ex.english}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* ── Common mistakes ───────────────────────────────────────────────────── */}
      {topic.commonMistakes.length > 0 && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: colors.text.quaternary, margin: 0 }}>
            {t('grammarTopic.commonMistakes')}
          </h2>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: 0, padding: 0, listStyle: 'none' }}>
            {topic.commonMistakes.map((mistake) => (
              <li
                key={mistake}
                className={cn('wrap-anywhere font-medium', textClass)}
                style={{
                  borderRadius: radius['2xl'],
                  background: 'rgba(255,122,138,0.08)',
                  border: '1px solid rgba(255,122,138,0.18)',
                  padding: '10px 16px',
                  color: colors.semantic.error,
                }}
              >
                {mistake}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ── Mark complete / difficult ─────────────────────────────────────────── */}
      <section style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button
          onClick={() => void saveProgress(topic.id, { difficult: !progress?.difficult })}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            borderRadius: radius.full, padding: '8px 16px',
            fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
            letterSpacing: '0.1em', textTransform: 'uppercase',
            background: 'none', cursor: 'pointer',
            border: `1px solid ${colors.line.default}`,
            color: colors.text.secondary,
          }}
        >
          <Star
            size={12}
            fill={progress?.difficult ? colors.semantic.attention : 'none'}
            color={colors.semantic.attention}
          />
          {progress?.difficult ? t('grammarTopic.markedDifficult') : t('grammarTopic.markDifficult')}
        </button>
        <button
          onClick={() => void handleMarkComplete()}
          style={{
            borderRadius: radius.full, padding: '8px 16px',
            fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
            letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none',
            cursor: 'pointer',
            background: progress?.completed ? colors.semantic.success : colors.brand.coral,
            color: 'white',
          }}
        >
          {progress?.completed ? t('grammarTopic.completedCheck') : t('grammarTopic.markComplete')}
        </button>
      </section>

      {/* ── Quiz card (child component — untouched) ───────────────────────────── */}
      {topic.quiz.length > 0 && (
        <QuizHistorySummary
          progress={progress}
          questionCount={topic.quiz.length}
          onStartQuiz={handleStartQuiz}
        />
      )}

      {/* ── AI deep dive ──────────────────────────────────────────────────────── */}
      <section style={{
        borderRadius: radius['3xl'], border: `1px solid ${colors.line.default}`,
        background: colors.surface.s1, padding: 20,
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
          <div>
            <p style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: colors.text.quaternary, margin: '0 0 4px' }}>
              {t('grammarTopic.aiDeepDive')}
            </p>
            <h3 style={{ fontFamily: fonts.display, fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em', color: colors.text.primary, margin: 0 }}>
              {t('grammarTopic.deeperExplanation')}
            </h3>
          </div>
          <div style={{
            flexShrink: 0, width: 44, height: 44,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            borderRadius: radius.lg, background: 'rgba(123,140,255,0.12)',
            color: colors.semantic.ai,
          }}>
            <Sparkles size={18} />
          </div>
        </div>

        {grammarFeature.enabled ? (
          <>
            <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <button
                onClick={() => void requestAI()}
                disabled={aiLoading}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  borderRadius: radius.full, padding: '8px 16px',
                  fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                  letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none',
                  background: aiLoading ? colors.surface.s3 : colors.semantic.ai,
                  color: aiLoading ? colors.text.quaternary : 'white',
                  cursor: aiLoading ? 'not-allowed' : 'pointer',
                }}
              >
                {aiLoading
                  ? <Loader2 size={14} className="animate-spin" />
                  : <Sparkles size={14} />}
                {aiLoading ? t('common.loading') : t('grammarTopic.askAI')}
              </button>

              {aiFromCache && !aiLoading && (
                <button
                  onClick={() => void requestAI(true)}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    borderRadius: radius.full, padding: '8px 12px',
                    fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                    background: 'none', cursor: 'pointer',
                    border: `1px solid ${colors.line.default}`,
                    color: colors.text.tertiary,
                  }}
                >
                  <RefreshCw size={12} />
                  {t('grammarTopic.refresh')}
                </button>
              )}
            </div>

            {grammarBlocked && (
              <div style={{ marginTop: 12 }}>
                <FeatureOffBanner feature="grammarExplanation" onEnabled={() => setGrammarBlocked(false)} />
              </div>
            )}

            {aiError && (
              <p style={{ marginTop: 12, fontFamily: fonts.body, fontSize: 14, fontWeight: 500, color: colors.semantic.error }}>
                {aiError}
              </p>
            )}

            {aiExplanation && (
              <div style={{
                marginTop: 16, borderRadius: radius['2xl'],
                background: colors.surface.s2,
                border: `1px solid ${colors.line.soft}`,
                padding: 16, display: 'flex', flexDirection: 'column', gap: 12,
              }}>
                {aiFromCache && (
                  <p style={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: colors.text.quaternary, margin: 0 }}>
                    {t('grammarTopic.cachedNoCredits')}
                  </p>
                )}
                <p
                  className={cn('wrap-anywhere font-medium', textClass)}
                  style={{ color: colors.text.secondary, margin: 0 }}
                >
                  {aiExplanation.explanation}
                </p>
                {aiExplanation.rules.length > 0 && (
                  <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {aiExplanation.rules.slice(0, 3).map((rule) => (
                      <li
                        key={rule}
                        className={cn('wrap-anywhere font-medium', textClass)}
                        style={{ color: colors.text.tertiary }}
                      >
                        — {rule}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </>
        ) : (
          <AIRestrictedNotice
            title={t('grammarTopic.connectAITitle')}
            description={t('grammarTopic.connectAIDesc')}
            reason={grammarFeature.reason}
            ctaLabel={t('grammarTopic.addGeminiKey')}
            onCta={() => openSetup(grammarFeature.setupMode)}
          />
        )}
      </section>
    </div>
  );
}
