import type { Lie } from "./types";

export interface AnchorPoint {
  distance: number;
  expectedStrokes: number;
}

export interface LongGameAnchors {
  [lie: string]: AnchorPoint[];
}

export interface BaselineSource {
  id: string;
  label: string;
  description: string;
  longGame: LongGameAnchors;
  putting: AnchorPoint[];
  fringe: AnchorPoint[];
}

/**
 * PGA Tour baseline anchors from Broadie, "Every Shot Counts".
 * Labeled as approximate; swap by providing a different BaselineSource.
 */
export const PGA_TOUR_BASELINE: BaselineSource = {
  id: "pga-tour",
  label: "PGA Tour",
  description: 'Approximate PGA Tour data — Broadie, "Every Shot Counts"',
  longGame: {
    tee: [
      { distance: 100, expectedStrokes: 2.92 },
      { distance: 200, expectedStrokes: 3.12 },
      { distance: 240, expectedStrokes: 3.25 },
      { distance: 300, expectedStrokes: 3.71 },
      { distance: 400, expectedStrokes: 3.99 },
      { distance: 540, expectedStrokes: 4.65 },
    ],
    fairway: [
      { distance: 20, expectedStrokes: 2.40 },
      { distance: 100, expectedStrokes: 2.80 },
      { distance: 200, expectedStrokes: 3.19 },
      { distance: 240, expectedStrokes: 3.45 },
      { distance: 300, expectedStrokes: 3.78 },
      { distance: 400, expectedStrokes: 4.11 },
      { distance: 540, expectedStrokes: 4.78 },
    ],
    rough: [
      { distance: 5, expectedStrokes: 2.15 },
      { distance: 20, expectedStrokes: 2.59 },
      { distance: 100, expectedStrokes: 3.02 },
      { distance: 200, expectedStrokes: 3.42 },
      { distance: 240, expectedStrokes: 3.64 },
      { distance: 300, expectedStrokes: 3.90 },
      { distance: 400, expectedStrokes: 4.30 },
      { distance: 540, expectedStrokes: 4.97 },
    ],
    sand: [
      { distance: 5, expectedStrokes: 2.37 },
      { distance: 20, expectedStrokes: 2.53 },
      { distance: 100, expectedStrokes: 3.23 },
      { distance: 200, expectedStrokes: 3.55 },
      { distance: 240, expectedStrokes: 3.84 },
      { distance: 300, expectedStrokes: 4.04 },
      { distance: 400, expectedStrokes: 4.69 },
      { distance: 540, expectedStrokes: 5.36 },
    ],
    recovery: [
      { distance: 100, expectedStrokes: 3.80 },
      { distance: 200, expectedStrokes: 3.87 },
      { distance: 240, expectedStrokes: 3.97 },
      { distance: 300, expectedStrokes: 4.20 },
      { distance: 400, expectedStrokes: 4.75 },
      { distance: 540, expectedStrokes: 5.42 },
    ],
  },
  // Sorted by distance (note: original table has 33 before 30 — sort ensures monotone interpolation)
  putting: [
    { distance: 0, expectedStrokes: 0.00 },
    { distance: 3, expectedStrokes: 1.04 },
    { distance: 4, expectedStrokes: 1.13 },
    { distance: 5, expectedStrokes: 1.23 },
    { distance: 6, expectedStrokes: 1.34 },
    { distance: 7, expectedStrokes: 1.42 },
    { distance: 8, expectedStrokes: 1.50 },
    { distance: 9, expectedStrokes: 1.56 },
    { distance: 10, expectedStrokes: 1.61 },
    { distance: 30, expectedStrokes: 1.98 },
    { distance: 33, expectedStrokes: 2.00 },
    { distance: 50, expectedStrokes: 2.14 },
    { distance: 90, expectedStrokes: 2.40 },
  ],
  // Fringe (collar): slightly above green at same distance; measured in feet like putting
  fringe: [
    { distance: 0, expectedStrokes: 0.00 },
    { distance: 5, expectedStrokes: 1.30 },
    { distance: 10, expectedStrokes: 1.70 },
    { distance: 20, expectedStrokes: 1.95 },
    { distance: 30, expectedStrokes: 2.05 },
    { distance: 50, expectedStrokes: 2.15 },
    { distance: 90, expectedStrokes: 2.45 },
  ],
};

/**
 * Approximate mid-handicap (90s shooter) baseline.
 * Derived from Broadie's amateur tables: amateurs are roughly +0.4 strokes worse at 100 yd,
 * tapering to +0.1 on short putts and scaling up at longer distances.
 * Labeled approximate — use for educational comparison only.
 */
export const MID_HANDICAP_BASELINE: BaselineSource = {
  id: "mid-handicap",
  label: "Mid-Handicap (~90s shooter)",
  description: "Approximate amateur baseline derived from Broadie's amateur tables",
  longGame: {
    tee: [
      { distance: 100, expectedStrokes: 3.30 },
      { distance: 200, expectedStrokes: 3.60 },
      { distance: 240, expectedStrokes: 3.85 },
      { distance: 300, expectedStrokes: 4.30 },
      { distance: 400, expectedStrokes: 4.75 },
      { distance: 540, expectedStrokes: 5.40 },
    ],
    fairway: [
      { distance: 20, expectedStrokes: 2.60 },
      { distance: 100, expectedStrokes: 3.20 },
      { distance: 200, expectedStrokes: 3.80 },
      { distance: 240, expectedStrokes: 4.10 },
      { distance: 300, expectedStrokes: 4.50 },
      { distance: 400, expectedStrokes: 4.90 },
      { distance: 540, expectedStrokes: 5.60 },
    ],
    rough: [
      { distance: 5, expectedStrokes: 2.45 },
      { distance: 20, expectedStrokes: 3.00 },
      { distance: 100, expectedStrokes: 3.60 },
      { distance: 200, expectedStrokes: 4.10 },
      { distance: 240, expectedStrokes: 4.35 },
      { distance: 300, expectedStrokes: 4.70 },
      { distance: 400, expectedStrokes: 5.15 },
      { distance: 540, expectedStrokes: 5.85 },
    ],
    sand: [
      { distance: 5, expectedStrokes: 2.80 },
      { distance: 20, expectedStrokes: 3.10 },
      { distance: 100, expectedStrokes: 3.85 },
      { distance: 200, expectedStrokes: 4.30 },
      { distance: 240, expectedStrokes: 4.60 },
      { distance: 300, expectedStrokes: 4.90 },
      { distance: 400, expectedStrokes: 5.40 },
      { distance: 540, expectedStrokes: 6.10 },
    ],
    recovery: [
      { distance: 100, expectedStrokes: 4.40 },
      { distance: 200, expectedStrokes: 4.55 },
      { distance: 240, expectedStrokes: 4.70 },
      { distance: 300, expectedStrokes: 4.95 },
      { distance: 400, expectedStrokes: 5.45 },
      { distance: 540, expectedStrokes: 6.15 },
    ],
  },
  putting: [
    { distance: 0, expectedStrokes: 0.00 },
    { distance: 3, expectedStrokes: 1.14 },
    { distance: 4, expectedStrokes: 1.25 },
    { distance: 5, expectedStrokes: 1.40 },
    { distance: 6, expectedStrokes: 1.55 },
    { distance: 7, expectedStrokes: 1.65 },
    { distance: 8, expectedStrokes: 1.74 },
    { distance: 9, expectedStrokes: 1.81 },
    { distance: 10, expectedStrokes: 1.87 },
    { distance: 30, expectedStrokes: 2.30 },
    { distance: 33, expectedStrokes: 2.33 },
    { distance: 50, expectedStrokes: 2.50 },
    { distance: 90, expectedStrokes: 2.75 },
  ],
  fringe: [
    { distance: 0, expectedStrokes: 0.00 },
    { distance: 5, expectedStrokes: 1.55 },
    { distance: 10, expectedStrokes: 1.95 },
    { distance: 20, expectedStrokes: 2.25 },
    { distance: 30, expectedStrokes: 2.40 },
    { distance: 50, expectedStrokes: 2.55 },
    { distance: 90, expectedStrokes: 2.85 },
  ],
};

/** The active baseline, swappable via config */
let activeBaseline: BaselineSource = PGA_TOUR_BASELINE;

export function getBaseline(): BaselineSource {
  return activeBaseline;
}

export function setBaseline(source: BaselineSource): void {
  activeBaseline = source;
}

export function getLongGameAnchors(lie: Lie): AnchorPoint[] {
  const anchors = activeBaseline.longGame[lie];
  if (!anchors) throw new Error(`No long-game anchors for lie: ${lie}`);
  return anchors;
}

export function getPuttingAnchors(): AnchorPoint[] {
  return activeBaseline.putting;
}

export function getFringeAnchors(): AnchorPoint[] {
  return activeBaseline.fringe;
}
