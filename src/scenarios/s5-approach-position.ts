import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// ES ranking: B (green 15ft ~1.70) < A (green 30ft ~1.98) < C (rough 5yd ~2.15) < D (sand 7yd ~2.39)
const scenario: Scenario = {
  id: "s5-approach-position",
  type: "position-choice",
  optimalOptionId: "pos-b",
  hole: { par: 4, yards: 385 },
  situation:
    "You're playing a medium-length approach to a green. The pin is front-right. A bunker guards the right side. You have a wedge in â€” where would you prefer your ball to end up?",
  options: [
    {
      id: "pos-a",
      label: "30 feet left of the pin, on the green",
      blurb: "Safe side, straight putt from left.",
      endPosition: { lie: "green", distance: 30, label: "30 ft, safe side" },
    },
    {
      id: "pos-b",
      label: "15 feet from the pin, on the green",
      blurb: "Good shot â€” inside the pin, straight putt.",
      endPosition: { lie: "green", distance: 15, label: "15 ft, green" },
    },
    {
      id: "pos-c",
      label: "Short-sided rough, 8 feet from the pin",
      blurb: "Just missed right â€” tight chip over the bunker.",
      endPosition: { lie: "rough", distance: 2.67, label: "~8 ft, short-sided rough" },
    },
    {
      id: "pos-d",
      label: "Right bunker, 20 feet from the pin",
      blurb: "In the sand that guards the front-right.",
      endPosition: { lie: "sand", distance: 6.67, label: "~20 ft, bunker" },
    },
  ],
  teaching:
    "The 15-footer on the green is best. The 30-footer on the safe side beats short-sided rough (8 ft) and the bunker (20 ft). Close to the pin is only valuable when you're on the green â€” short-siding yourself or finding the bunker erases all that proximity.",
  difficulty: 1,
  themeTags: ["short-side", "position-value"],
};

assertValidScenario(scenario);
export default scenario;

