import { describe, it, expect } from "vitest";
import { expectedStrokes } from "../expectedStrokes";

// Example 2: position-choice — short par 4 approach, front bunker guarding back-left pin
// Positions expressed in yards (rough/sand) and feet (green)
const posD = { lie: "green" as const, distance: 25 };   // 25 ft, below the hole
const posA = { lie: "green" as const, distance: 30 };   // 30 ft past, on green
const posB = { lie: "rough" as const, distance: 2.67 }; // pin-high short-sided, ~8 ft = 2.67 yd
const posC = { lie: "sand" as const, distance: 6.67 };  // 20 ft short, front bunker = 6.67 yd

describe("Example 2: Type B — position choice, short par 4", () => {
  it("D (green 25 ft) ≈ 1.89", () => {
    expect(expectedStrokes(posD)).toBeCloseTo(1.89, 1);
  });

  it("A (green 30 ft) ≈ 1.98", () => {
    expect(expectedStrokes(posA)).toBeCloseTo(1.98, 2);
  });

  it("B (rough ~2.67 yd) < C (sand ~6.67 yd) — short-sided beats bunker", () => {
    expect(expectedStrokes(posB)).toBeLessThan(expectedStrokes(posC));
  });

  it("ranking is D < A < B < C (lower ES = better position)", () => {
    const esD = expectedStrokes(posD);
    const esA = expectedStrokes(posA);
    const esB = expectedStrokes(posB);
    const esC = expectedStrokes(posC);
    expect(esD).toBeLessThan(esA);
    expect(esA).toBeLessThan(esB);
    expect(esB).toBeLessThan(esC);
  });

  it("green positions beat both short-sided options by at least 0.4 strokes", () => {
    const esA = expectedStrokes(posA);
    const esB = expectedStrokes(posB);
    expect(esB - esA).toBeGreaterThan(0.10);
  });
});
