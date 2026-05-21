import type { Outcome, Scenario } from "./types";

const PROB_SUM_TOLERANCE = 1e-3;

export interface ValidationError {
  message: string;
  optionId?: string;
  scenarioId?: string;
}

function validateOutcomes(outcomes: Outcome[], optionId: string, scenarioId: string): ValidationError[] {
  const errors: ValidationError[] = [];
  const sum = outcomes.reduce((acc, o) => acc + o.prob, 0);
  if (Math.abs(sum - 1.0) > PROB_SUM_TOLERANCE) {
    errors.push({
      message: `Outcome probabilities sum to ${sum.toFixed(4)}, expected ~1.0`,
      optionId,
      scenarioId,
    });
  }
  for (const o of outcomes) {
    if (o.penaltyStrokes !== undefined && o.dropPosition === undefined) {
      errors.push({
        message: `Outcome "${o.label}" has penaltyStrokes but no dropPosition`,
        optionId,
        scenarioId,
      });
    }
    if (!o.holed && !o.result && !o.dropPosition) {
      errors.push({
        message: `Outcome "${o.label}" has no result, holed, or dropPosition`,
        optionId,
        scenarioId,
      });
    }
  }
  return errors;
}

export function validateScenario(scenario: Scenario): ValidationError[] {
  const errors: ValidationError[] = [];

  if (scenario.type === "shot-choice") {
    if (!scenario.start) {
      errors.push({ message: "shot-choice scenario requires a start position", scenarioId: scenario.id });
    }
    for (const option of scenario.options) {
      if (!option.outcomes || option.outcomes.length === 0) {
        errors.push({ message: `Option "${option.id}" has no outcomes`, optionId: option.id, scenarioId: scenario.id });
        continue;
      }
      errors.push(...validateOutcomes(option.outcomes, option.id, scenario.id));
    }
  }

  if (scenario.type === "position-choice") {
    for (const option of scenario.options) {
      if (!option.endPosition) {
        errors.push({ message: `Option "${option.id}" has no endPosition`, optionId: option.id, scenarioId: scenario.id });
      }
    }
  }

  return errors;
}

export function assertValidScenario(scenario: Scenario): void {
  const errors = validateScenario(scenario);
  if (errors.length > 0) {
    const messages = errors.map(e => `  [${e.scenarioId ?? "?"}/${e.optionId ?? "?"}] ${e.message}`).join("\n");
    throw new Error(`Scenario validation failed:\n${messages}`);
  }
}
