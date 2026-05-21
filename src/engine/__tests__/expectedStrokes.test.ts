import { describe, it, expect } from "vitest";
import { expectedStrokes } from "../expectedStrokes";

describe("expectedStrokes", () => {
  it("returns 0 for holed (green, 0 ft)", () => {
    expect(expectedStrokes({ lie: "green", distance: 0 })).toBe(0);
  });

  it("green at 8 ft → ~1.50 (exact anchor)", () => {
    expect(expectedStrokes({ lie: "green", distance: 8 })).toBeCloseTo(1.50, 2);
  });

  it("green at 30 ft → ~1.98 (exact anchor)", () => {
    expect(expectedStrokes({ lie: "green", distance: 30 })).toBeCloseTo(1.98, 2);
  });

  it("green at 50 ft → ~2.14 (exact anchor)", () => {
    expect(expectedStrokes({ lie: "green", distance: 50 })).toBeCloseTo(2.14, 2);
  });

  it("fairway at 165 yd → ~3.05 (interpolated, Example 1 start)", () => {
    expect(expectedStrokes({ lie: "fairway", distance: 165 })).toBeCloseTo(3.05, 1);
  });

  it("fairway at 75 yd → plausible (drop position in Example 1 Option 1 penalty)", () => {
    const es = expectedStrokes({ lie: "fairway", distance: 75 });
    expect(es).toBeGreaterThan(2.40); // min anchor at 20 yd
    expect(es).toBeLessThan(2.80);   // 100 yd anchor
  });

  it("sand at 20 yd → ~2.53 (exact anchor, greenside short-game sanity check)", () => {
    expect(expectedStrokes({ lie: "sand", distance: 20 })).toBeCloseTo(2.53, 2);
  });

  it("fringe at 30 ft → ~2.05 (exact anchor)", () => {
    expect(expectedStrokes({ lie: "fringe", distance: 30 })).toBeCloseTo(2.05, 2);
  });

  it("fringe at 30 ft is higher than green at 30 ft", () => {
    const fringe = expectedStrokes({ lie: "fringe", distance: 30 });
    const green = expectedStrokes({ lie: "green", distance: 30 });
    expect(fringe).toBeGreaterThan(green);
  });

  it("clamps below minimum anchor for tee (< 100 yd)", () => {
    // Tee anchors start at 100 yd; clamping should return the 100 yd value
    const at100 = expectedStrokes({ lie: "tee", distance: 100 });
    const at50 = expectedStrokes({ lie: "tee", distance: 50 });
    expect(at50).toBe(at100);
  });

  it("clamps above maximum anchor for fairway (> 540 yd)", () => {
    const at540 = expectedStrokes({ lie: "fairway", distance: 540 });
    const at600 = expectedStrokes({ lie: "fairway", distance: 600 });
    expect(at600).toBe(at540);
  });
});
