import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// Start: tee 145yd, ES ≈ 3.01
// centre-left SG ≈ -0.06 (optimal); extreme-left SG ≈ -0.33; aim-pin SG ≈ -0.45
const scenario: Scenario = {
  id: "s13-par3-ob-right",
  type: "shot-choice",
  optimalOptionId: "centre-left",
  hole: { par: 3, yards: 145 },
  start: { lie: "tee", distance: 145 },
  situation:
    "Par 3, 145 yards. OB stakes run the entire right side of the hole. The pin is cut right, near the trouble. The left side of the green is wide open. Where do you aim?",
  options: [
    {
      id: "aim-pin",
      label: "Aim directly at the right pin",
      blurb: "Go at the flag. 25% of shots go out of bounds.",
      outcomes: [
        { label: "Stiff — 12 feet", prob: 0.30, result: { lie: "green", distance: 12 } },
        { label: "On the green — 25 feet", prob: 0.30, result: { lie: "green", distance: 25 } },
        {
          label: "Out of bounds right — stroke and distance",
          prob: 0.25,
          penaltyStrokes: 1,
          result: { lie: "rough", distance: 0 },
          dropPosition: { lie: "tee", distance: 145 },
        },
        { label: "Left rough — 25 yards", prob: 0.15, result: { lie: "rough", distance: 25 } },
      ],
    },
    {
      id: "centre-left",
      label: "Aim centre-left of the green",
      blurb: "OB completely out of play. Target the big part of the green.",
      outcomes: [
        { label: "Green — 20 feet", prob: 0.35, result: { lie: "green", distance: 20 } },
        { label: "Green — 35 feet", prob: 0.35, result: { lie: "green", distance: 35 } },
        { label: "Left rough — 25 yards", prob: 0.20, result: { lie: "rough", distance: 25 } },
        { label: "Left fringe — 30 feet", prob: 0.10, result: { lie: "fringe", distance: 30 } },
      ],
    },
    {
      id: "extreme-left",
      label: "Aim hard left — almost at the left edge",
      blurb: "Maximum OB margin. Leaves you in rough half the time.",
      outcomes: [
        { label: "Left rough — 20 yards", prob: 0.50, result: { lie: "rough", distance: 20 } },
        { label: "Left fringe — 40 feet", prob: 0.40, result: { lie: "fringe", distance: 40 } },
        { label: "Green — 40 feet", prob: 0.10, result: { lie: "green", distance: 40 } },
      ],
    },
  ],
  teaching:
    "Aiming centre-left costs just 0.06 strokes vs the theoretically perfect play — essentially free insurance against OB. Aiming at the OB-side pin costs 0.45 strokes. Going too far left costs 0.33. Find the largest safe target on the correct side and commit to it.",
  difficulty: 2,
  themeTags: ["ob-avoidance", "tucked-pin", "par-3"],
};

assertValidScenario(scenario);
export default scenario;
