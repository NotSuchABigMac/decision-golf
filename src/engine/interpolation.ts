import type { AnchorPoint } from "./baseline";

/**
 * Monotone piecewise-linear interpolation over sorted anchor points.
 * Clamps to nearest anchor value outside the range (no extrapolation).
 */
export function interpolate(anchors: AnchorPoint[], distance: number): number {
  if (anchors.length === 0) throw new Error("Anchor table is empty");

  const sorted = [...anchors].sort((a, b) => a.distance - b.distance);

  if (distance <= sorted[0].distance) return sorted[0].expectedStrokes;
  if (distance >= sorted[sorted.length - 1].distance) return sorted[sorted.length - 1].expectedStrokes;

  for (let i = 0; i < sorted.length - 1; i++) {
    const lo = sorted[i];
    const hi = sorted[i + 1];
    if (distance >= lo.distance && distance <= hi.distance) {
      const t = (distance - lo.distance) / (hi.distance - lo.distance);
      return lo.expectedStrokes + t * (hi.expectedStrokes - lo.expectedStrokes);
    }
  }

  // Unreachable given the bounds checks above
  return sorted[sorted.length - 1].expectedStrokes;
}
