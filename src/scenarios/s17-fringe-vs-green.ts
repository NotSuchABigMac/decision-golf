import type { Scenario } from "../engine/types";
import { assertValidScenario } from "../engine/validation";

// ES ranking: A (green 25ft ~1.89) < B (fringe 20ft ~1.95) < D (green 40ft ~2.06) < C (rough 5yd ~2.15)
// Gap between A and B: ~0.06 — difficulty 3
const scenario: Scenario = {
  id: "s17-fringe-vs-green-close",
  type: "position-choice",
  optimalOptionId: "pos-a",
  hole: { par: 4, yards: 365 },
  situation:
    "You're playing a short approach. The green is elevated with a collar of fringe around it. Which outcome would you prefer?",
  options: [
    {
      id: "pos-a",
      label: "On the green — 25 feet from the pin",
      blurb: "Straight up the slope, on the putting surface.",
      endPosition: { lie: "green", distance: 25, label: "25 ft, on green" },
    },
    {
      id: "pos-b",
      label: "On the fringe — 20 feet from the pin",
      blurb: "Closer, but on the collar. You can still putt from here.",
      endPosition: { lie: "fringe", distance: 20, label: "20 ft, fringe" },
    },
    {
      id: "pos-c",
      label: "Greenside rough — 8 feet from the pin",
      blurb: "Very close, but in the thick collar grass.",
      endPosition: { lie: "rough", distance: 2.67, label: "~8 ft, collar rough" },
    },
    {
      id: "pos-d",
      label: "On the green — 40 feet from the pin",
      blurb: "Safely on the putting surface, but a long way from the flag.",
      endPosition: { lie: "green", distance: 40, label: "40 ft, on green" },
    },
  ],
  teaching:
    "25 feet on the green barely beats 20 feet on the fringe — about 0.06 strokes. The fringe adds noise that putting surface doesn't. More interesting: both the 25-footer on the green and the 20-footer on the fringe beat being 8 feet away in the rough. Proximity is only valuable on the right surface.",
  difficulty: 3,
  themeTags: ["fringe-vs-rough", "position-value", "closest-to-pin-fallacy"],
};

assertValidScenario(scenario);
export default scenario;
