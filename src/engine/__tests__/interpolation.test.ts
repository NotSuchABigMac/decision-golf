import { describe, it, expect } from "vitest";
import { interpolate } from "../interpolation";
import { getPuttingAnchors, getLongGameAnchors } from "../baseline";

describe("interpolation", () => {
  it("returns exact anchor value at known points", () => {
    const anchors = [
      { distance: 0, expectedStrokes: 0 },
      { distance: 10, expectedStrokes: 1 },
      { distance: 20, expectedStrokes: 3 },
    ];
    expect(interpolate(anchors, 0)).toBe(0);
    expect(interpolate(anchors, 10)).toBe(1);
    expect(interpolate(anchors, 20)).toBe(3);
  });

  it("interpolates linearly between anchors", () => {
    const anchors = [
      { distance: 0, expectedStrokes: 0 },
      { distance: 10, expectedStrokes: 2 },
    ];
    expect(interpolate(anchors, 5)).toBeCloseTo(1.0, 5);
  });

  it("clamps below minimum anchor", () => {
    const anchors = [
      { distance: 10, expectedStrokes: 1.5 },
      { distance: 20, expectedStrokes: 2.5 },
    ];
    expect(interpolate(anchors, 0)).toBe(1.5);
    expect(interpolate(anchors, 5)).toBe(1.5);
  });

  it("clamps above maximum anchor", () => {
    const anchors = [
      { distance: 10, expectedStrokes: 1.5 },
      { distance: 20, expectedStrokes: 2.5 },
    ];
    expect(interpolate(anchors, 100)).toBe(2.5);
  });

  it("handles unsorted anchors (putting table has 33 before 30)", () => {
    // The published table lists distance 33 before 30, which would break naive interpolation
    const unsortedAnchors = [
      { distance: 10, expectedStrokes: 1.61 },
      { distance: 33, expectedStrokes: 2.00 },
      { distance: 30, expectedStrokes: 1.98 },
      { distance: 50, expectedStrokes: 2.14 },
    ];
    // At 25 ft, should interpolate between 10 and 30 (sorted), not produce nonsense
    const result = interpolate(unsortedAnchors, 25);
    expect(result).toBeGreaterThan(1.61);
    expect(result).toBeLessThan(1.98);
  });

  it("putting table: ES at 25 ft is between 10 ft and 30 ft anchors", () => {
    const result = interpolate(getPuttingAnchors(), 25);
    expect(result).toBeGreaterThan(1.61); // 10 ft
    expect(result).toBeLessThan(1.98);   // 30 ft
    expect(result).toBeCloseTo(1.89, 1); // approximate expected per Example 2
  });

  it("fairway long-game: ES at 165 yd is plausibly between 100 and 200 anchors", () => {
    const anchors = getLongGameAnchors("fairway");
    const result = interpolate(anchors, 165);
    expect(result).toBeGreaterThan(2.80); // 100 yd
    expect(result).toBeLessThan(3.19);    // 200 yd
    expect(result).toBeCloseTo(3.05, 1);
  });
});
