import type { Scenario } from "../engine/types";
import example1 from "./example1";
import example2 from "./example2";
import s3 from "./s3-par3-club";
import s4 from "./s4-par5-layup";
import s5 from "./s5-approach-position";
import s6 from "./s6-tee-strategy";
import s7 from "./s7-par3-water";
import s8 from "./s8-chip-position";
import s9 from "./s9-layup-distance";
import s10 from "./s10-recovery";
import s11 from "./s11-chip-bunker";
import s12 from "./s12-drive-short-par4";
import s13 from "./s13-par3-ob-right";
import s14 from "./s14-par5-rough-layup";
import s15 from "./s15-approach-wind";
import s16 from "./s16-wedge-distance";
import s17 from "./s17-fringe-vs-green";
import s18 from "./s18-bunker-avoidance";
import s19 from "./s19-par5-attack";
import s20 from "./s20-par3-long";
import s21 from "./s21-driver-vs-3wood";

/** All scenarios in the library */
export const ALL_SCENARIOS: Scenario[] = [
  example1, example2,
  s3, s4, s5, s6, s7, s8, s9,
  s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21,
];

/**
 * Hand-curated front nine: 3 difficulty-1, 4 difficulty-2, 2 difficulty-3.
 * Shot/position: 6 shot-choice, 3 position-choice.
 * Ordered to ramp from easy (hole 1) to close-call (hole 9).
 */
export const FEATURED_ROUND: Scenario[] = [
  example2,  // hole 1: d1, position — closest-to-pin intro
  s3,        // hole 2: d1, shot — club selection par 3
  s10,       // hole 3: d1, shot — punch out from trees
  s16,       // hole 4: d1, position — wedge distance
  example1,  // hole 5: d2, shot — the flagship tucked-pin/water scenario
  s13,       // hole 6: d2, shot — par 3 with OB right
  s19,       // hole 7: d2, shot — par 5 third shot attack
  s18,       // hole 8: d2, position — fairway bunker avoidance
  s21,       // hole 9: d3, shot — driver vs 3-wood, the close-call finale
];
