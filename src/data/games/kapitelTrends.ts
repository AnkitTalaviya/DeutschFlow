/**
 * A chart line, and the German that describes it — Kapitel 3, Kommunikation in
 * Alltag und Beruf.
 *
 * That whole section is Grafikbeschreibung, and it is the piece of the chapter
 * a learner meets again in the exam. Reading the Redemittel off a list is not
 * the same skill as producing one while looking at a curve, which is the only
 * form the exam ever asks for.
 *
 * The wrong answers are written per item rather than borrowed from the other
 * items. "ist stark angestiegen" and "ist leicht angestiegen" both describe a
 * rising line, and only whoever chose the numbers knows whether this particular
 * curve rises steeply enough to rule one of them out. A generated distractor
 * would eventually be defensible, and a defensible wrong answer is worse than
 * an easy question.
 */
export interface TrendItem {
  /** Points to plot, oldest first. Read only relative to each other. */
  series: number[];
  answer: string;
  /** Exactly three, each clearly wrong for this series. */
  wrong: [string, string, string];
}

export const TREND_ITEMS: TrendItem[] = [
  { series: [20, 24, 31, 42, 58], answer: 'ist stark angestiegen',
    wrong: ['ist leicht zurückgegangen', 'ist gleich geblieben', 'hat sich halbiert'] },
  { series: [50, 51, 53, 54, 56], answer: 'ist leicht angestiegen',
    wrong: ['hat sich verdoppelt', 'ist stark zurückgegangen', 'ist kontinuierlich gefallen'] },
  { series: [60, 52, 41, 30, 18], answer: 'ist stark zurückgegangen',
    wrong: ['ist leicht angestiegen', 'ist gleich geblieben', 'hat sich verdoppelt'] },
  { series: [44, 43, 42, 41, 40], answer: 'ist leicht zurückgegangen',
    wrong: ['ist stark angestiegen', 'hat sich halbiert', 'ist sprunghaft gestiegen'] },
  { series: [35, 35, 35, 35, 35], answer: 'ist gleich geblieben',
    wrong: ['ist deutlich gestiegen', 'ist deutlich gefallen', 'schwankt sehr stark'] },
  { series: [25, 31, 38, 44, 50], answer: 'hat sich verdoppelt',
    wrong: ['ist gleich geblieben', 'hat sich halbiert', 'ist leicht zurückgegangen'] },
  { series: [60, 52, 44, 37, 30], answer: 'hat sich halbiert',
    wrong: ['hat sich verdoppelt', 'ist gleich geblieben', 'ist leicht angestiegen'] },
  { series: [30, 55, 32, 58, 34], answer: 'ist abwechselnd mal höher, mal niedriger',
    wrong: ['ist kontinuierlich gestiegen', 'ist gleich geblieben', 'ist stetig gefallen'] },
  { series: [22, 28, 34, 40, 46], answer: 'ist kontinuierlich gestiegen',
    wrong: ['ist abwechselnd mal höher, mal niedriger', 'ist stark zurückgegangen', 'ist gleich geblieben'] },
  { series: [55, 48, 41, 34, 27], answer: 'ist kontinuierlich gefallen',
    wrong: ['ist kontinuierlich gestiegen', 'schwankt sehr stark', 'ist gleich geblieben'] },
  { series: [30, 31, 30, 32, 58], answer: 'ist am Ende sprunghaft gestiegen',
    wrong: ['ist von Anfang an gestiegen', 'ist gleich geblieben', 'ist am Ende eingebrochen'] },
  { series: [55, 54, 56, 55, 24], answer: 'ist am Ende eingebrochen',
    wrong: ['ist am Ende sprunghaft gestiegen', 'ist gleich geblieben', 'ist kontinuierlich gestiegen'] },
  { series: [20, 45, 46, 45, 47], answer: 'ist zuerst gestiegen und dann gleich geblieben',
    wrong: ['ist zuerst gefallen und dann wieder gestiegen', 'ist durchgehend gefallen', 'schwankt sehr stark'] },
  { series: [50, 26, 28, 44, 52], answer: 'ist zuerst gefallen und dann wieder gestiegen',
    wrong: ['ist zuerst gestiegen und dann gefallen', 'ist gleich geblieben', 'ist kontinuierlich gefallen'] },
  { series: [26, 48, 52, 30, 24], answer: 'ist zuerst gestiegen und dann gefallen',
    wrong: ['ist zuerst gefallen und dann wieder gestiegen', 'ist kontinuierlich gestiegen', 'ist gleich geblieben'] },
  { series: [18, 22, 27, 33, 40], answer: 'verzeichnet einen Anstieg',
    wrong: ['verzeichnet einen Rückgang', 'bleibt unverändert', 'halbiert sich'] },
  { series: [46, 38, 31, 25, 20], answer: 'verzeichnet einen Rückgang',
    wrong: ['verzeichnet einen Anstieg', 'bleibt unverändert', 'verdoppelt sich'] },
  { series: [40, 36, 33, 31, 30], answer: 'zeigt eine abnehmende Tendenz',
    wrong: ['zeigt eine steigende Tendenz', 'bleibt völlig konstant', 'schwankt sehr stark'] },
  { series: [30, 32, 35, 37, 41], answer: 'zeigt eine steigende Tendenz',
    wrong: ['zeigt eine abnehmende Tendenz', 'bleibt völlig konstant', 'bricht am Ende ein'] },
  { series: [24, 52, 26, 50, 28], answer: 'schwankt sehr stark',
    wrong: ['bleibt völlig konstant', 'steigt gleichmäßig an', 'fällt gleichmäßig ab'] },
];
