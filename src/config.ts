import { PGA_TOUR_BASELINE, MID_HANDICAP_BASELINE, setBaseline } from "./engine/baseline";

// Switch to MID_HANDICAP_BASELINE here to use the amateur baseline.
// Re-run `npm test` after switching to verify all scenarios still rank correctly.
export const ACTIVE_BASELINE = PGA_TOUR_BASELINE;

// Apply at module load — imported by main.tsx before any scenario files
setBaseline(ACTIVE_BASELINE);

export { PGA_TOUR_BASELINE, MID_HANDICAP_BASELINE };
