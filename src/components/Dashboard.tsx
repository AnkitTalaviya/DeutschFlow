import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight, BookOpen, Brain, ChevronRight,
  Gamepad2, GraduationCap, Mic2, Sparkles, Star, MessageSquare, X,
} from 'lucide-react';
import { motion } from 'motion/react';

import { Capacitor } from '@capacitor/core';
import { getDailyVocabularyCacheKey, getLegacyDailyVocabularyCacheKey } from '../lib/date';
import { useAIProvider } from '../hooks/useAIProvider';
import { VocabWidget } from '../plugins/VocabWidget';
import { useAuth } from '../hooks/useAuth';
import { listResumePoints, type ResumePoint } from '../lib/progress/resumeStore';
import { clearResumePoint } from '../lib/progress/resumeStore';
import { FLASHCARD_THEME_KEY, TRAINING_TASK_ID_KEY } from '../lib/search/keys';
import { GRAMMAR_TOPIC_ID_KEY } from './grammar/GrammarTopicPage';
import { ACTIVITY_XP, claimDailyReward, recordActivity } from '../lib/progress/activityRewards';
import { useDailyPlan } from '../hooks/useDailyPlan';
import { useGrammarTopics } from '../hooks/useGrammarTopics';
import { useProgress } from '../hooks/useProgress';
import { useSRSDeck } from '../hooks/useSRSDeck';
import type { AppView } from '../types';
import { StreakCalendarModal } from './dashboard/StreakCalendarModal';
import { WeeklyLearningChart } from './dashboard/WeeklyLearningChart';
import { WeakAreasCard } from './dashboard/WeakAreasCard';
import { colors, fonts, radius } from '../lib/theme/tokens';
import { CEFRBadge, StreakPill } from './ui/Badge';
import logo from '../assets/icon-mark.svg?url';

function queueCreateFlashcardIntent() {
  if (typeof window !== 'undefined') {
    window.sessionStorage.setItem('sprako:srs:intent', 'create');
  }
}

// df-token icon palette for the feature grid / today cards
const ic = {
  learn:         { bg: `${colors.semantic.success}22`,   fg: colors.semantic.success },
  dictionary:    { bg: `${colors.semantic.attention}22`, fg: colors.semantic.attention },
  phrasebook:    { bg: `${colors.semantic.ai}22`,        fg: colors.semantic.ai },
  storyOn:       { bg: `${colors.brand.coral}22`,        fg: colors.brand.coral },
  storyOff:      { bg: colors.surface.s3,                fg: colors.text.tertiary },
  pronunciation: { bg: `${colors.semantic.error}22`,     fg: colors.semantic.error },
  starred:       { bg: `${colors.semantic.attention}22`, fg: colors.semantic.attention },
  brain:         { bg: `${colors.semantic.ai}22`,        fg: colors.semantic.ai },
  brainDue:      { bg: `${colors.semantic.error}22`,     fg: colors.semantic.error },
};

// Shared reusable CSSProperties objects — typed to avoid literal-widening issues
const row: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
};

const cardBase: CSSProperties = {
  background: colors.surface.s1,
  border: `1px solid ${colors.line.soft}`,
  borderRadius: radius['2xl'],
  padding: '14px 18px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 14,
  textAlign: 'left',
  cursor: 'pointer',
  width: '100%',
};

const eyebrow: CSSProperties = {
  fontFamily: fonts.body,
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  color: colors.text.tertiary,
  marginBottom: 2,
};

const bodyLg: CSSProperties = {
  fontFamily: fonts.body,
  fontSize: 15,
  fontWeight: 700,
  color: colors.text.primary,
};

export function Dashboard({ setView }: { setView: (view: AppView) => void }) {
  const { t } = useTranslation();
  const { profile, user } = useAuth();
  const { items } = useSRSDeck();
  const { getFeatureAvailability } = useAIProvider();
  const storyFeature = getFeatureAvailability('story_generation');
  const { topics: dailyGrammarTopics } = useGrammarTopics(profile?.level ?? 'A1');
  const [dailyWords, setDailyWords] = useState<Array<{ word: string; translation: string }>>([]);
  const [dailyWordIndex, setDailyWordIndex] = useState(0);
  const [streakCalendarOpen, setStreakCalendarOpen] = useState(false);
  const [vocabBrowseCount, setVocabBrowseCount] = useState(0);
  // Anything the learner left unfinished, so the next visit can pick it up
  // rather than making them remember where they were.
  const [resumePoints, setResumePoints] = useState<ResumePoint[]>([]);
  useEffect(() => {
    setResumePoints(user ? listResumePoints(user.uid).slice(0, 3) : []);
  }, [user]);

  /**
   * Reopen the exact thing, not just the screen it lives on. Each target
   * already reads a hand-off key on arrival — the same mechanism search uses —
   * so this needs no new routing.
   */
  const openResumePoint = (point: ResumePoint) => {
    try {
      if (point.kind === 'training') {
        window.sessionStorage.setItem(TRAINING_TASK_ID_KEY, point.key);
        setView('training');
        return;
      }
      if (point.kind === 'grammar') {
        window.sessionStorage.setItem(GRAMMAR_TOPIC_ID_KEY, point.key);
        setView('grammar-quiz');
        return;
      }
      const theme = typeof point.data?.theme === 'string' ? point.data.theme : '';
      // A deck built from filters alone (e.g. "everything due") has no theme to
      // reopen, so the study screen is the closest honest destination.
      if (theme) window.sessionStorage.setItem(FLASHCARD_THEME_KEY, theme);
      setView('srs');
    } catch {
      setView(point.kind === 'training' ? 'training' : 'srs');
    }
  };

  const dismissResumePoint = (point: ResumePoint) => {
    if (user) clearResumePoint(user.uid, point.kind, point.key);
    setResumePoints((prev) => prev.filter((p) => !(p.kind === point.kind && p.key === point.key)));
  };

  const dueCount = useMemo(
    () => items.filter((item) => new Date(item.nextReview) <= new Date()).length,
    [items],
  );
  const progress = useProgress(items);
  const dailyPlan = useDailyPlan({
    dueCount,
    todayReviewCount: progress.todayReviewCount,
    grammarCompletedToday: progress.grammarCompletionsToday,
  });
  const grammarBite = useMemo(() => {
    if (!dailyGrammarTopics.length) return null;
    const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
    return dailyGrammarTopics[dayIndex % dailyGrammarTopics.length];
  }, [dailyGrammarTopics]);

  useEffect(() => {
    if (!profile?.level) { setDailyWords([]); setDailyWordIndex(0); return; }
    const saved =
      window.localStorage.getItem(getDailyVocabularyCacheKey(profile.level)) ??
      window.localStorage.getItem(getLegacyDailyVocabularyCacheKey(profile.level));
    if (!saved) { setDailyWords([]); setDailyWordIndex(0); return; }
    try {
      const parsed = JSON.parse(saved);
      const words = Array.isArray(parsed) ? parsed : [];
      setDailyWords(words);
      setDailyWordIndex(0);
      if (Capacitor.isNativePlatform() && words.length > 0) {
        VocabWidget.setWords({ wordsJson: JSON.stringify(words) }).catch(() => undefined);
      }
    } catch { setDailyWords([]); setDailyWordIndex(0); }
  }, [profile?.level]);

  useEffect(() => {
    if (!user || dailyWords.length === 0 || vocabBrowseCount < Math.min(3, dailyWords.length)) return;
    if (claimDailyReward('vocab')) {
      void recordActivity({
        uid: user.uid,
        activityType: 'vocab',
        theme: 'vocab:daily',
        xpEarned: ACTIVITY_XP.vocab_reviewed,
      });
    }
  }, [vocabBrowseCount, dailyWords.length, user]);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    VocabWidget.getStarredWords()
      .then(({ starredJson }) => {
        const words: Array<{ word: string; translation: string }> = JSON.parse(starredJson);
        if (!words.length) return;
        const existing = new Set<string>(
          JSON.parse(window.localStorage.getItem('sprako:starred') ?? '[]'),
        );
        let changed = false;
        words.forEach(({ word }) => { if (!existing.has(word)) { existing.add(word); changed = true; } });
        if (changed) window.localStorage.setItem('sprako:starred', JSON.stringify([...existing]));
      })
      .catch(() => undefined);
  // Run once on mount
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!profile) {
    return (
      <div className="mx-auto max-w-lg px-1 pt-2 pb-28 flex flex-col gap-3">
        <div className="h-44 animate-pulse rounded-[1.75rem] bg-df-s2" />
        <div className="h-20 animate-pulse rounded-[1.75rem] bg-df-s2" />
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-xl bg-df-s2" />
          ))}
        </div>
        <div className="h-32 animate-pulse rounded-[1.75rem] bg-df-s2" />
      </div>
    );
  }

  const dailyWord = dailyWords[dailyWordIndex] ?? null;
  const firstName = profile.displayName.split(' ')[0] || 'Learner';
  const goalProgress = Math.min(100, Math.round((progress.estimatedMinutesToday / Math.max(dailyPlan.goalMinutes, 1)) * 100));

  const featureGrid = [
    {
      label: t('dashboard.learnPath'),
      sub: t('dashboard.grammarLessons'),
      Icon: GraduationCap,
      palette: ic.learn,
      view: 'learn' as AppView,
      badge: undefined as string | undefined,
    },
    {
      label: t('dashboard.dictionary'),
      sub: t('dashboard.searchSave'),
      Icon: BookOpen,
      palette: ic.dictionary,
      view: 'dictionary' as AppView,
      badge: undefined as string | undefined,
    },
    {
      label: t('dashboard.phrasebook'),
      sub: t('dashboard.realScenarios'),
      Icon: MessageSquare,
      palette: ic.phrasebook,
      view: 'phrasebook' as AppView,
      badge: undefined as string | undefined,
    },
    {
      label: t('dashboard.aiStories'),
      sub: storyFeature.enabled ? t('dashboard.generateNow') : t('common.needsAIKey'),
      Icon: Sparkles,
      palette: storyFeature.enabled ? ic.storyOn : ic.storyOff,
      view: (storyFeature.enabled ? 'story' : 'profile') as AppView,
      badge: storyFeature.enabled ? t('common.ai') : undefined,
    },
    {
      label: t('dashboard.pronunciation'),
      sub: t('dashboard.speakCompare'),
      Icon: Mic2,
      palette: ic.pronunciation,
      view: 'quiz' as AppView,
      badge: undefined as string | undefined,
    },
    {
      label: t('dashboard.starred'),
      sub: t('dashboard.savedWords'),
      Icon: Star,
      palette: ic.starred,
      view: 'starred' as AppView,
      badge: undefined as string | undefined,
    },
  ];

  return (
    <div
      className="mx-auto max-w-lg px-1 pt-2 pb-28"
      style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
    >

      {/* ── Continue where you left off ──────────────────────────────── */}
      {resumePoints.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: colors.surface.s1,
            border: `1px solid ${colors.brand.coral}44`,
            borderRadius: radius.lg,
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <span style={{
            fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.12em',
            textTransform: 'uppercase', color: colors.brand.coral,
          }}>
            {t('resume.hubTitle')}
          </span>
          {resumePoints.map((point) => (
            <div
              key={`${point.kind}:${point.key}`}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                borderRadius: 12, padding: '4px 6px 4px 12px',
                background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
              }}
            >
              <button
                type="button"
                onClick={() => openResumePoint(point)}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  gap: 10, flex: 1, minWidth: 0, textAlign: 'left', cursor: 'pointer',
                  background: 'transparent', border: 'none', padding: '6px 0',
                }}
              >
                <span className="wrap-anywhere" style={{
                  color: colors.text.primary, fontSize: 13.5, fontWeight: 600, minWidth: 0,
                }}>
                  {point.label}
                </span>
                <span style={{
                  fontFamily: fonts.mono, fontSize: 11, color: colors.text.tertiary, flexShrink: 0,
                }}>
                  {point.index}/{point.total}
                </span>
              </button>
              <button
                type="button"
                onClick={() => dismissResumePoint(point)}
                aria-label={t('resume.dismiss')}
                title={t('resume.dismiss')}
                style={{
                  flexShrink: 0, cursor: 'pointer', borderRadius: 8, padding: 6,
                  background: 'transparent', border: 'none', color: colors.text.tertiary,
                  display: 'flex',
                }}
              >
                <X size={13} />
              </button>
            </div>
          ))}
        </motion.section>
      )}

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: `linear-gradient(145deg, ${colors.surface.s2} 0%, ${colors.surface.s1} 100%)`,
          border: `1px solid ${colors.line.default}`,
          borderRadius: radius.sheet,
          padding: '20px',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Ambient coral glow */}
        <div style={{
          position: 'absolute', right: -24, top: -24,
          width: 150, height: 150, borderRadius: '50%',
          background: colors.brand.coralGlow,
          filter: 'blur(52px)',
          pointerEvents: 'none',
        }} />

        {/* Top row: wordmark + level badge */}
        <div style={{ ...row, justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ ...row, gap: 7 }}>
            <img
              src={logo} alt=""
              style={{ width: 18, height: 18, opacity: 0.55, filter: 'invert(1)' }}
            />
            <span style={{
              fontFamily: fonts.body, fontSize: 9, fontWeight: 700,
              letterSpacing: '0.22em', textTransform: 'uppercase',
              color: colors.text.tertiary,
            }}>
              Sprako AI
            </span>
          </div>
          <CEFRBadge level={profile.level} />
        </div>

        {/* Greeting — Fraunces display */}
        <h1 style={{
          fontFamily: fonts.display,
          fontSize: 26, fontWeight: 600,
          color: colors.text.primary,
          lineHeight: 1.25,
          marginBottom: 14,
          position: 'relative',
        }}>
          {t('dashboard.greeting', { name: firstName })} 👋
        </h1>

        {/* Stats row: streak pill · XP · due-cards link */}
        <div style={{ ...row, gap: 10, flexWrap: 'wrap', marginBottom: 16, position: 'relative' }}>
          <button
            type="button"
            onClick={() => setStreakCalendarOpen(true)}
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' }}
          >
            <StreakPill count={profile.streak ?? 0} />
          </button>

          <span style={{ color: colors.text.quaternary }}>·</span>

          <span style={{
            fontFamily: fonts.body, fontSize: 13, fontWeight: 600,
            color: colors.text.mid, ...row, gap: 4,
          }}>
            🏆 {(profile.xp ?? 0).toLocaleString()} XP
          </span>

          {dueCount > 0 && (
            <>
              <span style={{ color: colors.text.quaternary }}>·</span>
              <button
                type="button"
                onClick={() => setView('srs')}
                style={{
                  background: 'none', border: 'none', padding: 0, cursor: 'pointer',
                  fontFamily: fonts.body, fontSize: 13, fontWeight: 600,
                  color: colors.semantic.error, ...row, gap: 4,
                  textDecoration: 'underline', textUnderlineOffset: 2,
                }}
              >
                <Brain size={12} />
                {t('dashboard.dueNow', { count: dueCount })}
              </button>
            </>
          )}
        </div>

        {/* Daily goal progress bar */}
        <div style={{ position: 'relative' }}>
          <div style={{ ...row, justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontFamily: fonts.body, fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: colors.text.tertiary }}>
              {t('dashboard.todayGoal')}
            </span>
            <span style={{ fontFamily: fonts.mono, fontSize: 10, color: colors.text.tertiary }}>
              {progress.estimatedMinutesToday}/{dailyPlan.goalMinutes}m · {goalProgress}%
            </span>
          </div>
          <div style={{ height: 4, borderRadius: radius.full, background: colors.surface.s4, overflow: 'hidden' }}>
            <div style={{
              width: `${goalProgress}%`, height: '100%',
              borderRadius: radius.full,
              background: colors.brand.coral,
              transition: 'width 700ms cubic-bezier(0.16,1,0.3,1)',
            }} />
          </div>
        </div>
      </motion.section>

      {/* ── Primary CTA — due-cards / all-clear ──────────────────────── */}
      <motion.button
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        onClick={() => setView('srs')}
        style={{
          width: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14,
          background: dueCount > 0
            ? `linear-gradient(135deg, ${colors.surface.s2} 0%, ${colors.surface.s1} 100%)`
            : colors.surface.s1,
          border: `1px solid ${dueCount > 0 ? `${colors.semantic.error}50` : colors.line.soft}`,
          borderRadius: radius.sheet,
          padding: '16px 20px',
          textAlign: 'left',
          cursor: 'pointer',
        }}
      >
        <div style={{ ...row, gap: 14 }}>
          <div style={{
            width: 48, height: 48, borderRadius: radius.lg, flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: dueCount > 0 ? ic.brainDue.bg : ic.brain.bg,
            color: dueCount > 0 ? ic.brainDue.fg : ic.brain.fg,
          }}>
            <Brain size={20} />
          </div>
          <div>
            <p style={eyebrow}>
              {dueCount > 0 ? t('dashboard.continueStudying') : t('dashboard.flashcards')}
            </p>
            <p style={bodyLg}>
              {dueCount > 0 ? t('dashboard.cardsDue', { count: dueCount }) : t('dashboard.queueClear')}
            </p>
          </div>
        </div>
        <ArrowRight size={18} style={{ color: colors.text.tertiary, flexShrink: 0 }} />
      </motion.button>

      {/* ── Feature Grid — 3×2 ───────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <p style={{
          fontFamily: fonts.body, fontSize: 10, fontWeight: 700,
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: colors.text.tertiary, paddingLeft: 4, marginBottom: 10,
        }}>
          {t('dashboard.allFeatures')}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {featureGrid.map(({ label, sub, Icon, palette, view, badge }) => (
            <button
              key={label}
              onClick={() => setView(view)}
              style={{
                background: colors.surface.s1,
                border: `1px solid ${colors.line.soft}`,
                borderRadius: radius.xl,
                padding: '14px 8px',
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                gap: 8, textAlign: 'center', cursor: 'pointer',
                width: '100%', position: 'relative',
              }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: radius.lg, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: palette.bg, color: palette.fg,
              }}>
                <Icon size={18} />
              </div>
              <div>
                <p style={{ fontFamily: fonts.body, fontSize: 12, fontWeight: 700, color: colors.text.primary, lineHeight: 1.3 }}>
                  {label}
                </p>
                <p style={{ fontFamily: fonts.body, fontSize: 10, fontWeight: 500, color: colors.text.tertiary, marginTop: 2, lineHeight: 1.3 }}>
                  {sub}
                </p>
              </div>
              {badge && (
                <span style={{
                  position: 'absolute', right: 7, top: 7,
                  background: colors.brand.coral, color: 'white',
                  borderRadius: radius.full, padding: '2px 7px',
                  fontFamily: fonts.body, fontSize: 8, fontWeight: 700,
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                }}>
                  {badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </motion.section>

      {/* ── Today Snapshot ───────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
      >
        <p style={{
          fontFamily: fonts.body, fontSize: 10, fontWeight: 700,
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: colors.text.tertiary, paddingLeft: 4,
        }}>
          {t('dashboard.today')}
        </p>

        {/* Word of the day → dictionary */}
        <button onClick={() => setView('dictionary')} style={cardBase}>
          <div style={{ ...row, gap: 12, minWidth: 0 }}>
            <div style={{ width: 40, height: 40, borderRadius: radius.lg, background: ic.dictionary.bg, color: ic.dictionary.fg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <BookOpen size={16} />
            </div>
            <div style={{ minWidth: 0 }}>
              <p style={eyebrow}>{t('dashboard.wordOfDay')}</p>
              {dailyWord ? (
                <>
                  <p style={{ ...bodyLg, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{dailyWord.word}</p>
                  <p style={{ fontFamily: fonts.body, fontSize: 12, color: colors.text.secondary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{dailyWord.translation}</p>
                </>
              ) : (
                <p style={{ ...bodyLg, color: colors.text.tertiary }}>{t('dashboard.openDictionary')}</p>
              )}
            </div>
          </div>
          <div style={{ ...row, gap: 8, flexShrink: 0 }}>
            {dailyWords.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setDailyWordIndex((i) => (i + 1) % dailyWords.length);
                  setVocabBrowseCount((c) => c + 1);
                }}
                style={{
                  background: colors.surface.s3, border: `1px solid ${colors.line.soft}`,
                  borderRadius: radius.sm, padding: '4px 10px',
                  fontFamily: fonts.body, fontSize: 10, fontWeight: 700,
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  color: colors.text.secondary, cursor: 'pointer',
                }}
              >
                {t('common.next')}
              </button>
            )}
            <ChevronRight size={16} style={{ color: colors.text.tertiary }} />
          </div>
        </button>

        {/* Grammar bite → learn */}
        <button onClick={() => setView('learn')} style={cardBase}>
          <div style={{ ...row, gap: 12, minWidth: 0 }}>
            <div style={{ width: 40, height: 40, borderRadius: radius.lg, background: ic.learn.bg, color: ic.learn.fg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <GraduationCap size={16} />
            </div>
            <div style={{ minWidth: 0 }}>
              <p style={eyebrow}>{t('dashboard.grammarBite')}</p>
              <p style={{ ...bodyLg, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {grammarBite?.title ?? t('dashboard.openLearningPath')}
              </p>
              {grammarBite?.summary && (
                <p style={{ fontFamily: fonts.body, fontSize: 12, color: colors.text.secondary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {grammarBite.summary}
                </p>
              )}
            </div>
          </div>
          <ChevronRight size={16} style={{ color: colors.text.tertiary, flexShrink: 0 }} />
        </button>

        {/* Create flashcard quick action → srs */}
        <button onClick={() => { queueCreateFlashcardIntent(); setView('srs'); }} style={cardBase}>
          <div style={{ ...row, gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: radius.lg, background: ic.brain.bg, color: ic.brain.fg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Brain size={16} />
            </div>
            <div>
              <p style={eyebrow}>{t('dashboard.quickAdd')}</p>
              <p style={bodyLg}>{t('dashboard.createFlashcard')}</p>
            </div>
          </div>
          <ChevronRight size={16} style={{ color: colors.text.tertiary, flexShrink: 0 }} />
        </button>
      </motion.section>

      {/* ── Games Banner ─────────────────────────────────────────────── */}
      <motion.button
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}
        onClick={() => setView('games')}
        style={{
          width: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14,
          background: `linear-gradient(135deg, ${colors.brand.coral} 0%, ${colors.brand.coralDim} 100%)`,
          borderRadius: radius.sheet, padding: '16px 20px',
          border: 'none', cursor: 'pointer', textAlign: 'left',
          boxShadow: `0 8px 32px ${colors.brand.coralGlow}`,
        }}
      >
        <div style={{ ...row, gap: 14 }}>
          <div style={{ width: 48, height: 48, borderRadius: radius.lg, background: 'rgba(255,255,255,0.2)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Gamepad2 size={22} />
          </div>
          <div>
            <p style={{ fontFamily: fonts.body, fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: 2 }}>
              {t('games.playNow')}
            </p>
            <p style={{ fontFamily: fonts.body, fontSize: 15, fontWeight: 700, color: 'white' }}>
              {t('games.title')}
            </p>
            <p style={{ fontFamily: fonts.body, fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>
              {t('games.dashboardDesc')}
            </p>
          </div>
        </div>
        <div style={{ ...row, gap: 6, flexShrink: 0 }}>
          <span style={{
            background: 'rgba(255,255,255,0.25)', borderRadius: radius.full, padding: '3px 10px',
            fontFamily: fonts.body, fontSize: 9, fontWeight: 700,
            letterSpacing: '0.12em', textTransform: 'uppercase', color: 'white',
          }}>
            {t('games.new')}
          </span>
          <ArrowRight size={18} style={{ color: 'rgba(255,255,255,0.75)' }} />
        </div>
      </motion.button>

      {/* ── Zertifikatstraining ──────────────────────────────────────────
          Deliberately quieter than the Games banner above: outlined rather than
          filled, so the two do not compete for the same attention. It is here
          at all because the feature was otherwise reachable only by scrolling
          inside Lernen, which is a lot of exam practice to hide behind a tab. */}
      <motion.button
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.19 }}
        onClick={() => setView('training')}
        style={{
          width: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14,
          background: colors.surface.s1,
          borderRadius: radius.sheet, padding: '16px 20px',
          border: `1px solid ${colors.semantic.ai}44`,
          cursor: 'pointer', textAlign: 'left',
        }}
      >
        <div style={{ ...row, gap: 14 }}>
          <div style={{
            width: 48, height: 48, borderRadius: radius.lg, flexShrink: 0,
            background: `${colors.semantic.ai}1A`, color: colors.semantic.ai,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <GraduationCap size={22} />
          </div>
          <div>
            <p style={{ fontFamily: fonts.body, fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: colors.semantic.ai, marginBottom: 2 }}>
              {t('training.dashboardEyebrow')}
            </p>
            <p style={{ fontFamily: fonts.body, fontSize: 15, fontWeight: 700, color: colors.text.primary }}>
              Zertifikatstraining
            </p>
            <p style={{ fontFamily: fonts.body, fontSize: 12, color: colors.text.tertiary, marginTop: 2 }}>
              {t('training.dashboardDesc')}
            </p>
          </div>
        </div>
        <ArrowRight size={18} style={{ color: colors.text.tertiary, flexShrink: 0 }} />
      </motion.button>

      {/* ── Weekly Activity ──────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <WeeklyLearningChart studySessions={progress.studySessions} />
      </motion.div>

      {/* ── Weak Areas ──────────────────────────────────────────────── */}
      {(progress.weakWords.length > 0 || progress.weakGrammar.length > 0) && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <WeakAreasCard weakWords={progress.weakWords} weakGrammar={progress.weakGrammar} />
        </motion.div>
      )}

      <StreakCalendarModal
        open={streakCalendarOpen}
        onClose={() => setStreakCalendarOpen(false)}
        streak={profile.streak ?? 0}
        studySessions={progress.studySessions}
      />
    </div>
  );
}
