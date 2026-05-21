import { describe, it, expect } from "vitest";
import { ALL_SCENARIOS, FEATURED_ROUND } from "../../scenarios/index";
import { assertValidScenario } from "../validation";
import { expectedStrokes } from "../expectedStrokes";
import { optionEV, sg } from "../sg";
import type { Scenario } from "../types";

const MIN_GAP = 0.05; // minimum SG/ES gap between best and worst option

function rankShotChoice(scenario: Scenario): { best: string; worst: string; gap: number } {
  const startES = expectedStrokes(scenario.start!);
  const ranked = scenario.options
    .map(o => ({ id: o.id, sg: sg(startES, optionEV(o)) }))
    .sort((a, b) => b.sg - a.sg);
  return {
    best: ranked[0].id,
    worst: ranked[ranked.length - 1].id,
    gap: ranked[0].sg - ranked[ranked.length - 1].sg,
  };
}

function rankPositionChoice(scenario: Scenario): { best: string; worst: string; gap: number } {
  const ranked = scenario.options
    .map(o => ({ id: o.id, es: expectedStrokes(o.endPosition!) }))
    .sort((a, b) => a.es - b.es);
  return {
    best: ranked[0].id,
    worst: ranked[ranked.length - 1].id,
    gap: ranked[ranked.length - 1].es - ranked[0].es,
  };
}

describe("ALL_SCENARIOS integrity", () => {
  for (const scenario of ALL_SCENARIOS) {
    describe(`${scenario.id}`, () => {
      it("passes schema validation", () => {
        expect(() => assertValidScenario(scenario)).not.toThrow();
      });

      it("optimalOptionId matches rank-1 option from the engine", () => {
        const { best } = scenario.type === "shot-choice"
          ? rankShotChoice(scenario)
          : rankPositionChoice(scenario);
        expect(scenario.optimalOptionId).toBe(best);
      });

      it(`SG/ES gap ≥ ${MIN_GAP} (scenario has a teachable lesson)`, () => {
        const { gap } = scenario.type === "shot-choice"
          ? rankShotChoice(scenario)
          : rankPositionChoice(scenario);
        expect(gap).toBeGreaterThanOrEqual(MIN_GAP);
      });
    });
  }
});

describe("FEATURED_ROUND integrity", () => {
  it("contains exactly 9 scenarios", () => {
    expect(FEATURED_ROUND).toHaveLength(9);
  });

  it("all FEATURED_ROUND scenarios exist in ALL_SCENARIOS", () => {
    const allIds = new Set(ALL_SCENARIOS.map(s => s.id));
    for (const s of FEATURED_ROUND) {
      expect(allIds.has(s.id)).toBe(true);
    }
  });

  it("has at least one difficulty-3 scenario", () => {
    expect(FEATURED_ROUND.some(s => s.difficulty === 3)).toBe(true);
  });

  it("has both shot-choice and position-choice scenarios", () => {
    expect(FEATURED_ROUND.some(s => s.type === "shot-choice")).toBe(true);
    expect(FEATURED_ROUND.some(s => s.type === "position-choice")).toBe(true);
  });
});
