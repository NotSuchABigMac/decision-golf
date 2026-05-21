import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// Distances: yards for rough/sand, feet for green
const scenario: Scenario = {
  id: "example-2-short-par4-position",
  type: "position-choice",
  optimalOptionId: "pos-d",
  hole: { par: 4, yards: 320 },
  situation:
    "Short par 4. You've hit a good drive and have a wedge in. The pin is back-left, tucked behind a front bunker. You're about to play your approach â€” where would you rather have your ball end up?",
  options: [
    {
      id: "pos-a",
      label: "30 ft past, on the green",
      blurb: "Middle of the green, flag-high or just past.",
      endPosition: { lie: "green", distance: 30, label: "30 ft, green" },
    },
    {
      id: "pos-b",
      label: "8 ft to pin â€” but short-sided in the rough",
      blurb: "Just over the bunker, in the greenside rough. Bunker between you and the flag.",
      endPosition: { lie: "rough", distance: 2.67, label: "~8 ft, short-sided rough" },
    },
    {
      id: "pos-c",
      label: "Front bunker, 20 ft short of the pin",
      blurb: "In the sand that guards the front of the green.",
      endPosition: { lie: "sand", distance: 6.67, label: "~20 ft, front bunker" },
    },
    {
      id: "pos-d",
      label: "25 ft short, below the hole on the green",
      blurb: "Left the approach a little short but on the green, below the flag.",
      endPosition: { lie: "green", distance: 25, label: "25 ft, green (below hole)" },
    },
  ],
  teaching:
    "Being 25â€“30 ft on the green beats being 8 ft away short-sided. The 8-footer looks tempting, but greenside rough with a bunker between you and the flag averages over 2 expected strokes â€” worse than a 30-foot putt. Closest to the pin is not the goal; lowest expected strokes is.",
  difficulty: 1,
  themeTags: ["short-side", "position-value", "closest-to-pin-fallacy"],
};

assertValidScenario(scenario);

export default scenario;

