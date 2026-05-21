export type Lie = "tee" | "fairway" | "rough" | "sand" | "recovery" | "green" | "fringe";

export interface Position {
  lie: Lie;
  /** yards for non-green lies; feet for green */
  distance: number;
  label?: string;
}

export interface Outcome {
  label: string;
  prob: number;
  result?: Position;
  holed?: boolean;
  penaltyStrokes?: number;
  /** Where play resumes after a penalty (used for ES calculation, not `result`) */
  dropPosition?: Position;
}

export interface ShotOption {
  id: string;
  label: string;
  blurb?: string;
  /** Type A: probability-weighted outcome distribution */
  outcomes?: Outcome[];
  /** Type B: the candidate resting position */
  endPosition?: Position;
}

export interface Scenario {
  id: string;
  type: "shot-choice" | "position-choice";
  hole: { par: number; yards: number };
  start?: Position;
  situation: string;
  windOrConditions?: string;
  imagePrompt?: string;
  options: ShotOption[];
  /** Must match the id of the rank-1 option (highest SG for shot-choice; lowest ES for position-choice) */
  optimalOptionId: string;
  teaching: string;
  difficulty?: 1 | 2 | 3;
  themeTags?: string[];
}

// ── Engine result types ──────────────────────────────────────────────────────

export interface OptionEV {
  optionId: string;
  ev: number;
  sg: number;
}

export interface RoundResult {
  optionEVs: OptionEV[];
  bestSG: number;
  chosenSG: number;
  decisionCost: number;
}

export interface SampledOutcome {
  outcome: Outcome;
  optionId: string;
}
