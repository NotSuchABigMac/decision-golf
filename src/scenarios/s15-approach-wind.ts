import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// Start: fairway 160yd, ES ≈ 3.03
// two-clubs SG ≈ +0.04 (optimal); one-club SG ≈ 0.00; normal-club SG ≈ -0.37
const scenario: Scenario = {
  id: "s15-approach-into-wind",
  type: "shot-choice",
  optimalOptionId: "two-clubs",
  hole: { par: 4, yards: 395 },
  start: { lie: "fairway", distance: 160 },
  situation:
    "160 yards to the pin, firm 15 mph headwind. Typical 7-iron distance in calm. The green has a bunker short-front and rough long. How many clubs do you take?",
  windOrConditions: "15 mph headwind — adds roughly 15–20 yards to the required distance.",
  options: [
    {
      id: "normal-club",
      label: "7-iron — your normal 160-yard club",
      blurb: "Trust the yardage, ignore the wind.",
      outcomes: [
        { label: "Caught the wind — short bunker", prob: 0.30, result: { lie: "sand", distance: 20 } },
        { label: "Green — 45 feet back-left", prob: 0.25, result: { lie: "green", distance: 45 } },
        { label: "Short of green — fairway 20 yards", prob: 0.30, result: { lie: "fairway", distance: 20 } },
        { label: "Lucky — green 30 feet", prob: 0.15, result: { lie: "green", distance: 30 } },
      ],
    },
    {
      id: "one-club",
      label: "6-iron — one extra club",
      blurb: "Adjust slightly for the wind.",
      outcomes: [
        { label: "Green — 25 feet", prob: 0.40, result: { lie: "green", distance: 25 } },
        { label: "Green — 35 feet", prob: 0.35, result: { lie: "green", distance: 35 } },
        { label: "Short — fairway 20 yards", prob: 0.15, result: { lie: "fairway", distance: 20 } },
        { label: "Fringe — 30 feet", prob: 0.10, result: { lie: "fringe", distance: 30 } },
      ],
    },
    {
      id: "two-clubs",
      label: "5-iron — two extra clubs",
      blurb: "Full adjustment. Smooth swing, not forcing it.",
      outcomes: [
        { label: "Green — 20 feet", prob: 0.45, result: { lie: "green", distance: 20 } },
        { label: "Green — 30 feet", prob: 0.35, result: { lie: "green", distance: 30 } },
        { label: "Back fringe — 40 feet", prob: 0.15, result: { lie: "fringe", distance: 40 } },
        { label: "Long rough — 25 yards", prob: 0.05, result: { lie: "rough", distance: 25 } },
      ],
    },
  ],
  teaching:
    "Two clubs in a 15 mph headwind saves 0.41 strokes vs your normal club. Amateurs chronically under-club into the wind because distance feels psychological — the ball going left or right looks worse than coming up short. The bunker short costs 0.55 strokes per visit. Take the club you need.",
  difficulty: 1,
  themeTags: ["club-selection", "water-carry"],
};

assertValidScenario(scenario);
export default scenario;
