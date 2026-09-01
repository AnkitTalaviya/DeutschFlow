/**
 * Trendpfeil — read the line, say it in German.
 *
 * Kapitel 3's Kommunikation section is entirely Grafikbeschreibung, and it is
 * the part of the chapter that comes back in the exam: a candidate is handed a
 * chart and has to talk about it. Recognising "ist stark angestiegen" on a list
 * of Redemittel is not that skill. Producing it while looking at a curve is,
 * and that is what this asks.
 *
 * The only game here with a picture for a prompt, which is why ChoiceGame grew
 * an optional visual slot rather than this growing its own copy of the timer,
 * the opponent and the option grid.
 */
import { useMemo } from 'react';
import { buildTrendRound } from '../../lib/games/kapitelRounds';
import { ChoiceGame } from './ChoiceGame';
import type { GameDifficulty, GameMode } from '../../lib/games/gameTypes';

interface TrendpfeilProps {
  seed: number;
  questionCount: number;
  mode: GameMode;
  difficulty: GameDifficulty;
  /** Practice settings — see ChoiceGame. */
  timer?: boolean;
  endless?: boolean;
  opponentName?: string;
  opponentScore?: number;
  onComplete: (score: number, correctAnswers?: number) => void;
  onProgress?: (scoreSoFar: number) => void;
  onBack: () => void;
}

const W = 260;
const H = 96;
const PAD = 10;

/**
 * The series as a line.
 *
 * Scaled to its own minimum and maximum rather than to zero, because the shape
 * is the whole question and a flat series pinned to a zero baseline would look
 * identical to a slowly rising one. A series with no spread is drawn down the
 * middle, which is exactly what "ist gleich geblieben" should look like.
 */
function Sparkline({ series }: { series: number[] }) {
  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = max - min;
  const stepX = (W - PAD * 2) / (series.length - 1);

  const points = series.map((value, i) => {
    const x = PAD + i * stepX;
    const y = span === 0 ? H / 2 : H - PAD - ((value - min) / span) * (H - PAD * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto w-full max-w-[260px]" role="presentation">
      <line x1={PAD} y1={H - PAD} x2={W - PAD} y2={H - PAD} stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      <polyline
        points={points.join(' ')}
        fill="none"
        stroke="#FF6B47"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map((p) => {
        const [cx, cy] = p.split(',');
        return <circle key={p} cx={cx} cy={cy} r="3.5" fill="#FF6B47" />;
      })}
    </svg>
  );
}

export function Trendpfeil({
  seed,
  questionCount,
  mode,
  difficulty,
  timer,
  endless,
  opponentName,
  opponentScore,
  onComplete,
  onProgress,
  onBack,
}: TrendpfeilProps) {
  const questions = useMemo(
    () =>
      buildTrendRound(questionCount, seed).map((q) => ({
        // What a screen reader is given, since the line itself says nothing to
        // anyone who cannot see it. Deliberately describes the numbers, not the
        // shape — naming the shape would be reading out the answer.
        prompt: `Werte: ${q.series.join(', ')}`,
        promptVisual: <Sparkline series={q.series} />,
        options: q.options,
        answer: q.answer,
      })),
    [questionCount, seed],
  );

  return (
    <ChoiceGame
      questions={questions}
      mode={mode}
      difficulty={difficulty}
      timer={timer}
      endless={endless}
      // Four full phrases to read against a curve; the single-word games' eight
      // seconds would make this a coin toss.
      secondsPerQuestion={16}
      opponentName={opponentName}
      opponentScore={opponentScore}
      onComplete={onComplete}
      onProgress={onProgress}
      onBack={onBack}
    />
  );
}
