import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// Start: fairway 240yd, ES = 3.45
// Layup-100 SG â‰ˆ -0.42 (optimal); Go for it SG â‰ˆ -0.44; Layup-160 SG â‰ˆ -0.61
const scenario: Scenario = {
  id: "s4-par5-layup-vs-go",
  type: "shot-choice",
  optimalOptionId: "layup-100",
  hole: { par: 5, yards: 530 },
  start: { lie: "fairway", distance: 240 },
  situation:
    "Par 5. You've hit a decent drive and sit in the fairway, 240 yards from the green. A creek crosses the fairway 210 yards ahead â€” you'd need to carry it to go for the green. Lay up or go?",
  options: [
    {
      id: "go-for-it",
      label: "Go for it â€” fairway wood over the creek",
      blurb: "240-yard carry over the creek. High risk, high reward.",
      outcomes: [
        { label: "On the green â€” 45 feet", prob: 0.30, result: { lie: "green", distance: 45 } },
        { label: "On the green â€” 60 feet back", prob: 0.15, result: { lie: "green", distance: 60 } },
        {
          label: "Creek â€” penalty drop at 100 yards",
          prob: 0.40,
          penaltyStrokes: 1,
          result: { lie: "fairway", distance: 0 },
          dropPosition: { lie: "fairway", distance: 100 },
        },
        { label: "Long rough, 40 yards out", prob: 0.15, result: { lie: "rough", distance: 40 } },
      ],
    },
    {
      id: "layup-100",
      label: "Lay up to 100 yards â€” ideal wedge distance",
      blurb: "Controlled layup to your favourite wedge yardage.",
      outcomes: [
        { label: "Perfect layup â€” 100 yards, fairway", prob: 0.75, result: { lie: "fairway", distance: 100 } },
        { label: "Slightly off â€” 100 yards, rough", prob: 0.20, result: { lie: "rough", distance: 100 } },
        { label: "Bunker left â€” 100 yards", prob: 0.05, result: { lie: "sand", distance: 100 } },
      ],
    },
    {
      id: "layup-160",
      label: "Conservative layup to 160 yards",
      blurb: "Short iron from 160 yards. Seems safe.",
      outcomes: [
        { label: "Fairway, 160 yards", prob: 0.80, result: { lie: "fairway", distance: 160 } },
        { label: "Rough, 160 yards", prob: 0.20, result: { lie: "rough", distance: 160 } },
      ],
    },
  ],
  teaching:
    "Laying up to 100 yards is marginally better than going for it when the creek catches 40% of shots. But laying up short to 160 yards costs 0.19 strokes vs the 100-yard target. When you lay up, commit to your best wedge yardage â€” don't leave yourself an awkward in-between distance.",
  difficulty: 2,
  themeTags: ["lay-up-vs-go", "water-carry", "par-5"],
};

assertValidScenario(scenario);
export default scenario;

