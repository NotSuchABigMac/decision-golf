import { describe, it, expect } from "vitest";
import { validateScenario, assertValidScenario } from "../validation";
import type { Scenario } from "../types";

const validShotChoice: Scenario = {
  id: "test-1",
  type: "shot-choice",
  optimalOptionId: "opt-a",
  hole: { par: 4, yards: 400 },
  start: { lie: "fairway", distance: 165 },
  situation: "165 yards to a back pin.",
  options: [
    {
      id: "opt-a",
      label: "Option A",
      outcomes: [
        { label: "Good", prob: 0.6, result: { lie: "green", distance: 20 } },
        { label: "Bad", prob: 0.4, result: { lie: "rough", distance: 20 } },
      ],
    },
  ],
  teaching: "Test lesson.",
};

const validPositionChoice: Scenario = {
  id: "test-2",
  type: "position-choice",
  optimalOptionId: "pos-a",
  hole: { par: 4, yards: 380 },
  situation: "Where do you want to be?",
  options: [
    { id: "pos-a", label: "30 ft on green", endPosition: { lie: "green", distance: 30 } },
    { id: "pos-b", label: "8 ft in sand", endPosition: { lie: "sand", distance: 20 } },
  ],
  teaching: "Test lesson.",
};

describe("validateScenario", () => {
  it("returns no errors for a valid shot-choice scenario", () => {
    expect(validateScenario(validShotChoice)).toHaveLength(0);
  });

  it("returns no errors for a valid position-choice scenario", () => {
    expect(validateScenario(validPositionChoice)).toHaveLength(0);
  });

  it("errors when probabilities sum to < 0.999", () => {
    const bad: Scenario = {
      ...validShotChoice,
      id: "bad-sum-low",
      options: [
        {
          id: "opt-a",
          label: "Low sum",
          outcomes: [
            { label: "G", prob: 0.5, result: { lie: "green", distance: 10 } },
            { label: "B", prob: 0.49, result: { lie: "rough", distance: 20 } },
          ],
        },
      ],
    };
    const errors = validateScenario(bad);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].message).toMatch(/sum/i);
  });

  it("errors when probabilities sum to > 1.001", () => {
    const bad: Scenario = {
      ...validShotChoice,
      id: "bad-sum-high",
      options: [
        {
          id: "opt-a",
          label: "High sum",
          outcomes: [
            { label: "G", prob: 0.7, result: { lie: "green", distance: 10 } },
            { label: "B", prob: 0.4, result: { lie: "rough", distance: 20 } },
          ],
        },
      ],
    };
    const errors = validateScenario(bad);
    expect(errors.length).toBeGreaterThan(0);
  });

  it("errors when penalty outcome has no dropPosition", () => {
    const bad: Scenario = {
      ...validShotChoice,
      id: "bad-penalty",
      options: [
        {
          id: "opt-a",
          label: "Penalty no drop",
          outcomes: [
            {
              label: "Water",
              prob: 1.0,
              penaltyStrokes: 1,
              result: { lie: "rough", distance: 0 },
              // dropPosition intentionally missing
            },
          ],
        },
      ],
    };
    const errors = validateScenario(bad);
    expect(errors.some(e => e.message.includes("dropPosition"))).toBe(true);
  });

  it("shot-choice errors without a start position", () => {
    const bad: Scenario = { ...validShotChoice, id: "no-start", start: undefined };
    const errors = validateScenario(bad);
    expect(errors.some(e => e.message.includes("start"))).toBe(true);
  });

  it("assertValidScenario throws on invalid scenario", () => {
    const bad: Scenario = { ...validShotChoice, id: "throw-test", start: undefined };
    expect(() => assertValidScenario(bad)).toThrow(/validation failed/i);
  });

  it("assertValidScenario does not throw on valid scenario", () => {
    expect(() => assertValidScenario(validShotChoice)).not.toThrow();
  });
});
