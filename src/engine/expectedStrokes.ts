import type { Position } from "./types";
import { getLongGameAnchors, getPuttingAnchors, getFringeAnchors } from "./baseline";
import { interpolate } from "./interpolation";

/**
 * Expected strokes to hole out from a given position.
 * - green: putting table, distance in feet
 * - fringe: fringe table, distance in feet (slightly above green)
 * - all other lies: long-game table, distance in yards
 */
export function expectedStrokes(pos: Position): number {
  if (pos.lie === "green") return interpolate(getPuttingAnchors(), pos.distance);
  if (pos.lie === "fringe") return interpolate(getFringeAnchors(), pos.distance);
  return interpolate(getLongGameAnchors(pos.lie), pos.distance);
}
