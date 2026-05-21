import { describe, it, expect } from "vitest";
import { optionEV, sg, computeRound, sampleOutcome } from "../sg";
import { expectedStrokes } from "../expectedStrokes";
import type { ShotOption } from "../types";

// ── Example 1: 165 yd fairway, back pin, water short-right ───────────────────
// Start: fairway 165 yd, ES ≈ 3.05
const EXAMPLE1_START_ES = expectedStrokes({ lie: "fairway", distance: 165 });

const option1FireAtPin: ShotOption = {
  id: "fire-pin",
  label: "Fire at the pin with a 7-iron",
  outcomes: [
    { label: "Stiff", prob: 0.15, result: { lie: "green", distance: 8 } },
    { label: "Centre-ish", prob: 0.40, result: { lie: "green", distance: 30 } },
    {
      label: "Water short-right",
      prob: 0.25,
      penaltyStrokes: 1,
      result: { lie: "rough", distance: 0 }, // splash point (unused for ES)
      dropPosition: { lie: "fairway", distance: 75 },
    },
    { label: "Long bunker", prob: 0.20, result: { lie: "sand", distance: 20 } },
  ],
};

const option2CentreGreen: ShotOption = {
  id: "centre-green",
  label: "Centre of green, one more club",
  outcomes: [
    { label: "Quality strike", prob: 0.25, result: { lie: "green", distance: 25 } },
    { label: "Solid", prob: 0.50, result: { lie: "green", distance: 40 } },
    { label: "Fringe short", prob: 0.15, result: { lie: "fringe", distance: 30 } },
    { label: "Long bunker", prob: 0.10, result: { lie: "sand", distance: 20 } },
  ],
};

const option3BailShort: ShotOption = {
  id: "bail-short",
  label: "Bail out short",
  outcomes: [
    { label: "Layup", prob: 0.70, result: { lie: "fairway", distance: 25 } },
    { label: "Thin to fringe", prob: 0.30, result: { lie: "fringe", distance: 50 } },
  ],
};

describe("Example 1: Type A — 165 yd fairway, back pin", () => {
  it("start ES is approximately 3.05", () => {
    expect(EXAMPLE1_START_ES).toBeCloseTo(3.05, 1);
  });

  it("Option 1 (fire at pin) EV ≈ 3.44", () => {
    expect(optionEV(option1FireAtPin)).toBeCloseTo(3.44, 1);
  });

  it("Option 2 (centre green) EV ≈ 3.07", () => {
    expect(optionEV(option2CentreGreen)).toBeCloseTo(3.07, 1);
  });

  it("Option 3 (bail short) EV ≈ 3.33", () => {
    expect(optionEV(option3BailShort)).toBeCloseTo(3.33, 1);
  });

  it("Option 1 SG ≈ -0.39", () => {
    const ev = optionEV(option1FireAtPin);
    expect(sg(EXAMPLE1_START_ES, ev)).toBeCloseTo(-0.39, 1);
  });

  it("Option 2 SG ≈ -0.02 (optimal)", () => {
    const ev = optionEV(option2CentreGreen);
    expect(sg(EXAMPLE1_START_ES, ev)).toBeCloseTo(-0.02, 1);
  });

  it("Option 3 SG ≈ -0.28", () => {
    const ev = optionEV(option3BailShort);
    expect(sg(EXAMPLE1_START_ES, ev)).toBeCloseTo(-0.28, 1);
  });

  it("computeRound: choosing fire-at-pin gives decisionCost ≈ -0.37", () => {
    const result = computeRound(
      [option1FireAtPin, option2CentreGreen, option3BailShort],
      "fire-pin",
      EXAMPLE1_START_ES
    );
    expect(result.bestSG).toBeCloseTo(-0.02, 1);
    expect(result.chosenSG).toBeCloseTo(-0.39, 1);
    expect(result.decisionCost).toBeCloseTo(-0.37, 1);
  });

  it("computeRound: choosing centre-green gives decisionCost ≈ 0", () => {
    const result = computeRound(
      [option1FireAtPin, option2CentreGreen, option3BailShort],
      "centre-green",
      EXAMPLE1_START_ES
    );
    expect(result.decisionCost).toBeCloseTo(0, 1);
  });
});

// ── Holed outcome ─────────────────────────────────────────────────────────────
describe("holed outcome", () => {
  it("holed: true contributes ES = 0", () => {
    const option: ShotOption = {
      id: "hole-out",
      label: "Pitch and hole it",
      outcomes: [
        { label: "Holed!", prob: 0.10, holed: true },
        { label: "3 ft", prob: 0.90, result: { lie: "green", distance: 3 } },
      ],
    };
    const ev = optionEV(option);
    // If holed contributes 0 and 3 ft contributes ES(3ft) ≈ 1.04
    // EV = 1 + (0.10*0 + 0.90*1.04) = 1 + 0.936 = 1.936
    expect(ev).toBeCloseTo(1.936, 2);
  });
});

// ── Penalty / drop ────────────────────────────────────────────────────────────
describe("penalty and drop handling", () => {
  it("uses dropPosition for ES, not result (the splash point)", () => {
    const option: ShotOption = {
      id: "water",
      label: "Into the water",
      outcomes: [
        {
          label: "Wet",
          prob: 1.0,
          penaltyStrokes: 1,
          result: { lie: "rough", distance: 0 }, // splash point — should not be used
          dropPosition: { lie: "fairway", distance: 100 },
        },
      ],
    };
    const ev = optionEV(option);
    // EV = 1 + 1.0 * (1 + ES(fairway, 100)) = 1 + 1 + 2.80 = 4.80
    expect(ev).toBeCloseTo(4.80, 1);
  });
});

// ── Sampling ──────────────────────────────────────────────────────────────────
describe("sampleOutcome", () => {
  it("deterministic with seeded rng — roll=0.0 returns first outcome", () => {
    const option = option1FireAtPin;
    const sampled = sampleOutcome(option, () => 0.0);
    expect(sampled.outcome.label).toBe("Stiff");
  });

  it("deterministic with seeded rng — roll=0.55 returns third outcome (water)", () => {
    // 0.15 + 0.40 = 0.55; at exactly 0.55, cumulative hits 0.55 on third outcome
    const option = option1FireAtPin;
    const sampled = sampleOutcome(option, () => 0.55);
    expect(sampled.outcome.label).toBe("Water short-right");
  });

  it("roll=0.999 returns last outcome", () => {
    const option = option1FireAtPin;
    const sampled = sampleOutcome(option, () => 0.999);
    expect(sampled.outcome.label).toBe("Long bunker");
  });
});

// ── Validation (via sg module behaviour) ─────────────────────────────────────
describe("validation", () => {
  it("optionEV throws for option with no outcomes", () => {
    const bad: ShotOption = { id: "empty", label: "No outcomes", outcomes: [] };
    expect(() => optionEV(bad)).toThrow();
  });
});
