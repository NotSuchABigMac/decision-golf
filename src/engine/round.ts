import type { Scenario } from "./types";
import { expectedStrokes } from "./expectedStrokes";
import { computeRound } from "./sg";

export interface HoleResult {
  scenarioId: string;
  scenarioIndex: number;
  scenarioType: "shot-choice" | "position-choice";
  chosenOptionId: string;
  strokesLost: number;  // always >= 0; uniform sign for both question types
  optionRank: number;   // 1 = optimal choice
  themeTags: string[];
}

export interface Round {
  scenarios: Scenario[];
  currentHole: number;  // 0-indexed
  results: HoleResult[];
  finished: boolean;
}

export interface ThemeWeakness {
  tag: string;
  strokesLost: number;
}

export interface RoundSummary {
  totalStrokesLost: number;
  holeResults: HoleResult[];
  bestHole: HoleResult | null;
  worstHole: HoleResult | null;
  themeWeaknesses: ThemeWeakness[];
}

export function createRound(scenarios: Scenario[]): Round {
  return { scenarios, currentHole: 0, results: [], finished: false };
}

function advance(round: Round, result: HoleResult): Round {
  const next = round.currentHole + 1;
  return {
    ...round,
    currentHole: next,
    results: [...round.results, result],
    finished: next >= round.scenarios.length,
  };
}

export function recordShotChoice(round: Round, chosenOptionId: string): Round {
  const scenario = round.scenarios[round.currentHole];
  if (scenario.type !== "shot-choice") throw new Error("Scenario is not shot-choice");

  const startES = expectedStrokes(scenario.start!);
  const computed = computeRound(scenario.options, chosenOptionId, startES);
  const sorted = [...computed.optionEVs].sort((a, b) => b.sg - a.sg);
  const optionRank = sorted.findIndex(o => o.optionId === chosenOptionId) + 1;

  return advance(round, {
    scenarioId: scenario.id,
    scenarioIndex: round.currentHole,
    scenarioType: "shot-choice",
    chosenOptionId,
    strokesLost: Math.max(0, -computed.decisionCost),
    optionRank,
    themeTags: scenario.themeTags ?? [],
  });
}

export function recordPositionChoice(round: Round, chosenOptionId: string): Round {
  const scenario = round.scenarios[round.currentHole];
  if (scenario.type !== "position-choice") throw new Error("Scenario is not position-choice");

  const ranked = scenario.options
    .map(o => ({ id: o.id, es: expectedStrokes(o.endPosition!) }))
    .sort((a, b) => a.es - b.es);

  const bestES = ranked[0].es;
  const chosen = ranked.find(o => o.id === chosenOptionId)!;
  const optionRank = ranked.findIndex(o => o.id === chosenOptionId) + 1;

  return advance(round, {
    scenarioId: scenario.id,
    scenarioIndex: round.currentHole,
    scenarioType: "position-choice",
    chosenOptionId,
    strokesLost: Math.max(0, chosen.es - bestES),
    optionRank,
    themeTags: scenario.themeTags ?? [],
  });
}

export function summariseRound(round: Round): RoundSummary {
  const { results } = round;
  if (results.length === 0) return { totalStrokesLost: 0, holeResults: [], bestHole: null, worstHole: null, themeWeaknesses: [] };

  const totalStrokesLost = results.reduce((s, r) => s + r.strokesLost, 0);
  const sorted = [...results].sort((a, b) => a.strokesLost - b.strokesLost);

  const themeMap = new Map<string, number>();
  for (const r of results) {
    for (const tag of r.themeTags) {
      themeMap.set(tag, (themeMap.get(tag) ?? 0) + r.strokesLost);
    }
  }
  const themeWeaknesses: ThemeWeakness[] = Array.from(themeMap.entries())
    .filter(([, s]) => s >= 0.3)
    .sort(([, a], [, b]) => b - a)
    .map(([tag, strokesLost]) => ({ tag, strokesLost }));

  return {
    totalStrokesLost,
    holeResults: results,
    bestHole: sorted[0],
    worstHole: sorted[sorted.length - 1],
    themeWeaknesses,
  };
}
