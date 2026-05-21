import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// ES ranking: A (fairway 80yd ~2.70) < B (fairway 100yd ~2.80) < C (rough 80yd ~2.91) < D (fairway 160yd ~3.03)
const scenario: Scenario = {
  id: "s9-par5-layup-distance",
  type: "position-choice",
  optimalOptionId: "pos-a",
  hole: { par: 5, yards: 510 },
  situation:
    "Par 5. You're laying up on your second shot. You have plenty of room to choose your yardage. Which lie and distance would you prefer for your third shot?",
  options: [
    {
      id: "pos-a",
      label: "Fairway, 80 yards to the pin",
      blurb: "Good scoring zone. Full lob wedge or gap wedge.",
      endPosition: { lie: "fairway", distance: 80, label: "80 yds, fairway" },
    },
    {
      id: "pos-b",
      label: "Fairway, 100 yards to the pin",
      blurb: "The classic 'wedge distance'. Comfortable full swing.",
      endPosition: { lie: "fairway", distance: 100, label: "100 yds, fairway" },
    },
    {
      id: "pos-c",
      label: "Rough, 80 yards to the pin",
      blurb: "Over-hit slightly â€” 80 yards out but sitting in rough.",
      endPosition: { lie: "rough", distance: 80, label: "80 yds, rough" },
    },
    {
      id: "pos-d",
      label: "Fairway, 160 yards to the pin",
      blurb: "Conservative layup. Leaves a mid-iron third shot.",
      endPosition: { lie: "fairway", distance: 160, label: "160 yds, fairway" },
    },
  ],
  teaching:
    "80 yards in the fairway beats 100 yards in the fairway. Getting closer always helps â€” the '100-yard magic' is a myth. Rough at 80 yards beats a clean 160-yard lie because proximity wins. Don't lay up short: the 160-yard layup costs 0.33 extra strokes vs the 80-yard target.",
  difficulty: 1,
  themeTags: ["lay-up-vs-go", "position-value", "par-5"],
};

assertValidScenario(scenario);
export default scenario;

