# Scenario Authoring Guide

Scenarios live in `src/scenarios/`. Add one file per scenario, import it in `src/scenarios/index.ts`, and the engine computes all SG/ES values at runtime. No hardcoded numbers in scenario files — only distributions.

---

## Quick-start checklist

- [ ] Copy `src/scenarios/example1.ts` (shot-choice) or `example2.ts` (position-choice) as a template
- [ ] Fill in `id`, `type`, `hole`, `start` (shot-choice only), `situation`, `options`, `teaching`, `optimalOptionId`
- [ ] Probabilities in each `outcomes` array sum to 1.0 ± 0.001 (validation throws at module load)
- [ ] Run `npm test` — the integrity test checks ordering and gap
- [ ] Import and add to `ALL_SCENARIOS` in `src/scenarios/index.ts`

---

## Distance units — the most common bug

| Lie | Unit |
|---|---|
| `tee`, `fairway`, `rough`, `sand`, `recovery` | **yards** |
| `green`, `fringe` | **feet** |

State this rule in code comments whenever you use non-obvious distances. Example: `distance: 2.67` for a rough position that is "8 feet from the pin" (8 ft ÷ 3 = 2.67 yd).

---

## The `Lie` enum

```
"tee" | "fairway" | "rough" | "sand" | "recovery" | "green" | "fringe"
```

No `bunker`, `collar`, `tee-box`, or `fairway-bunker`. A fairway bunker is `sand`. Fringe/collar is `fringe`.

---

## Baseline anchor ranges

The engine interpolates between anchors and **clamps** outside the range.

| Lie | Min distance | Max distance |
|---|---|---|
| tee | 100 yd | 540 yd |
| fairway | 20 yd | 540 yd |
| rough | 5 yd | 540 yd |
| sand | 5 yd | 540 yd |
| recovery | 100 yd | 540 yd |
| green | 0 ft | 90 ft |
| fringe | 0 ft | 90 ft |

If a position is outside range it clamps to the nearest anchor. For greenside rough at ~8 ft (2.67 yd), use `rough, distance: 2.67` — it will use the 5-yd anchor value (ES ≈ 2.15).

---

## Shot-choice scenarios (Type A)

```ts
{
  id: "my-scenario",
  type: "shot-choice",
  hole: { par: 4, yards: 400 },
  start: { lie: "fairway", distance: 165 },   // sets the SG baseline
  situation: "Narrative description...",
  optimalOptionId: "opt-centre",               // must match rank-1 option
  options: [
    {
      id: "opt-centre",
      label: "Aim centre of green",
      blurb: "One-liner of intent (optional)",
      outcomes: [
        { label: "Pure — 20 feet", prob: 0.50, result: { lie: "green", distance: 20 } },
        { label: "Long bunker",    prob: 0.10, result: { lie: "sand", distance: 20 } },
        // ... probabilities must sum to 1.0
      ],
    },
    // ...
  ],
  teaching: "The stat-backed lesson, phrased in SG terms.",
}
```

### Penalty outcomes

Water, OB, or any stroke-and-distance penalty:

```ts
{
  label: "Into the water",
  prob: 0.25,
  penaltyStrokes: 1,
  result: { lie: "rough", distance: 0 },        // splash point — engine ignores for ES
  dropPosition: { lie: "fairway", distance: 75 }, // where play resumes — engine uses this
}
```

`result` and `dropPosition` are **both required** when `penaltyStrokes` is set. The engine uses `dropPosition` for the ES calculation; `result` is shown on the dramatic reveal.

### Holed outcomes

```ts
{ label: "In the jar!", prob: 0.05, holed: true }
```

No `result` needed. The engine treats this as ES = 0.

---

## Position-choice scenarios (Type B)

```ts
{
  id: "my-pos-scenario",
  type: "position-choice",
  hole: { par: 4, yards: 380 },
  situation: "Where would you rather be?",
  optimalOptionId: "pos-a",                     // must be rank-1 (lowest ES)
  options: [
    {
      id: "pos-a",
      label: "30 ft on the green",
      blurb: "Safe side, straight putt.",
      endPosition: { lie: "green", distance: 30, label: "30 ft, green" },
    },
    // ...
  ],
  teaching: "The lesson.",
}
```

No `start` or `outcomes` needed. The engine computes `expectedStrokes(endPosition)` for each option and ranks them.

---

## Scenario header convention

Put a comment block at the top of each file with pre-computed anchor values so you can sanity-check by hand:

```ts
// Start: fairway 165yd, ES ≈ 3.05
// opt-centre SG ≈ -0.02 (optimal)
// opt-fire   SG ≈ -0.39
// opt-bail   SG ≈ -0.28
```

If the engine disagrees by more than ±0.05, check your distribution sums and distances first.

---

## Theme tags

Tags from `src/components/ResultsScreen.tsx` that get pretty-printed in the weakness report:

| Tag | Displayed as |
|---|---|
| `tucked-pin` | "attacking tucked pins" |
| `water-carry` | "water carries" |
| `club-selection` | "club selection" |
| `short-side` | "short-siding yourself" |
| `position-value` | "position value" |
| `lay-up-vs-go` | "lay-up decisions" |
| `tee-shot-strategy` | "tee shot strategy" |
| `ob-avoidance` | "avoiding out of bounds" |
| `par-3` | "par 3 strategy" |
| `par-5` | "par 5 strategy" |
| `fringe-vs-rough` | "fringe vs rough choices" |
| `closest-to-pin-fallacy` | "over-valuing proximity to pin" |
| `recovery` | "recovery shots" |
| `wedge-distance` | "wedge distance selection" |

Tags not in this map render raw (camelCase). Add new tags to the map in `ResultsScreen.tsx`.

---

## Difficulty guidelines

| Level | SG gap (best to worst) | Meaning |
|---|---|---|
| 1 | > 0.25 | Clear right answer; good for intro holes |
| 2 | 0.10 – 0.25 | Requires thought; typical course management |
| 3 | < 0.10 | Close call; advanced decision-making |

---

## Switching baselines

The active baseline is set in `src/config.ts`. To use the mid-handicap baseline:

```ts
// src/config.ts
import { MID_HANDICAP_BASELINE } from "./engine/baseline";
export const ACTIVE_BASELINE = MID_HANDICAP_BASELINE;
```

The start screen shows the active baseline label automatically.

**Warning**: different baselines can flip the optimal option. Always re-run `npm test` after switching baselines.

---

## Validation

`assertValidScenario(scenario)` runs at module load — any bad scenario crashes the app immediately with a clear message. The integrity test (`src/engine/__tests__/scenarios-integrity.test.ts`) also checks:

- All scenarios validate
- `optimalOptionId` matches the engine's rank-1 option
- SG/ES gap ≥ 0.05 (no flat scenario with no lesson)
