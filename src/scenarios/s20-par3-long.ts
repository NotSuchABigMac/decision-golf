import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// Start: tee 185yd, ES ≈ 3.09
// take-two-clubs SG ≈ +0.05 (optimal); lay-up SG ≈ -0.15; normal-club SG ≈ -0.30
const scenario: Scenario = {
  id: "s20-par3-long-crosswind",
  type: "shot-choice",
  optimalOptionId: "take-two-clubs",
  hole: { par: 3, yards: 185 },
  start: { lie: "tee", distance: 185 },
  situation:
    "Long par 3, 185 yards. Left-to-right crosswind pushing the ball toward water on the right. A front bunker guards the near side. Your 5-iron goes 185 yards in calm conditions. How do you play this?",
  windOrConditions: "15 mph left-to-right crosswind — aim 15 yards left; also plays slightly longer.",
  options: [
    {
      id: "normal-club",
      label: "5-iron aimed at the pin",
      blurb: "Your 185-yard club straight at the flag. Wind drifts it.",
      outcomes: [
        { label: "Blew right — into the water", prob: 0.25, result: { lie: "rough", distance: 0 }, penaltyStrokes: 1, dropPosition: { lie: "fairway", distance: 20 } },
        { label: "Front bunker", prob: 0.30, result: { lie: "sand", distance: 20 } },
        { label: "Green — 40 feet right", prob: 0.30, result: { lie: "green", distance: 40 } },
        { label: "Green — 25 feet", prob: 0.15, result: { lie: "green", distance: 25 } },
      ],
    },
    {
      id: "take-two-clubs",
      label: "Take two clubs — 3-iron, aimed left of the flag",
      blurb: "Aim at the left edge; wind moves it to centre. Full club adjustment.",
      outcomes: [
        { label: "Green — 20 feet", prob: 0.45, result: { lie: "green", distance: 20 } },
        { label: "Green — 35 feet", prob: 0.35, result: { lie: "green", distance: 35 } },
        { label: "Left rough — 25 yards", prob: 0.15, result: { lie: "rough", distance: 25 } },
        { label: "Left fringe — 30 feet", prob: 0.05, result: { lie: "fringe", distance: 30 } },
      ],
    },
    {
      id: "lay-up",
      label: "Short iron punch — lay up to front of green",
      blurb: "Under the wind. Leaves a tough pitch but avoids danger.",
      outcomes: [
        { label: "Front fringe — 50 feet", prob: 0.65, result: { lie: "fringe", distance: 50 } },
        { label: "Short fairway — 25 yards", prob: 0.25, result: { lie: "fairway", distance: 25 } },
        { label: "Bunker front", prob: 0.10, result: { lie: "sand", distance: 20 } },
      ],
    },
  ],
  teaching:
    "Taking two clubs and aiming left is 0.35 strokes better than playing normally into the wind. Laying up short costs 0.20 strokes and leaves an awkward pitch. In crosswinds, fully account for the drift in both your club selection and your aim line — half measures cost strokes.",
  difficulty: 2,
  themeTags: ["club-selection", "water-carry", "par-3"],
};

assertValidScenario(scenario);
export default scenario;
