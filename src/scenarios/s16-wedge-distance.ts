import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// ES ranking: A (fairway 80yd ~2.70) < B (fairway 100yd ~2.80) < C (rough 80yd ~2.91) < D (fairway 150yd ~3.00)
const scenario: Scenario = {
  id: "s16-wedge-distance-position",
  type: "position-choice",
  optimalOptionId: "pos-a",
  hole: { par: 4, yards: 380 },
  situation:
    "After your tee shot on a par 4, you're choosing how to play your approach lie. You have room to lay back to different distances. Which position would you prefer for your approach shot to the green?",
  options: [
    {
      id: "pos-a",
      label: "Fairway, 80 yards to the pin",
      blurb: "Inside your favourite wedge distance. Full lob or gap wedge.",
      endPosition: { lie: "fairway", distance: 80, label: "80 yds, fairway" },
    },
    {
      id: "pos-b",
      label: "Fairway, 100 yards — the 'magic' number",
      blurb: "Classic full-wedge distance. Comfortable for many.",
      endPosition: { lie: "fairway", distance: 100, label: "100 yds, fairway" },
    },
    {
      id: "pos-c",
      label: "Rough, 80 yards — overshot the fairway",
      blurb: "Closer but lying in the rough.",
      endPosition: { lie: "rough", distance: 80, label: "80 yds, rough" },
    },
    {
      id: "pos-d",
      label: "Fairway, 150 yards — safe but too far back",
      blurb: "Conservative position. Mid-iron into the green.",
      endPosition: { lie: "fairway", distance: 150, label: "150 yds, fairway" },
    },
  ],
  teaching:
    "80 yards in the fairway beats 100 yards in the fairway — and the gap matters more than you think. Proximity always wins, all else being equal. The '100-yard magic distance' is a myth; your expected strokes keep improving as you get closer. Rough at 80 yards beats fairway at 150 yards.",
  difficulty: 1,
  themeTags: ["wedge-distance", "position-value"],
};

assertValidScenario(scenario);
export default scenario;
