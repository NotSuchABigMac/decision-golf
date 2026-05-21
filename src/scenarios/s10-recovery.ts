import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// Start: recovery 150yd, ES ≈ 3.84
// punch-out SG ≈ -0.23 (optimal); chip-back SG ≈ -0.50; hero SG ≈ -0.56
const scenario: Scenario = {
  id: "s10-recovery-trees",
  type: "shot-choice",
  optimalOptionId: "punch-out",
  hole: { par: 4, yards: 400 },
  start: { lie: "recovery", distance: 150 },
  situation:
    "You've pulled your drive into the trees. You have 150 yards to the green but branches block a direct line. You can see a gap, but it's tight. The smart play?",
  options: [
    {
      id: "punch-out",
      label: "Punch out sideways to the fairway",
      blurb: "Take your medicine. Leave 160 yards to the green.",
      outcomes: [
        { label: "Clean exit — fairway, 160 yards", prob: 0.85, result: { lie: "fairway", distance: 160 } },
        { label: "Caught a branch — left rough, 170 yards", prob: 0.10, result: { lie: "rough", distance: 170 } },
        { label: "Perfect — fairway, 150 yards", prob: 0.05, result: { lie: "fairway", distance: 150 } },
      ],
    },
    {
      id: "chip-back",
      label: "Chip back to the fairway short",
      blurb: "Ultra safe. Leaves 220 yards. Costs distance.",
      outcomes: [
        { label: "Safe back — fairway, 220 yards", prob: 0.90, result: { lie: "fairway", distance: 220 } },
        { label: "Rough, 220 yards", prob: 0.10, result: { lie: "rough", distance: 220 } },
      ],
    },
    {
      id: "hero-shot",
      label: "Thread the hero shot through the gap",
      blurb: "50% chance you stay in the trees. High ceiling, high floor.",
      outcomes: [
        { label: "Through! Green in regulation, 40 feet", prob: 0.15, result: { lie: "green", distance: 40 } },
        { label: "Rough, 40 yards short of green", prob: 0.20, result: { lie: "rough", distance: 40 } },
        { label: "Still in the trees — recovery, 130 yards", prob: 0.50, result: { lie: "recovery", distance: 130 } },
        {
          label: "Blew right — out of bounds",
          prob: 0.15,
          penaltyStrokes: 1,
          result: { lie: "rough", distance: 0 },
          dropPosition: { lie: "rough", distance: 160 },
        },
      ],
    },
  ],
  teaching:
    "The sideways punch-out saves 0.27 strokes over the chip-back and 0.33 over the hero shot. The hero costs 0.56 strokes on average — the stay-in-trees outcome alone drags the number down badly. When in trouble, take medicine immediately. One bad shot, not two.",
  difficulty: 1,
  themeTags: ["recovery", "big-number-avoidance"],
};

assertValidScenario(scenario);
export default scenario;
