import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, BookOpen, Check, Lightbulb, RotateCcw, Undo2, X } from 'lucide-react';

import type { OrderTask } from '../../types/training';
import { colors, fonts } from '../../lib/theme/tokens';
import { useTaskResume } from '../../hooks/useTaskResume';
import { ResumeBanner } from './ResumeBanner';

/**
 * Satzbau und Reihenfolge — build the order yourself.
 *
 * Tap a part to append it, tap the last placed part to take it back. Deliberately
 * not drag-and-drop: dragging on a phone competes with page scrolling, and on a
 * five-part sentence tapping is faster anyway.
 *
 * The shuffle is seeded from the task and item, so the parts sit in the same
 * place every time the screen is opened. A reshuffle on each render would move
 * the pieces under the learner's finger, and a random order that happened to be
 * the right one would hand over the answer.
 */

interface OrderTaskPageProps {
  task: OrderTask;
  onBack: () => void;
  onOpenTopic?: (topicId: string) => void;
  onComplete?: (result: { correct: number; total: number; weakPoints: string[] }) => void;
}

/** Small deterministic PRNG — same seed, same order, every session. */
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seedFrom(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Returns the indexes of `parts` in a shuffled order that is never the correct
 * one — otherwise an item would occasionally be solved before it was read.
 */
function shuffledIndexes(count: number, seed: string): number[] {
  const rand = mulberry32(seedFrom(seed));
  const order = [...Array(count).keys()];
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const alreadySolved = order.every((v, i) => v === i);
  if (alreadySolved && order.length > 1) [order[0], order[1]] = [order[1], order[0]];
  return order;
}

export function OrderTaskPage({ task, onBack, onOpenTopic, onComplete }: OrderTaskPageProps) {
  const { t } = useTranslation();
  /** item number → indexes into item.parts, in the order the learner placed them */
  const [built, setBuilt] = useState<Record<number, number[]>>({});
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [done, setDone] = useState(false);
  const [hinted, setHinted] = useState<Set<number>>(new Set());

  const stacked = task.granularity === 'text';

  const pools = useMemo(() => {
    const map = new Map<number, number[]>();
    for (const item of task.items) {
      map.set(item.number, shuffledIndexes(item.parts.length, `${task.id}:${item.number}`));
    }
    return map;
  }, [task.id, task.items]);

  const isRight = (n: number) => {
    const item = task.items.find((i) => i.number === n);
    const order = built[n] ?? [];
    return item !== undefined
      && order.length === item.parts.length
      && order.every((v, i) => v === i);
  };

  const checkedCount = Object.values(checked).filter(Boolean).length;
  const allChecked = checkedCount === task.items.length;
  const score = task.items.filter((i) => checked[i.number] && isRight(i.number)).length;

  const weakPoints = useMemo(() => {
    const seen = new Map<string, string | undefined>();
    for (const item of task.items) {
      if (!isRight(item.number) && !seen.has(item.tests)) seen.set(item.tests, item.topicId);
    }
    return [...seen.entries()].map(([tests, topicId]) => ({ tests, topicId }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [built, task.items]);

  const place = (n: number, partIndex: number) => {
    if (checked[n]) return;
    setBuilt((prev) => ({ ...prev, [n]: [...(prev[n] ?? []), partIndex] }));
  };

  const undo = (n: number) => {
    if (checked[n]) return;
    setBuilt((prev) => ({ ...prev, [n]: (prev[n] ?? []).slice(0, -1) }));
  };

  const finish = () => {
    setDone(true);
    onComplete?.({
      correct: score,
      total: task.items.length,
      weakPoints: weakPoints.map((w) => w.tests),
    });
  };

  const reset = () => { setBuilt({}); setChecked({}); setDone(false); setHinted(new Set()); };


  const resume = useTaskResume({
    taskId: task.id,
    label: task.title,
    answers: built,
    answeredCount: Object.values(built).filter((v) => v !== undefined && v !== null && (Array.isArray(v) ? v.length > 0 : String(v).length > 0)).length,
    total: task.items.length,
    finished: Object.keys(checked).length === task.items.length,
    onRestore: (saved) => setBuilt(saved),
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 32 }}>
      {/* ── Header ───────────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
        <button
          onClick={onBack}
          aria-label={t('common.back')}
          style={{
            padding: 10, borderRadius: 12, cursor: 'pointer', display: 'flex', flexShrink: 0,
            background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
            color: colors.text.secondary,
          }}
        >
          <ArrowLeft size={16} />
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <span style={{
            fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: colors.brand.coral,
            background: colors.brand.coralGlow, padding: '3px 8px', borderRadius: 6,
          }}>
            {task.level} · {t('training.formatOrder')}
          </span>
          <h1 className="wrap-anywhere" style={{
            fontFamily: fonts.display, fontSize: 21, fontWeight: 400, letterSpacing: '-0.02em',
            color: colors.text.primary, margin: '8px 0 0', lineHeight: 1.2,
          }}>
            {task.title}
          </h1>
        </div>
      </div>

      {resume.hasSaved && (
        <ResumeBanner
          count={resume.savedCount}
          total={task.items.length}
          onRestore={resume.restore}
          onDiscard={resume.discard}
        />
      )}

      {/* ── Instruction ──────────────────────────────────────────────────── */}
      <div style={{
        borderRadius: 14, padding: '12px 14px', background: colors.surface.s1,
        border: `1px solid ${colors.line.soft}`, display: 'flex', flexDirection: 'column', gap: 7,
      }}>
        <span className="wrap-anywhere" style={{ color: colors.text.mid, fontSize: 13.5, lineHeight: 1.5 }}>
          {task.instruction}
        </span>
        <span className="wrap-anywhere" style={{ color: colors.text.tertiary, fontSize: 12.5, lineHeight: 1.5 }}>
          {task.focus}
        </span>
        <span style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.text.quaternary }}>
          {checkedCount}/{task.items.length}
        </span>
      </div>

      {/* ── The items ────────────────────────────────────────────────────── */}
      {task.items.map((item) => {
        const order = built[item.number] ?? [];
        const pool = pools.get(item.number) ?? [];
        const settled = Boolean(checked[item.number]);
        const right = isRight(item.number);
        const complete = order.length === item.parts.length;
        return (
          <div key={item.number} style={{
            borderRadius: 16, padding: 14, background: colors.surface.s1,
            border: `1px solid ${settled
              ? (right ? `${colors.semantic.success}55` : `${colors.semantic.error}55`)
              : colors.line.soft}`,
            display: 'flex', flexDirection: 'column', gap: 10,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{
                fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, color: colors.text.quaternary,
              }}>
                {String(item.number).padStart(2, '0')}
              </span>
              {!settled && order.length > 0 && (
                <button
                  onClick={() => undo(item.number)}
                  aria-label={t('training.undo')}
                  style={{
                    marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 5,
                    padding: '5px 9px', borderRadius: 8, cursor: 'pointer',
                    background: 'transparent', border: `1px solid ${colors.line.soft}`,
                    color: colors.text.tertiary, fontSize: 11.5, fontWeight: 600,
                  }}
                >
                  <Undo2 size={12} />{t('training.undo')}
                </button>
              )}
            </div>

            {/* What has been built so far. */}
            <div style={{
              minHeight: stacked ? 60 : 46, borderRadius: 12, padding: 10,
              background: colors.surface.s2,
              border: `1px dashed ${order.length ? 'transparent' : colors.line.default}`,
              display: 'flex', flexDirection: stacked ? 'column' : 'row',
              flexWrap: stacked ? 'nowrap' : 'wrap',
              alignItems: stacked ? 'stretch' : 'baseline',
              gap: stacked ? 6 : 5,
            }}>
              {order.length === 0 && (
                <span style={{ color: colors.text.quaternary, fontSize: 12.5 }}>
                  {stacked ? t('training.tapLinesInOrder') : t('training.tapPartsInOrder')}
                </span>
              )}
              {order.map((partIndex, slot) => {
                const inPlace = settled && partIndex === slot;
                const misplaced = settled && partIndex !== slot;
                return (
                  <span
                    key={`${slot}-${partIndex}`}
                    className="wrap-anywhere"
                    style={{
                      display: stacked ? 'flex' : 'inline-flex', gap: 7,
                      padding: stacked ? '8px 10px' : '4px 8px', borderRadius: 8,
                      fontFamily: fonts.display, fontSize: stacked ? 13.5 : 15.5,
                      lineHeight: stacked ? 1.55 : 1.5,
                      background: inPlace ? 'rgba(107,226,181,0.13)'
                        : misplaced ? 'rgba(255,122,138,0.13)'
                        : colors.surface.s3,
                      border: `1px solid ${inPlace ? colors.semantic.success
                        : misplaced ? colors.semantic.error : 'transparent'}`,
                      color: colors.text.primary,
                    }}
                  >
                    {stacked && (
                      <span style={{
                        fontFamily: fonts.mono, fontSize: 10, flexShrink: 0,
                        color: colors.text.quaternary, marginTop: 2,
                      }}>
                        {slot + 1}
                      </span>
                    )}
                    {item.parts[partIndex]}
                  </span>
                );
              })}
            </div>

            {/* The parts still available. */}
            {!settled && (
              <div style={{
                display: 'flex', flexDirection: stacked ? 'column' : 'row',
                flexWrap: stacked ? 'nowrap' : 'wrap', gap: 6,
              }}>
                {pool.filter((p) => !order.includes(p)).map((partIndex) => (
                  <button
                    key={partIndex}
                    onClick={() => place(item.number, partIndex)}
                    className="wrap-anywhere"
                    style={{
                      textAlign: 'left', padding: stacked ? '9px 11px' : '7px 10px',
                      borderRadius: 10, cursor: 'pointer',
                      fontFamily: fonts.display, fontSize: stacked ? 13.5 : 15,
                      lineHeight: stacked ? 1.55 : 1.4,
                      background: colors.surface.s2,
                      border: `1px solid ${colors.line.default}`,
                      color: colors.text.primary,
                    }}
                  >
                    {item.parts[partIndex]}
                  </button>
                ))}
              </div>
            )}

            {/* Hint names what the item is testing, never the order. */}
            {!settled && item.hint && (
              hinted.has(item.number) ? (
                <div style={{
                  borderRadius: 11, padding: '9px 11px', background: colors.brand.coralGlow,
                  display: 'flex', alignItems: 'flex-start', gap: 8,
                }}>
                  <Lightbulb size={13} style={{ color: colors.brand.coral, flexShrink: 0, marginTop: 2 }} />
                  <span className="wrap-anywhere" style={{ color: colors.text.mid, fontSize: 13 }}>
                    {item.hint}
                  </span>
                </div>
              ) : (
                <button
                  onClick={() => setHinted((s) => new Set(s).add(item.number))}
                  style={{
                    alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 6,
                    padding: '7px 11px', borderRadius: 10, cursor: 'pointer',
                    background: 'transparent', border: `1px dashed ${colors.line.default}`,
                    color: colors.text.secondary, fontSize: 12, fontWeight: 600,
                  }}
                >
                  <Lightbulb size={12} />{t('training.hint')}
                </button>
              )
            )}

            {!settled && complete && (
              <button
                onClick={() => setChecked((c) => ({ ...c, [item.number]: true }))}
                style={{
                  padding: 11, borderRadius: 11, border: 'none', cursor: 'pointer',
                  background: colors.brand.coral, color: '#fff', fontWeight: 700, fontSize: 13.5,
                }}
              >
                {t('training.check')}
              </button>
            )}

            {settled && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                <div style={{ display: 'flex', gap: 9 }}>
                  {right
                    ? <Check size={15} style={{ color: colors.semantic.success, flexShrink: 0, marginTop: 2 }} />
                    : <X size={15} style={{ color: colors.semantic.error, flexShrink: 0, marginTop: 2 }} />}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5, minWidth: 0 }}>
                    {!right && (
                      <span className="wrap-anywhere" style={{
                        fontFamily: fonts.display, fontSize: stacked ? 13.5 : 15,
                        color: colors.semantic.success, lineHeight: 1.6,
                      }}>
                        {item.parts.join(stacked ? ' / ' : ' ')}
                      </span>
                    )}
                    <span className="wrap-anywhere" style={{
                      color: colors.text.secondary, fontSize: 13, lineHeight: 1.55,
                    }}>
                      {item.explanation}
                    </span>
                  </div>
                </div>
                {item.topicId && onOpenTopic && (
                  <button
                    onClick={() => onOpenTopic(item.topicId as string)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 7, alignSelf: 'flex-start',
                      padding: '8px 11px', borderRadius: 10, cursor: 'pointer',
                      background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
                      color: colors.text.mid, fontSize: 12.5, fontWeight: 600,
                    }}
                  >
                    <BookOpen size={13} style={{ color: colors.brand.coral }} />
                    {item.tests}
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* ── Score ────────────────────────────────────────────────────────── */}
      {done ? (
        <>
          <div style={{
            borderRadius: 16, padding: 16, background: colors.surface.s1,
            border: `1px solid ${colors.line.soft}`, display: 'flex', alignItems: 'baseline', gap: 8,
          }}>
            <span style={{
              fontFamily: fonts.display, fontSize: 34, fontWeight: 400, lineHeight: 1,
              color: score === task.items.length ? colors.semantic.success : colors.text.primary,
            }}>
              {score}
            </span>
            <span style={{ color: colors.text.tertiary, fontSize: 15 }}>/ {task.items.length}</span>
          </div>
          <button onClick={reset} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
            padding: 13, borderRadius: 14, cursor: 'pointer',
            background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
            color: colors.text.mid, fontWeight: 700, fontSize: 14,
          }}>
            <RotateCcw size={14} />{t('training.tryAgain')}
          </button>
        </>
      ) : (
        <button
          onClick={finish}
          disabled={!allChecked}
          style={{
            padding: 14, borderRadius: 14, border: 'none',
            cursor: allChecked ? 'pointer' : 'default',
            background: allChecked ? colors.brand.coral : colors.surface.s3,
            color: allChecked ? '#fff' : colors.text.quaternary,
            fontWeight: 700, fontSize: 14,
          }}
        >
          {allChecked
            ? t('training.showScore')
            : t('training.itemsLeft', { count: task.items.length - checkedCount })}
        </button>
      )}
    </div>
  );
}
