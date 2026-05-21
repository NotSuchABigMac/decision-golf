import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// ES ranking: A (green 30ft ~1.98) < B (fringe 40ft ~2.10) < C (rough 2.67yd ~2.15) < D (sand 8.33yd ~2.41)
const scenario: Scenario = {
  id: "s8-greenside-position",
  type: "position-choice",
  optimalOptionId: "pos-a",
  hole: { par: 4, yards: 410 },
  situation:
    "You've missed the green with your approach. From your position just off the green, you're choosing how to chip. Which of these outcomes would you take?",
  options: [
    {
      id: "pos-a",
      label: "30 feet from the pin, on the green",
      blurb: "A bit long but safely on the putting surface.",
      endPosition: { lie: "green", distance: 30, label: "30 ft, green" },
    },
    {
      id: "pos-b",
      label: "40 feet, over the back â€” on the fringe",
      blurb: "Just through the green. Can still putt from fringe.",
      endPosition: { lie: "fringe", distance: 40, label: "40 ft, back fringe" },
    },
    {
      id: "pos-c",
      label: "8 feet from pin â€” but short-sided in the rough",
      blurb: "Tight little chip. Bunker between you and the hole.",
      endPosition: { lie: "rough", distance: 2.67, label: "~8 ft, short-sided rough" },
    },
    {
      id: "pos-d",
      label: "In the front bunker, 25 feet from the pin",
      blurb: "Found the sand.",
      endPosition: { lie: "sand", distance: 8.33, label: "~25 ft, bunker" },
    },
  ],
  teaching:
    "30 feet on the green is the best outcome here. Surprising: the over-the-back fringe (40 ft) is nearly as good as being on the green, and slightly better than 8 feet short-sided. The 8-footer in the rough looks exciting but plays harder than a 30-foot putt. Avoid short-siding yourself even when it costs you proximity.",
  difficulty: 2,
  themeTags: ["short-side", "fringe-vs-rough", "position-value"],
};

assertValidScenario(scenario);
export default scenario;

