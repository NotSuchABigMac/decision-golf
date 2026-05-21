import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

const scenario: Scenario = {
  id: "example-1-back-pin-water",
  type: "shot-choice",
  optimalOptionId: "centre-green",
  hole: { par: 4, yards: 420 },
  start: { lie: "fairway", distance: 165 },
  situation:
    "You're 165 yards from the flag, sitting in the fairway. The pin is cut back-right â€” classic Sunday position. There's water short-right of the green. A long bunker defends the back. The fat of the green is front-left.",
  windOrConditions: "Light breeze into your face. Firm greens.",
  options: [
    {
      id: "fire-pin",
      label: "Fire at the pin",
      blurb: "7-iron, go straight at the back-right flag.",
      outcomes: [
        { label: "Stiff! 8 feet, right of the flag", prob: 0.15, result: { lie: "green", distance: 8 } },
        { label: "Solid strike â€” 30 feet, centre-green", prob: 0.40, result: { lie: "green", distance: 30 } },
        {
          label: "Pushed right â€” splashes into the water",
          prob: 0.25,
          penaltyStrokes: 1,
          result: { lie: "rough", distance: 0 },
          dropPosition: { lie: "fairway", distance: 75 },
        },
        { label: "Flew the flag â€” long greenside bunker", prob: 0.20, result: { lie: "sand", distance: 20 } },
      ],
    },
    {
      id: "centre-green",
      label: "Aim centre-green, take one more club",
      blurb: "6-iron at the fat of the green, front-left. Water is not in play.",
      outcomes: [
        { label: "Pure strike â€” 25 feet, flag-high left", prob: 0.25, result: { lie: "green", distance: 25 } },
        { label: "Solid â€” 40 feet, back of green", prob: 0.50, result: { lie: "green", distance: 40 } },
        { label: "Slightly thin â€” front fringe, 30 feet", prob: 0.15, result: { lie: "fringe", distance: 30 } },
        { label: "Too much â€” long greenside bunker", prob: 0.10, result: { lie: "sand", distance: 20 } },
      ],
    },
    {
      id: "bail-short",
      label: "Bail out short of the green",
      blurb: "Play a punch to the front of the green area. Safe from water, leaves an awkward pitch.",
      outcomes: [
        { label: "Controlled layup â€” 25 yards short, fairway", prob: 0.70, result: { lie: "fairway", distance: 25 } },
        { label: "Caught it thin â€” front fringe, 50 feet", prob: 0.30, result: { lie: "fringe", distance: 50 } },
      ],
    },
  ],
  teaching:
    "Aiming centre-green with one extra club averages 0.37 strokes better than firing at this back-right pin. The water short-right turns the aggressive line into a big-number trap â€” 1-in-4 shots goes wet. Bailing out short is also a 0.26-stroke leak: you're leaving yourself a hard pitch when a 6-iron at the fat of the green removes the water entirely.",
  difficulty: 2,
  themeTags: ["tucked-pin", "water-carry", "club-selection"],
};

assertValidScenario(scenario);

export default scenario;

