import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// Start: fairway 45yd, ES ≈ 2.53 (par 5 third shot)
// middle-green SG ≈ -0.38 (optimal); attack-pin SG ≈ -0.48; wide-right SG ≈ -0.49
const scenario: Scenario = {
  id: "s19-par5-third-shot-attack",
  type: "shot-choice",
  optimalOptionId: "middle-green",
  hole: { par: 5, yards: 515 },
  start: { lie: "fairway", distance: 45 },
  situation:
    "Par 5 — you're in a great position. Third shot, 45 yards from the pin. The flag is cut tight-left behind a greenside bunker. You have a chance at birdie. Where do you land it?",
  options: [
    {
      id: "attack-pin",
      label: "Attack the tight left pin",
      blurb: "High lob wedge at the flag. Bunker if you miss left.",
      outcomes: [
        { label: "Inches away — 8 feet!", prob: 0.20, result: { lie: "green", distance: 8 } },
        { label: "Green — 20 feet", prob: 0.25, result: { lie: "green", distance: 20 } },
        { label: "Left bunker — 15 yards out", prob: 0.35, result: { lie: "sand", distance: 15 } },
        { label: "Rough right — 5 yards", prob: 0.20, result: { lie: "rough", distance: 5 } },
      ],
    },
    {
      id: "middle-green",
      label: "Middle of the green — good birdie look",
      blurb: "Safe target, leaves a makeable putt. No bunker risk.",
      outcomes: [
        { label: "Green — 25 feet", prob: 0.40, result: { lie: "green", distance: 25 } },
        { label: "Green — 35 feet", prob: 0.35, result: { lie: "green", distance: 35 } },
        { label: "Green — 15 feet", prob: 0.20, result: { lie: "green", distance: 15 } },
        { label: "Fringe — 30 feet", prob: 0.05, result: { lie: "fringe", distance: 30 } },
      ],
    },
    {
      id: "wide-right",
      label: "Wide right — maximum bunker margin",
      blurb: "Almost off the right edge of the green.",
      outcomes: [
        { label: "Green — 30 feet right", prob: 0.60, result: { lie: "green", distance: 30 } },
        { label: "Green — 40 feet", prob: 0.30, result: { lie: "green", distance: 40 } },
        { label: "Right fringe — 35 feet", prob: 0.10, result: { lie: "fringe", distance: 35 } },
      ],
    },
  ],
  teaching:
    "The middle-green target edges the pin attack by 0.10 strokes — the 35% bunker rate on the attack is expensive even from this close range. Wide right costs 0.11 strokes vs middle-green; you've gone too safe and given up birdie proximity for nothing. Aim at the fattest part of the green with a birdie putt in range.",
  difficulty: 2,
  themeTags: ["tucked-pin", "par-5", "position-value"],
};

assertValidScenario(scenario);
export default scenario;
