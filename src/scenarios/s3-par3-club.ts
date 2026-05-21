import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// Start: tee 155yd, ES â‰ˆ 3.03
// 6-iron SG â‰ˆ +0.08 (optimal); 7-iron SG â‰ˆ -0.15; swing-hard SG â‰ˆ -0.39
const scenario: Scenario = {
  id: "s3-par3-club-selection",
  type: "shot-choice",
  optimalOptionId: "six-iron",
  hole: { par: 3, yards: 155 },
  start: { lie: "tee", distance: 155 },
  situation:
    "Par 3, 155 yards to a centre pin. Your 7-iron typically goes 155 yards in calm conditions. Light breeze into your face today. The green is open in front; bunkers guard the right side.",
  windOrConditions: "Slight headwind â€” plays about 5 yards longer.",
  options: [
    {
      id: "seven-iron",
      label: "7-iron â€” your normal 155-yard club",
      blurb: "Hit your stock shot. You might just make it.",
      outcomes: [
        { label: "Solid â€” just found the green, 30 feet", prob: 0.30, result: { lie: "green", distance: 30 } },
        { label: "Caught a bit thin â€” 45 feet back", prob: 0.35, result: { lie: "green", distance: 45 } },
        { label: "Came up short â€” front fairway, 20 yards", prob: 0.25, result: { lie: "fairway", distance: 20 } },
        { label: "Pushed right â€” front bunker", prob: 0.10, result: { lie: "sand", distance: 15 } },
      ],
    },
    {
      id: "six-iron",
      label: "6-iron â€” one extra club",
      blurb: "Smooth 6-iron, full swing. Comfortably gets there.",
      outcomes: [
        { label: "Pure strike â€” 20 feet, flag-high", prob: 0.50, result: { lie: "green", distance: 20 } },
        { label: "Solid â€” 35 feet back of green", prob: 0.30, result: { lie: "green", distance: 35 } },
        { label: "Slightly over â€” back fringe, 40 feet", prob: 0.15, result: { lie: "fringe", distance: 40 } },
        { label: "Overcooked â€” long rough", prob: 0.05, result: { lie: "rough", distance: 20 } },
      ],
    },
    {
      id: "swing-hard",
      label: "7-iron, swing harder to force the distance",
      blurb: "Max-effort swing with your 7-iron. Tends to go sideways.",
      outcomes: [
        { label: "Flushed it â€” 15 feet!", prob: 0.20, result: { lie: "green", distance: 15 } },
        { label: "Long bunker right", prob: 0.20, result: { lie: "sand", distance: 20 } },
        { label: "Right rough â€” 25 yards out", prob: 0.40, result: { lie: "rough", distance: 25 } },
        { label: "Left rough â€” 20 yards out", prob: 0.20, result: { lie: "rough", distance: 20 } },
      ],
    },
  ],
  teaching:
    "Taking one extra club saves 0.23 strokes vs hitting the 7-iron, and 0.47 strokes vs swinging it harder. Into a headwind, you almost always need more club than you think. Swinging harder is never the answer â€” it trades accuracy for distance you won't gain.",
  difficulty: 1,
  themeTags: ["club-selection", "par-3"],
};

assertValidScenario(scenario);
export default scenario;

