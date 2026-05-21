import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// Start: tee 380yd, ES â‰ˆ 3.93
// Driver safe SG â‰ˆ -0.16 (optimal); 3-wood SG â‰ˆ -0.30; Driver aggressive SG â‰ˆ -0.84
const scenario: Scenario = {
  id: "s6-tee-strategy-ob",
  type: "shot-choice",
  optimalOptionId: "driver-safe",
  hole: { par: 4, yards: 380 },
  start: { lie: "tee", distance: 380 },
  situation:
    "Tight par 4, 380 yards. OB stakes run down the right side the whole hole. The fairway is generous on the left. Most players reach for the 3-wood here â€” but is that right?",
  options: [
    {
      id: "driver-safe",
      label: "Driver, aimed at the left-centre of the fairway",
      blurb: "Full driver, aimed well away from OB. Takes OB out of play.",
      outcomes: [
        { label: "Down the middle â€” 160 yards remaining", prob: 0.65, result: { lie: "fairway", distance: 160 } },
        { label: "Left rough â€” 150 yards remaining", prob: 0.20, result: { lie: "rough", distance: 150 } },
        { label: "Left rough â€” 170 yards remaining", prob: 0.10, result: { lie: "rough", distance: 170 } },
        { label: "Perfect â€” fairway, 140 yards", prob: 0.05, result: { lie: "fairway", distance: 140 } },
      ],
    },
    {
      id: "driver-corner",
      label: "Driver, cutting the corner over OB stakes",
      blurb: "Aggressive line to shorten the hole â€” 30% of shots go OB.",
      outcomes: [
        { label: "Thread the needle â€” fairway, 130 yards", prob: 0.40, result: { lie: "fairway", distance: 130 } },
        { label: "Right rough â€” 140 yards", prob: 0.20, result: { lie: "rough", distance: 140 } },
        {
          label: "Out of bounds right â€” stroke and distance",
          prob: 0.35,
          penaltyStrokes: 1,
          result: { lie: "rough", distance: 0 },
          dropPosition: { lie: "rough", distance: 360 },
        },
        { label: "Trees left â€” rough, 200 yards", prob: 0.05, result: { lie: "rough", distance: 200 } },
      ],
    },
    {
      id: "three-wood",
      label: "3-wood â€” play it safe with less club",
      blurb: "Drop down to 3-wood. Sacrifices 40 yards of distance.",
      outcomes: [
        { label: "Solid â€” fairway, 200 yards remaining", prob: 0.70, result: { lie: "fairway", distance: 200 } },
        { label: "Right rough â€” 200 yards", prob: 0.20, result: { lie: "rough", distance: 200 } },
        { label: "Fairway â€” 190 yards", prob: 0.10, result: { lie: "fairway", distance: 190 } },
      ],
    },
  ],
  teaching:
    "The safe driver beats the 3-wood by 0.14 strokes â€” you need the distance. The corner-cutting line is catastrophic: 0.68 strokes worse than the safe driver. Aim your driver away from OB and swing freely. Club down only when it genuinely removes a hazard, not as a fear response.",
  difficulty: 2,
  themeTags: ["tee-shot-strategy", "ob-avoidance", "club-selection"],
};

assertValidScenario(scenario);
export default scenario;

