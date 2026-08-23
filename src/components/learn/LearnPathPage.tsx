import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lock,
  Loader2,
  Play,
  Trophy,
} from 'lucide-react';

import { CEFR_LEVEL_DETAILS } from '../../data/cefrLevels';
import type { LearningChapter } from '../../data/learn';
import { useAuth } from '../../hooks/useAuth';
import { useLearningPath } from '../../hooks/useLearningPath';
import { learningPathRepository } from '../../lib/content/learningPathRepository';
import { LEARN_RETURN_CHAPTER_KEY } from '../../lib/learn/activityIntents';
import { modalRegistry } from '../../lib/navigation/modalRegistry';
import { GRAMMAR_TOPIC_ID_KEY } from '../grammar/GrammarTopicPage';
import { colors, fonts, radius } from '../../lib/theme/tokens';
import type { AppView } from '../../types';
import { ProgressBar } from '../ui/ProgressBar';
import { StreakPill } from '../ui/Badge';
import { ChapterDetailPage } from './ChapterDetailPage';
import { LevelSelector } from './LevelSelector';

interface LearnPathPageProps {
  setView: (view: AppView) => void;
  onShowGrammarBrowser: () => void;
}

const row: CSSProperties = { display: 'flex', alignItems: 'center' };

export function LearnPathPage({ setView, onShowGrammarBrowser }: LearnPathPageProps) {
  const { t } = useTranslation();
  const { profile } = useAuth();
  const {
    selectedLevel,
    setSelectedLevel,
    chaptersForLevel,
    progressMap,
    levelSummary,
    recommendedChapter,
    weakTopics,
    loading,
    completeActivity,
    touchChapter,
  } = useLearningPath();
  const [selectedChapter, setSelectedChapter] = useState<LearningChapter | null>(null);
  const selectedProgress = selectedChapter ? progressMap.get(selectedChapter.id) : null;

  useEffect(() => {
    if (!selectedChapter) return;
    return modalRegistry.push(() => {
      setSelectedChapter(null);
      return true;
    });
  }, [selectedChapter]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const chapterId = window.sessionStorage.getItem(LEARN_RETURN_CHAPTER_KEY);
    if (!chapterId) return;
    window.sessionStorage.removeItem(LEARN_RETURN_CHAPTER_KEY);
    void learningPathRepository.getChapterById(chapterId).then((chapter) => {
      if (chapter) setSelectedChapter(chapter);
    });
  }, []);

  const openChapter = (chapter: LearningChapter) => {
    void learningPathRepository
      .getChapterById(chapter.id)
      .then((detail) => setSelectedChapter(detail ?? chapter));
  };

  if (selectedChapter && loading) {
    return (
      <div style={{ display: 'flex', minHeight: '50dvh', alignItems: 'center', justifyContent: 'center', paddingBottom: 32 }}>
        <div style={{
          ...row, gap: 12,
          borderRadius: radius.xl,
          border: `1px solid ${colors.line.soft}`,
          background: colors.surface.s1,
          padding: '14px 20px',
          fontFamily: fonts.body, fontSize: 13, fontWeight: 700,
          color: colors.text.secondary,
        }}>
          <Loader2 size={18} className="animate-spin" />
          {t('learnPath.loadingProgress')}
        </div>
      </div>
    );
  }

  if (selectedChapter && selectedProgress) {
    return (
      <ChapterDetailPage
        chapter={selectedChapter}
        progress={selectedProgress}
        setView={setView}
        onBack={() => setSelectedChapter(null)}
        onCompleteActivity={completeActivity}
        onTouchChapter={touchChapter}
      />
    );
  }

  const name = profile?.username ?? profile?.displayName;
  const streak = profile?.streak ?? 0;
  const recommendedProgress = recommendedChapter ? progressMap.get(recommendedChapter.id) : null;
  const continuePct = recommendedProgress?.completionPercent ?? 0;

  return (
    <div
      className="mx-auto max-w-3xl pb-8"
      style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
    >

      {/* ── Greeting header ── */}
      <header style={{ ...row, justifyContent: 'space-between', gap: 12, paddingTop: 8 }}>
        <div>
          <p style={{ fontFamily: fonts.body, fontSize: 13, fontWeight: 500, color: colors.text.tertiary }}>
            {name ? t('learnPath.greetingName', { name }) : t('learnPath.greeting')}
          </p>
          <h1 style={{ fontFamily: fonts.display, fontSize: 22, fontWeight: 600, color: colors.text.primary, marginTop: 2 }}>
            {t('learnPath.pickUpWhereLeft')}
          </h1>
        </div>
        <div style={{ ...row, gap: 8, flexShrink: 0 }}>
          {streak > 0 && <StreakPill count={streak} />}
          <button
            type="button"
            onClick={onShowGrammarBrowser}
            style={{
              ...row, gap: 6,
              borderRadius: radius.xl, border: `1px solid ${colors.line.soft}`,
              background: colors.surface.s1, padding: '7px 12px',
              fontFamily: fonts.body, fontSize: 10, fontWeight: 700,
              letterSpacing: '0.16em', textTransform: 'uppercase',
              color: colors.text.secondary, cursor: 'pointer',
            }}
          >
            <BookOpen size={13} />
            {t('learnPath.library')}
          </button>
        </div>
      </header>

      {/* ── Hero continue / level-complete card ── */}
      {recommendedChapter ? (
        <section style={{
          background: `linear-gradient(145deg, ${colors.surface.s2} 0%, ${colors.surface.s1} 100%)`,
          border: `1px solid ${colors.brand.coral}38`,
          borderRadius: radius.sheet,
          padding: 24, overflow: 'hidden', position: 'relative',
        }}>
          {/* Ambient coral glow */}
          <div style={{ position: 'absolute', right: -24, top: -24, width: 140, height: 140, borderRadius: '50%', background: colors.brand.coralGlow, filter: 'blur(52px)', pointerEvents: 'none' }} />

          {/* Chapter label + time */}
          <div style={{ ...row, justifyContent: 'space-between', marginBottom: 14, position: 'relative' }}>
            <span style={{
              background: `${colors.brand.coral}22`, borderRadius: radius.lg,
              padding: '4px 12px',
              fontFamily: fonts.body, fontSize: 10, fontWeight: 700,
              letterSpacing: '0.18em', textTransform: 'uppercase',
              color: colors.brand.coral,
            }}>
              {continuePct > 0
                ? t('learnPath.continueChapter', { n: recommendedChapter.order })
                : t('learnPath.startChapter', { n: recommendedChapter.order })}
            </span>
            <span style={{ fontFamily: fonts.body, fontSize: 11, color: colors.text.tertiary, flexShrink: 0 }}>
              ~{recommendedChapter.estimatedMinutes} min
            </span>
          </div>

          {/* Title + subtitle */}
          <h2 style={{ fontFamily: fonts.display, fontSize: 22, fontWeight: 600, color: colors.text.primary, lineHeight: 1.3, position: 'relative' }}>
            {recommendedChapter.title}
          </h2>
          {recommendedChapter.subtitle && (
            <p style={{ fontFamily: fonts.body, fontSize: 13, fontWeight: 500, color: colors.text.secondary, marginTop: 4, position: 'relative' }}>
              {recommendedChapter.subtitle}
            </p>
          )}

          {/* Goal — 2-line clamp */}
          <p
            className="line-clamp-2"
            style={{ fontFamily: fonts.body, fontSize: 13, color: colors.text.tertiary, marginTop: 10, lineHeight: 1.55, position: 'relative' }}
          >
            {recommendedChapter.realLifeGoal}
          </p>

          {/* Progress */}
          {continuePct > 0 && (
            <div style={{ ...row, gap: 12, marginTop: 18, position: 'relative' }}>
              <div style={{ flex: 1 }}>
                <ProgressBar
                  value={continuePct / 100}
                  color={colors.brand.coral}
                  trackColor={`${colors.brand.coral}22`}
                  size="sm"
                />
              </div>
              <span style={{ fontFamily: fonts.body, fontSize: 12, fontWeight: 700, color: colors.brand.coral, flexShrink: 0 }}>
                {continuePct}%
              </span>
            </div>
          )}

          {/* CTA */}
          <button
            type="button"
            onClick={() => openChapter(recommendedChapter)}
            style={{
              marginTop: 20, width: '100%', position: 'relative',
              ...row, justifyContent: 'center', gap: 8,
              background: colors.brand.coral, borderRadius: radius.lg,
              padding: '13px 0', border: 'none', cursor: 'pointer',
              fontFamily: fonts.body, fontSize: 14, fontWeight: 700, color: 'white',
              boxShadow: `0 4px 20px ${colors.brand.coralGlow}`,
            }}
          >
            <Play size={14} fill="currentColor" />
            {continuePct > 0 ? t('learnPath.continueLearning') : t('learnPath.startLearning')}
          </button>
        </section>
      ) : (
        /* Level-complete card — mint/success */
        <section style={{
          background: `linear-gradient(145deg, ${colors.surface.s2} 0%, ${colors.surface.s1} 100%)`,
          border: `1px solid ${colors.semantic.success}35`,
          borderRadius: radius.sheet,
          padding: 24, overflow: 'hidden', position: 'relative',
        }}>
          <div style={{ position: 'absolute', right: -20, top: -20, width: 130, height: 130, borderRadius: '50%', background: `${colors.semantic.success}15`, filter: 'blur(44px)', pointerEvents: 'none' }} />
          <div style={{ position: 'relative' }}>
            <span style={{ ...row, gap: 6, display: 'inline-flex', background: `${colors.semantic.success}20`, borderRadius: radius.lg, padding: '4px 12px', fontFamily: fonts.body, fontSize: 10, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: colors.semantic.success }}>
              <Trophy size={11} />
              {t('learnPath.levelComplete')}
            </span>
            <h2 style={{ fontFamily: fonts.display, fontSize: 22, fontWeight: 600, color: colors.text.primary, marginTop: 10 }}>
              {CEFR_LEVEL_DETAILS[selectedLevel]?.label}
            </h2>
            <p style={{ fontFamily: fonts.body, fontSize: 13, color: colors.text.secondary, marginTop: 6 }}>
              {t('learnPath.levelClear')}
            </p>
            <div style={{ ...row, gap: 8, marginTop: 12, color: colors.semantic.success }}>
              <CheckCircle2 size={15} />
              <span style={{ fontFamily: fonts.body, fontSize: 13, fontWeight: 700, color: colors.semantic.success }}>
                {levelSummary.completed} {t('learnPath.chaptersCompleted')}
              </span>
            </div>
          </div>
        </section>
      )}

      {/* ── Level selector + progress strip ── */}
      <section style={{ background: colors.surface.s1, border: `1px solid ${colors.line.soft}`, borderRadius: radius.sheet, overflow: 'hidden' }}>
        <div style={{ padding: '16px 16px 12px' }}>
          <p style={{ fontFamily: fonts.body, fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: colors.text.tertiary, marginBottom: 12 }}>
            {t('learnPath.yourLevel')}
          </p>
          <LevelSelector selectedLevel={selectedLevel} onSelect={setSelectedLevel} />
        </div>

        {/* Level progress strip */}
        <div style={{ ...row, gap: 16, borderTop: `1px solid ${colors.line.soft}`, padding: '14px 20px' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: fonts.mono, fontSize: 20, fontWeight: 600, color: colors.text.primary }}>{levelSummary.pct}%</p>
            <p style={{ fontFamily: fonts.body, fontSize: 9, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: colors.text.tertiary }}>
              {t('learnPath.done')}
            </p>
          </div>
          <div style={{ flex: 1 }}>
            <ProgressBar value={levelSummary.pct / 100} color={colors.semantic.ai} size="sm" />
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: fonts.mono, fontSize: 20, fontWeight: 600, color: colors.text.primary }}>{levelSummary.completed}</p>
            <p style={{ fontFamily: fonts.body, fontSize: 9, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: colors.text.tertiary }}>
              {t('learnPath.ofChapters', { total: levelSummary.total })}
            </p>
          </div>
        </div>
      </section>

      {/* ── Chapter list ── */}
      <div>
        <p style={{ fontFamily: fonts.body, fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: colors.text.tertiary, paddingLeft: 4, marginBottom: 10 }}>
          {t('learnPath.allChapters', { level: selectedLevel })}
        </p>

        {loading ? (
          <div style={{ ...row, justifyContent: 'center', background: colors.surface.s1, border: `1px solid ${colors.line.soft}`, borderRadius: radius.sheet, padding: '48px 0', color: colors.text.tertiary }}>
            <Loader2 size={22} className="animate-spin" />
          </div>
        ) : chaptersForLevel.length === 0 ? (
          <div style={{ background: colors.surface.s1, border: `1px dashed ${colors.line.default}`, borderRadius: radius.sheet, padding: 24, textAlign: 'center' }}>
            <p style={{ fontFamily: fonts.body, fontSize: 13, fontWeight: 600, color: colors.text.tertiary }}>
              {t('learnPath.noChaptersYet')}
            </p>
          </div>
        ) : (
          <div style={{ background: colors.surface.s1, border: `1px solid ${colors.line.soft}`, borderRadius: radius.sheet, overflow: 'hidden' }}>
            {chaptersForLevel.map((chapter, i) => {
              const progress = progressMap.get(chapter.id);
              if (!progress) return null;
              const isLocked = progress.status === 'locked';
              const isDone = progress.status === 'completed';
              const isActive = progress.status === 'in_progress';
              const isRecommended = recommendedChapter?.id === chapter.id;

              // Status circle colors
              const circleStyle: CSSProperties = isDone
                ? { background: colors.semantic.success, color: 'white' }
                : isActive
                ? { background: colors.brand.coral, color: 'white' }
                : isLocked
                ? { background: colors.surface.s3, border: `1px solid ${colors.line.default}`, color: colors.text.quaternary }
                : { background: colors.surface.s1, border: `1px solid ${colors.line.default}`, color: colors.text.secondary };

              // Row background tint
              const rowBg = isDone
                ? `${colors.semantic.success}08`
                : isActive
                ? `${colors.brand.coral}08`
                : 'transparent';

              return (
                <button
                  key={chapter.id}
                  type="button"
                  disabled={isLocked}
                  onClick={() => openChapter(chapter)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    width: '100%', padding: '14px 16px', textAlign: 'left',
                    background: rowBg,
                    borderTop: i > 0 ? `1px solid ${colors.line.soft}` : 'none',
                    border: 'none',
                    cursor: isLocked ? 'not-allowed' : 'pointer',
                    opacity: isLocked ? 0.45 : 1,
                  }}
                >
                  {/* Status circle */}
                  <span style={{
                    ...row, justifyContent: 'center',
                    width: 32, height: 32, flexShrink: 0,
                    borderRadius: '50%',
                    fontFamily: fonts.mono, fontSize: 11, fontWeight: 700,
                    ...circleStyle,
                  }}>
                    {isDone ? (
                      <CheckCircle2 size={14} strokeWidth={2.5} />
                    ) : isLocked ? (
                      <Lock size={11} />
                    ) : (
                      chapter.order
                    )}
                  </span>

                  {/* Title + goal */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ ...row, gap: 8 }}>
                      <p style={{
                        fontFamily: fonts.body, fontSize: 14, fontWeight: 700,
                        color: isLocked ? colors.text.quaternary : isDone ? colors.text.secondary : colors.text.primary,
                        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                      }}>
                        {chapter.title}
                      </p>
                      {isRecommended && !isLocked && (
                        <span style={{
                          flexShrink: 0, borderRadius: radius.full, padding: '2px 8px',
                          background: `${colors.brand.coral}22`,
                          fontFamily: fonts.body, fontSize: 9, fontWeight: 700,
                          letterSpacing: '0.1em', textTransform: 'uppercase',
                          color: colors.brand.coral,
                        }}>
                          {t('learnPath.next')}
                        </span>
                      )}
                    </div>
                    <p style={{
                      fontFamily: fonts.body, fontSize: 11, color: colors.text.tertiary, marginTop: 2,
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}>
                      {chapter.realLifeGoal}
                    </p>
                    {isActive && (
                      <div style={{ marginTop: 6 }}>
                        <ProgressBar
                          value={progress.completionPercent / 100}
                          color={colors.brand.coral}
                          trackColor={`${colors.brand.coral}18`}
                          size="xs"
                        />
                      </div>
                    )}
                  </div>

                  {/* Right indicator */}
                  <div style={{ ...row, gap: 8, flexShrink: 0 }}>
                    {isDone && (
                      <span style={{
                        borderRadius: radius.full, padding: '2px 8px',
                        background: `${colors.semantic.success}20`,
                        fontFamily: fonts.body, fontSize: 10, fontWeight: 700,
                        color: colors.semantic.success,
                      }}>
                        {t('chapterDetail.done')}
                      </span>
                    )}
                    {isActive && (
                      <span style={{ fontFamily: fonts.mono, fontSize: 11, fontWeight: 600, color: colors.brand.coral }}>
                        {progress.completionPercent}%
                      </span>
                    )}
                    {!isLocked && (
                      <ArrowRight size={14} style={{ color: colors.text.tertiary }} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Weak topics ── */}
      {weakTopics.length > 0 && (
        <section style={{
          background: `${colors.semantic.attention}0A`,
          border: `1px solid ${colors.semantic.attention}30`,
          borderRadius: radius.xl, padding: 16,
        }}>
          <div style={{ ...row, gap: 8, marginBottom: 12 }}>
            <AlertCircle size={15} style={{ color: colors.semantic.attention, flexShrink: 0 }} />
            <p style={{ fontFamily: fonts.body, fontSize: 10, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: colors.semantic.attention }}>
              {t('learnPath.needsReview')}
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {/* Chips, not labels: naming a weak topic without a way to open it
                leaves the learner with a verdict and no lesson. */}
            {weakTopics.map((wt) => (
              <button
                key={wt.id}
                type="button"
                onClick={() => {
                  try {
                    window.sessionStorage.setItem(GRAMMAR_TOPIC_ID_KEY, wt.id);
                  } catch { /* private mode — the browser opens unfiltered */ }
                  setView('grammar-topic');
                }}
                style={{
                  borderRadius: radius.lg, border: `1px solid ${colors.semantic.attention}30`,
                  background: colors.surface.s2, padding: '5px 12px',
                  fontFamily: fonts.body, fontSize: 12, fontWeight: 600,
                  color: colors.semantic.attention, cursor: 'pointer',
                }}
              >
                {wt.title}
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
