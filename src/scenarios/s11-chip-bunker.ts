import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// Start: rough 15yd (greenside), ES ≈ 2.44
// bump-run SG ≈ -0.48 (optimal, barely); over-bunker SG ≈ -0.56; safe-long SG ≈ -0.63
// Difficulty 3: gap between 1st and 2nd is ~0.08
const scenario: Scenario = {
  id: "s11-chip-over-around-bunker",
  type: "shot-choice",
  optimalOptionId: "bump-run",
  hole: { par: 4, yards: 390 },
  start: { lie: "rough", distance: 15 },
  situation:
    "You've missed the green short-right. You're in the rough about 15 yards from the flag. A greenside bunker sits between you and the pin. You could go over it with a lob wedge, bump-and-run around it, or play safe to the middle of the green.",
  options: [
    {
      id: "over-bunker",
      label: "Lob wedge over the bunker at the flag",
      blurb: "High, soft shot over the sand. 30% lands in the bunker.",
      outcomes: [
        { label: "Stone dead — 10 feet!", prob: 0.30, result: { lie: "green", distance: 10 } },
        { label: "Caught the green — 25 feet", prob: 0.25, result: { lie: "green", distance: 25 } },
        { label: "Into the bunker", prob: 0.30, result: { lie: "sand", distance: 15 } },
        { label: "Over the green — 35 feet", prob: 0.15, result: { lie: "green", distance: 35 } },
      ],
    },
    {
      id: "bump-run",
      label: "Bump-and-run around the bunker",
      blurb: "Use the slope to feed the ball around the left edge of the sand.",
      outcomes: [
        { label: "Perfect — 20 feet past, putting", prob: 0.40, result: { lie: "green", distance: 20 } },
        { label: "Solid — 30 feet", prob: 0.35, result: { lie: "green", distance: 30 } },
        { label: "Left fringe — 25 feet", prob: 0.20, result: { lie: "fringe", distance: 25 } },
        { label: "Came up in rough — 10 yards", prob: 0.05, result: { lie: "rough", distance: 10 } },
      ],
    },
    {
      id: "safe-long",
      label: "Play safe to the middle of the green",
      blurb: "Big swing to the fat part. Long putt but no bunker risk.",
      outcomes: [
        { label: "Middle — 40 feet", prob: 0.70, result: { lie: "green", distance: 40 } },
        { label: "Back of green — 45 feet", prob: 0.20, result: { lie: "green", distance: 45 } },
        { label: "Back fringe — 40 feet", prob: 0.10, result: { lie: "fringe", distance: 40 } },
      ],
    },
  ],
  teaching:
    "The bump-and-run edges the lob wedge by just 0.08 strokes — this is a genuine close call. What makes it the call: the 30% bunker rate on the lob wedge is expensive at this distance. Playing safe to the fat green costs 0.15 strokes more than going around. When the route exists, use the ground.",
  difficulty: 3,
  themeTags: ["short-side", "fringe-vs-rough"],
};

assertValidScenario(scenario);
export default scenario;
