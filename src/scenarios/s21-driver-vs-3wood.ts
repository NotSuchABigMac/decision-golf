import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// Start: tee 375yd, ES ≈ 3.92
// 3-wood SG ≈ -0.31 (optimal, barely); driver-safe SG ≈ -0.32; driver-aggressive SG ≈ -0.60
// Difficulty 3: gap between 1st and 2nd ≈ 0.01–0.05
const scenario: Scenario = {
  id: "s21-driver-vs-3wood-close",
  type: "shot-choice",
  optimalOptionId: "three-wood",
  hole: { par: 4, yards: 375 },
  start: { lie: "tee", distance: 375 },
  situation:
    "Tight par 4, 375 yards. OB stakes run the entire left side. The fairway turns slightly left at 250 yards — a driver can reach the corner but risks the OB. 3-wood leaves a longer second shot but is dead straight. Which do you choose?",
  options: [
    {
      id: "driver-safe",
      label: "Driver — aimed right-centre, away from OB",
      blurb: "Full driver, safe line. 5% OB chance remains from extreme misses.",
      outcomes: [
        { label: "Fairway — 165 yards remaining", prob: 0.60, result: { lie: "fairway", distance: 165 } },
        { label: "Right rough — 175 yards", prob: 0.20, result: { lie: "rough", distance: 175 } },
        { label: "Right rough — 165 yards", prob: 0.15, result: { lie: "rough", distance: 165 } },
        {
          label: "OB left — extreme pull",
          prob: 0.05,
          penaltyStrokes: 1,
          result: { lie: "rough", distance: 0 },
          dropPosition: { lie: "rough", distance: 350 },
        },
      ],
    },
    {
      id: "three-wood",
      label: "3-wood — dead straight, no OB risk",
      blurb: "Sacrifice 40 yards of distance for absolute safety.",
      outcomes: [
        { label: "Fairway — 200 yards remaining", prob: 0.70, result: { lie: "fairway", distance: 200 } },
        { label: "Right rough — 200 yards", prob: 0.20, result: { lie: "rough", distance: 200 } },
        { label: "Fairway — 190 yards", prob: 0.10, result: { lie: "fairway", distance: 190 } },
      ],
    },
    {
      id: "driver-aggressive",
      label: "Driver — attack the corner, cut the dogleg",
      blurb: "Tight to the OB to shorten the hole. 20% OB.",
      outcomes: [
        { label: "Thread the needle — fairway 140 yards", prob: 0.40, result: { lie: "fairway", distance: 140 } },
        { label: "Right rough — 170 yards", prob: 0.35, result: { lie: "rough", distance: 170 } },
        {
          label: "Out of bounds left",
          prob: 0.20,
          penaltyStrokes: 1,
          result: { lie: "rough", distance: 0 },
          dropPosition: { lie: "rough", distance: 350 },
        },
        { label: "Left rough — 170 yards", prob: 0.05, result: { lie: "rough", distance: 170 } },
      ],
    },
  ],
  teaching:
    "The 3-wood edges the safe driver by a razor-thin margin here — both are solid plays. What separates them is the residual 5% OB on the driver; remove that and the driver wins comfortably. The lesson is not '3-wood always' but 'OB destroys value, and even a small chance matters.' The corner-cutting driver with 20% OB is catastrophic.",
  difficulty: 3,
  themeTags: ["tee-shot-strategy", "ob-avoidance", "club-selection"],
};

assertValidScenario(scenario);
export default scenario;
