import { useState } from "react";
import type { RoundResult, SampledOutcome } from "./engine/types";
import { expectedStrokes } from "./engine/expectedStrokes";
import { computeRound, sampleOutcome } from "./engine/sg";
import {
  createRound, recordShotChoice, recordPositionChoice, summariseRound,
} from "./engine/round";
import type { Round, RoundSummary } from "./engine/round";
import { FEATURED_ROUND } from "./scenarios/index";
import { StartScreen } from "./components/StartScreen";
import { ScenarioCard } from "./components/ScenarioCard";
import { OutcomeReveal } from "./components/OutcomeReveal";
import { SGBreakdown } from "./components/SGBreakdown";
import { PositionChoiceCard } from "./components/PositionChoiceCard";
import { PositionBreakdown } from "./components/PositionBreakdown";
import { Scorecard } from "./components/Scorecard";
import { ResultsScreen } from "./components/ResultsScreen";

type HoleState = "choosing" | "revealing" | "scored";
type AppPhase = "start" | "playing" | "results";

function freshRound(): Round {
  return createRound(FEATURED_ROUND);
}

export default function App() {
  const [phase, setPhase] = useState<AppPhase>("start");
  const [round, setRound] = useState<Round>(freshRound);
  const [holeState, setHoleState] = useState<HoleState>("choosing");
  const [selected, setSelected] = useState<string | null>(null);
  const [sampled, setSampled] = useState<SampledOutcome | null>(null);
  const [sgResult, setSgResult] = useState<RoundResult | null>(null);
  const [summary, setSummary] = useState<RoundSummary | null>(null);

  const scenario = round.scenarios[round.currentHole];

  function handleCommitShot() {
    if (!selected || scenario.type !== "shot-choice") return;
    const option = scenario.options.find(o => o.id === selected)!;
    const draw = sampleOutcome(option);
    const computed = computeRound(scenario.options, selected, expectedStrokes(scenario.start!));
    setSampled(draw);
    setSgResult(computed);
    setHoleState("revealing");
  }

  function handleCommitPosition() {
    if (!selected) return;
    setHoleState("scored");
  }

  function handleNext() {
    const next = scenario.type === "shot-choice"
      ? recordShotChoice(round, selected!)
      : recordPositionChoice(round, selected!);

    if (next.finished) {
      setSummary(summariseRound(next));
      setPhase("results");
    }
    setRound(next);
    setSelected(null);
    setSampled(null);
    setSgResult(null);
    setHoleState("choosing");
  }

  function handlePlayAgain() {
    setRound(freshRound());
    setSelected(null);
    setSampled(null);
    setSgResult(null);
    setSummary(null);
    setHoleState("choosing");
    setPhase("start");
  }

  const SCENARIOS = FEATURED_ROUND;

  const shell = (children: React.ReactNode) => (
    <div className="min-h-svh bg-slate-900 flex flex-col items-center py-6 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div className="w-full max-w-md flex flex-col gap-6">
        {children}
      </div>
    </div>
  );

  // Start screen
  if (phase === "start") {
    return shell(<StartScreen onStart={() => setPhase("playing")} />);
  }

  // Results screen
  if (phase === "results" && summary) {
    return shell(
      <>
        <div className="text-center">
          <div className="text-emerald-400 text-xs uppercase tracking-widest mb-1">Strokes Gained Trainer</div>
          <h1 className="text-white text-2xl font-black">Decision Golf</h1>
        </div>
        <ResultsScreen summary={summary} scenarios={SCENARIOS} onPlayAgain={handlePlayAgain} />
      </>
    );
  }

  return shell(
    <>

        {/* Header */}
        <div className="text-center">
          <div className="text-emerald-400 text-xs uppercase tracking-widest mb-1">Strokes Gained Trainer</div>
          <h1 className="text-white text-2xl font-black">Decision Golf</h1>
        </div>

        {/* Running tally */}
        <Scorecard round={round} />

        {/* Shot-choice flow */}
        {scenario.type === "shot-choice" && (
          <>
            {holeState === "choosing" && (
              <ScenarioCard
                scenario={scenario}
                selected={selected}
                onSelect={setSelected}
                onCommit={handleCommitShot}
              />
            )}
            {holeState === "revealing" && sampled && (
              <OutcomeReveal
                sampled={sampled}
                chosenOption={scenario.options.find(o => o.id === selected)!}
                onContinue={() => setHoleState("scored")}
              />
            )}
            {holeState === "scored" && sgResult && selected && (
              <SGBreakdown
                result={sgResult}
                options={scenario.options}
                chosenOptionId={selected}
                teaching={scenario.teaching}
                onNext={handleNext}
              />
            )}
          </>
        )}

        {/* Position-choice flow */}
        {scenario.type === "position-choice" && (
          <>
            {holeState === "choosing" && (
              <PositionChoiceCard
                scenario={scenario}
                selected={selected}
                onSelect={setSelected}
                onCommit={handleCommitPosition}
              />
            )}
            {holeState === "scored" && selected && (
              <PositionBreakdown
                scenario={scenario}
                chosenOptionId={selected}
                onNext={handleNext}
              />
            )}
          </>
        )}

        {holeState === "scored" && (
          <p className="text-xs text-slate-600 text-center pb-4">
            Baseline: approximate PGA Tour data — Broadie, "Every Shot Counts"
          </p>
        )}
    </>
  );
}
