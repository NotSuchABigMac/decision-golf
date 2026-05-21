import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// Start: tee 170yd, ES â‰ˆ 3.06
// Right-centre SG â‰ˆ 0.00 (optimal); Short/safe SG â‰ˆ -0.18; Fire at pin SG â‰ˆ -0.29
const scenario: Scenario = {
  id: "s7-par3-water-left",
  type: "shot-choice",
  optimalOptionId: "right-centre",
  hole: { par: 3, yards: 170 },
  start: { lie: "tee", distance: 170 },
  situation:
    "Par 3, 170 yards. The pin is front-left, tucked close to a pond that covers the entire left side of the green. The right half of the green is open and large. Where do you aim?",
  options: [
    {
      id: "fire-pin",
      label: "Fire at the front-left pin",
      blurb: "Go straight at the flag â€” water left, bunker right.",
      outcomes: [
        { label: "Stiff â€” 12 feet right of the pin", prob: 0.25, result: { lie: "green", distance: 12 } },
        { label: "Solid â€” 25 feet, green", prob: 0.35, result: { lie: "green", distance: 25 } },
        {
          label: "Pulled left â€” into the pond",
          prob: 0.30,
          penaltyStrokes: 1,
          result: { lie: "rough", distance: 0 },
          dropPosition: { lie: "fairway", distance: 20 },
        },
        { label: "Right bunker â€” 20 yards of sand", prob: 0.10, result: { lie: "sand", distance: 20 } },
      ],
    },
    {
      id: "right-centre",
      label: "Aim right-centre of the green",
      blurb: "Take the water completely out of play. Big target.",
      outcomes: [
        { label: "Solid â€” 25 feet, right of centre", prob: 0.40, result: { lie: "green", distance: 25 } },
        { label: "Conservative â€” 35 feet back", prob: 0.35, result: { lie: "green", distance: 35 } },
        { label: "Right fringe â€” 30 feet", prob: 0.15, result: { lie: "fringe", distance: 30 } },
        { label: "Right rough â€” 20 yards", prob: 0.10, result: { lie: "rough", distance: 20 } },
      ],
    },
    {
      id: "short-safe",
      label: "Short punch to the front of the green area",
      blurb: "Lay up short of the water. Leaves a tricky pitch.",
      outcomes: [
        { label: "Front fringe â€” 45 feet", prob: 0.65, result: { lie: "fringe", distance: 45 } },
        { label: "Short fairway â€” 20 yards out", prob: 0.25, result: { lie: "fairway", distance: 20 } },
        { label: "Left rough â€” 20 yards", prob: 0.10, result: { lie: "rough", distance: 20 } },
      ],
    },
  ],
  teaching:
    "Aiming right-centre is essentially a neutral decision â€” it averages the same strokes as the perfect play. Firing at the water-guarded pin costs 0.29 strokes. Short and safe leaves an awkward pitch and costs 0.18 strokes. On par 3s with water, pick the biggest safe target on the green.",
  difficulty: 1,
  themeTags: ["tucked-pin", "water-carry", "par-3"],
};

assertValidScenario(scenario);
export default scenario;

