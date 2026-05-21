import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// Tee shot positions on a par 4 with a fairway bunker at 130yd from the green
// ES: D (fairway 100yd ~2.80) < A (fairway 130yd ~2.92) < C (fairway 160yd ~3.03) < B (sand 130yd ~3.33)
const scenario: Scenario = {
  id: "s18-fairway-bunker-avoidance",
  type: "position-choice",
  optimalOptionId: "pos-d",
  hole: { par: 4, yards: 420 },
  situation:
    "Par 4, 420 yards. A fairway bunker sits at 130 yards from the green on the right side. You're deciding how to play your tee shot. Which position would you prefer after the drive?",
  options: [
    {
      id: "pos-a",
      label: "Fairway, 130 yards from the green",
      blurb: "Right at the bunker's yardage, but on the left side of the fairway.",
      endPosition: { lie: "fairway", distance: 130, label: "130 yds, fairway" },
    },
    {
      id: "pos-b",
      label: "In the fairway bunker, 130 yards out",
      blurb: "Caught the sand — same yardage but from the bunker.",
      endPosition: { lie: "sand", distance: 130, label: "130 yds, fairway bunker" },
    },
    {
      id: "pos-c",
      label: "Fairway, 160 yards out — short of the bunker",
      blurb: "Conservative drive, didn't reach the bunker yardage.",
      endPosition: { lie: "fairway", distance: 160, label: "160 yds, fairway" },
    },
    {
      id: "pos-d",
      label: "Fairway, 100 yards — carried past the bunker",
      blurb: "Drove through the bunker zone. Short wedge in.",
      endPosition: { lie: "fairway", distance: 100, label: "100 yds, fairway" },
    },
  ],
  teaching:
    "Carrying the bunker to 100 yards is the best outcome by a meaningful margin. Even the fairway at 130 yards (same yardage, no sand) beats the bunker by 0.41 strokes. The 160-yard lay-up costs 0.23 strokes vs reaching 130 yards. Bunkers are expensive — design your tee shot to either carry them or lay up well short.",
  difficulty: 2,
  themeTags: ["tee-shot-strategy", "position-value", "wedge-distance"],
};

assertValidScenario(scenario);
export default scenario;
