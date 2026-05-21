import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// Start: tee 290yd, ES ≈ 3.63 (downwind short par 4)
// drive-green SG ≈ +0.30 (optimal); 3-wood SG ≈ -0.17; driver-safe SG ≈ -0.28
const scenario: Scenario = {
  id: "s12-drive-short-par4-downwind",
  type: "shot-choice",
  optimalOptionId: "drive-green",
  hole: { par: 4, yards: 290 },
  start: { lie: "tee", distance: 290 },
  situation:
    "Short par 4, 290 yards. Strong downwind today — your driver is carrying 270+ yards in the air. The green is accessible. Bunkers guard front-left and right. Is this a driver hole?",
  windOrConditions: "Strong downwind — adds ~20 yards to all shots.",
  options: [
    {
      id: "drive-green",
      label: "Driver — go for the green",
      blurb: "Downwind conditions make this reachable. Big reward, manageable risk.",
      outcomes: [
        { label: "On the green — 35 feet", prob: 0.25, result: { lie: "green", distance: 35 } },
        { label: "Front fringe — 40 feet", prob: 0.30, result: { lie: "fringe", distance: 40 } },
        { label: "Rough short-right — 30 yards", prob: 0.35, result: { lie: "rough", distance: 30 } },
        { label: "Rough long — 50 yards over", prob: 0.10, result: { lie: "rough", distance: 50 } },
      ],
    },
    {
      id: "three-wood",
      label: "3-wood — lay back to 90 yards",
      blurb: "Controlled layup. Leaves a full wedge in.",
      outcomes: [
        { label: "Fairway — 90 yards", prob: 0.75, result: { lie: "fairway", distance: 90 } },
        { label: "Rough — 90 yards", prob: 0.20, result: { lie: "rough", distance: 90 } },
        { label: "Rough — 100 yards", prob: 0.05, result: { lie: "rough", distance: 100 } },
      ],
    },
    {
      id: "driver-safe",
      label: "Driver — aimed at the fairway, short of green",
      blurb: "Full driver but aimed 30 yards short of the green.",
      outcomes: [
        { label: "Fairway — 110 yards", prob: 0.70, result: { lie: "fairway", distance: 110 } },
        { label: "Rough — 110 yards", prob: 0.20, result: { lie: "rough", distance: 110 } },
        { label: "Fairway — 100 yards", prob: 0.10, result: { lie: "fairway", distance: 100 } },
      ],
    },
  ],
  teaching:
    "Downwind on a short par 4, going for the green averages 0.47 strokes better than a 3-wood layup and 0.58 better than driving short. The fringe and short rough outcomes still leave an easy chip, while the upside of hitting the green is enormous. Conditions change the math — when they favour aggression, be aggressive.",
  difficulty: 2,
  themeTags: ["tee-shot-strategy", "lay-up-vs-go", "par-4"],
};

assertValidScenario(scenario);
export default scenario;
