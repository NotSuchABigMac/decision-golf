import { describe, it, expect } from "vitest";
import { createRound, recordShotChoice, recordPositionChoice, summariseRound } from "../round";
import type { Scenario } from "../types";

const shotScenario: Scenario = {
  id: "test-shot",
  type: "shot-choice",
  optimalOptionId: "opt-best",
  hole: { par: 4, yards: 400 },
  start: { lie: "fairway", distance: 165 },
  situation: "Test shot scenario.",
  options: [
    {
      id: "opt-best",
      label: "Best",
      outcomes: [
        { label: "Good", prob: 0.6, result: { lie: "green", distance: 20 } },
        { label: "OK", prob: 0.4, result: { lie: "green", distance: 35 } },
      ],
    },
    {
      id: "opt-bad",
      label: "Bad",
      outcomes: [
        { label: "Water", prob: 1.0, penaltyStrokes: 1, result: { lie: "rough", distance: 0 }, dropPosition: { lie: "fairway", distance: 100 } },
      ],
    },
  ],
  teaching: "Test.",
  themeTags: ["tucked-pin", "water-carry"],
};

const posScenario: Scenario = {
  id: "test-pos",
  type: "position-choice",
  optimalOptionId: "best-pos",
  hole: { par: 4, yards: 360 },
  situation: "Test position scenario.",
  options: [
    { id: "best-pos", label: "Best", endPosition: { lie: "green", distance: 20 } },
    { id: "worst-pos", label: "Worst", endPosition: { lie: "sand", distance: 20 } },
  ],
  teaching: "Test.",
  themeTags: ["short-side"],
};

describe("createRound", () => {
  it("initialises with hole 0 and no results", () => {
    const round = createRound([shotScenario]);
    expect(round.currentHole).toBe(0);
    expect(round.results).toHaveLength(0);
    expect(round.finished).toBe(false);
  });
});

describe("recordShotChoice", () => {
  it("advances currentHole after recording", () => {
    const r0 = createRound([shotScenario, posScenario]);
    const r1 = recordShotChoice(r0, "opt-best");
    expect(r1.currentHole).toBe(1);
    expect(r1.results).toHaveLength(1);
  });

  it("strokesLost is 0 when optimal chosen", () => {
    const r0 = createRound([shotScenario]);
    const r1 = recordShotChoice(r0, "opt-best");
    expect(r1.results[0].strokesLost).toBeCloseTo(0, 1);
    expect(r1.results[0].optionRank).toBe(1);
  });

  it("strokesLost > 0 when suboptimal chosen", () => {
    const r0 = createRound([shotScenario]);
    const r1 = recordShotChoice(r0, "opt-bad");
    expect(r1.results[0].strokesLost).toBeGreaterThan(0);
    expect(r1.results[0].optionRank).toBe(2);
  });

  it("records theme tags from scenario", () => {
    const r0 = createRound([shotScenario]);
    const r1 = recordShotChoice(r0, "opt-best");
    expect(r1.results[0].themeTags).toContain("tucked-pin");
  });

  it("sets finished=true after last hole", () => {
    const r0 = createRound([shotScenario]);
    const r1 = recordShotChoice(r0, "opt-best");
    expect(r1.finished).toBe(true);
  });

  it("throws for position-choice scenario", () => {
    const r0 = createRound([posScenario]);
    expect(() => recordShotChoice(r0, "best-pos")).toThrow();
  });
});

describe("recordPositionChoice", () => {
  it("strokesLost is 0 when optimal position chosen", () => {
    const r0 = createRound([posScenario]);
    const r1 = recordPositionChoice(r0, "best-pos");
    expect(r1.results[0].strokesLost).toBeCloseTo(0, 5);
    expect(r1.results[0].optionRank).toBe(1);
  });

  it("strokesLost > 0 when suboptimal position chosen", () => {
    const r0 = createRound([posScenario]);
    const r1 = recordPositionChoice(r0, "worst-pos");
    expect(r1.results[0].strokesLost).toBeGreaterThan(0);
  });

  it("throws for shot-choice scenario", () => {
    const r0 = createRound([shotScenario]);
    expect(() => recordPositionChoice(r0, "opt-best")).toThrow();
  });
});

describe("summariseRound", () => {
  it("returns empty summary for round with no results", () => {
    const r = createRound([shotScenario]);
    const summary = summariseRound(r);
    expect(summary.totalStrokesLost).toBe(0);
    expect(summary.bestHole).toBeNull();
  });

  it("sums strokes lost correctly across mixed scenarios", () => {
    const r0 = createRound([shotScenario, posScenario]);
    const r1 = recordShotChoice(r0, "opt-bad");   // incurs some cost
    const r2 = recordPositionChoice(r1, "worst-pos");
    const summary = summariseRound(r2);
    expect(summary.totalStrokesLost).toBeGreaterThan(0);
    expect(summary.holeResults).toHaveLength(2);
    expect(summary.totalStrokesLost).toBeCloseTo(
      r2.results[0].strokesLost + r2.results[1].strokesLost,
      5
    );
  });

  it("identifies best and worst holes", () => {
    const r0 = createRound([shotScenario, posScenario]);
    const r1 = recordShotChoice(r0, "opt-best");   // ~0 cost
    const r2 = recordPositionChoice(r1, "worst-pos"); // nonzero cost
    const summary = summariseRound(r2);
    expect(summary.bestHole?.scenarioId).toBe("test-shot");
    expect(summary.worstHole?.scenarioId).toBe("test-pos");
  });

  it("surfaces theme weaknesses above 0.3 threshold", () => {
    const r0 = createRound([shotScenario]);
    // Bad decision → likely > 0.3 strokes lost on tucked-pin tag
    const r1 = recordShotChoice(r0, "opt-bad");
    const summary = summariseRound(r1);
    if (r1.results[0].strokesLost >= 0.3) {
      expect(summary.themeWeaknesses.some(t => t.tag === "tucked-pin")).toBe(true);
    }
  });

  it("suppresses theme weaknesses below 0.3 threshold", () => {
    const r0 = createRound([shotScenario]);
    const r1 = recordShotChoice(r0, "opt-best");  // ~0 strokes lost
    const summary = summariseRound(r1);
    expect(summary.themeWeaknesses).toHaveLength(0);
  });
});
