import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// Start: rough 220yd, ES ≈ 3.53
// layup-80 SG ≈ -0.24 (optimal); hero-go SG ≈ -0.50; layup-150 SG ≈ -0.51
const scenario: Scenario = {
  id: "s14-par5-rough-layup",
  type: "shot-choice",
  optimalOptionId: "layup-80",
  hole: { par: 5, yards: 520 },
  start: { lie: "rough", distance: 220 },
  situation:
    "Par 5 second shot. Your drive found the rough — you're 220 yards from the flag. OB runs the right side of the fairway ahead. Do you muscle a fairway wood or take your medicine?",
  options: [
    {
      id: "hero-go",
      label: "Go for it from the rough — fairway wood",
      blurb: "220-yard fairway wood from rough with OB right.",
      outcomes: [
        { label: "On the green — 50 feet", prob: 0.15, result: { lie: "green", distance: 50 } },
        { label: "On the green — 70 feet back", prob: 0.10, result: { lie: "green", distance: 70 } },
        { label: "Fairway short — 50 yards out", prob: 0.40, result: { lie: "rough", distance: 50 } },
        {
          label: "Out of bounds right",
          prob: 0.35,
          penaltyStrokes: 1,
          result: { lie: "rough", distance: 0 },
          dropPosition: { lie: "rough", distance: 200 },
        },
      ],
    },
    {
      id: "layup-80",
      label: "Iron layup to 80 yards",
      blurb: "Controlled 7-iron or 8-iron. Get to your wedge yardage.",
      outcomes: [
        { label: "Fairway — 80 yards", prob: 0.70, result: { lie: "fairway", distance: 80 } },
        { label: "Rough — 80 yards", prob: 0.25, result: { lie: "rough", distance: 80 } },
        { label: "Bunker — 80 yards", prob: 0.05, result: { lie: "sand", distance: 80 } },
      ],
    },
    {
      id: "layup-150",
      label: "Conservative layup to 150 yards",
      blurb: "Short iron punch. Very safe but leaves too far in.",
      outcomes: [
        { label: "Fairway — 150 yards", prob: 0.80, result: { lie: "fairway", distance: 150 } },
        { label: "Rough — 150 yards", prob: 0.20, result: { lie: "rough", distance: 150 } },
      ],
    },
  ],
  teaching:
    "The 80-yard layup is the best play by a wide margin. Going for it from rough with OB right costs 0.26 extra strokes — the 35% OB rate is devastating. And laying up to 150 yards is nearly as bad as going for it: always lay up to your favourite wedge distance, not the safe middle-of-the-fairway option.",
  difficulty: 2,
  themeTags: ["lay-up-vs-go", "ob-avoidance", "par-5", "wedge-distance"],
};

assertValidScenario(scenario);
export default scenario;
