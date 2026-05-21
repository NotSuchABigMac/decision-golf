import type { ShotOption, OptionEV, RoundResult, SampledOutcome, Position } from "./types";
import { expectedStrokes } from "./expectedStrokes";

/**
 * Expected total strokes (including the shot taken) for a single option.
 * Formula: E[total | O] = 1 + Σ_i p_i * (penalty_i + ES(endPos_i))
 * where holed outcomes contribute ES = 0.
 */
export function optionEV(option: ShotOption): number {
  if (!option.outcomes || option.outcomes.length === 0) {
    throw new Error(`Option "${option.id}" has no outcomes — cannot compute EV for a position-choice option`);
  }

  const weightedES = option.outcomes.reduce((sum, o) => {
    const penalty = o.penaltyStrokes ?? 0;
    let es: number;
    if (o.holed) {
      es = 0;
    } else {
      const pos: Position = o.dropPosition ?? (o.result as Position);
      es = expectedStrokes(pos);
    }
    return sum + o.prob * (penalty + es);
  }, 0);

  return 1 + weightedES;
}

/**
 * Strokes gained for a single option given start-position expected strokes.
 * SG(O) = ES(start) - E[total | O]
 */
export function sg(startES: number, ev: number): number {
  return startES - ev;
}

/**
 * Compute EV, SG, bestSG, and decisionCost for a chosen option.
 */
export function computeRound(
  options: ShotOption[],
  chosenOptionId: string,
  startES: number
): RoundResult {
  const optionEVs: OptionEV[] = options.map((o) => {
    const ev = optionEV(o);
    return { optionId: o.id, ev, sg: sg(startES, ev) };
  });

  const bestSG = Math.max(...optionEVs.map((o) => o.sg));
  const chosen = optionEVs.find((o) => o.optionId === chosenOptionId);
  if (!chosen) throw new Error(`Option "${chosenOptionId}" not found`);

  return {
    optionEVs,
    bestSG,
    chosenSG: chosen.sg,
    decisionCost: chosen.sg - bestSG,
  };
}

/**
 * Sample one outcome from an option's distribution.
 * @param rng Injectable random number generator (default: Math.random) for testability.
 */
export function sampleOutcome(option: ShotOption, rng: () => number = Math.random): SampledOutcome {
  if (!option.outcomes || option.outcomes.length === 0) {
    throw new Error(`Option "${option.id}" has no outcomes to sample`);
  }

  const roll = rng();
  let cumulative = 0;
  for (const outcome of option.outcomes) {
    cumulative += outcome.prob;
    if (roll < cumulative) {
      return { outcome, optionId: option.id };
    }
  }
  // Floating-point edge: return last outcome
  return { outcome: option.outcomes[option.outcomes.length - 1], optionId: option.id };
}
