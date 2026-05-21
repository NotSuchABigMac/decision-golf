import type { RoundSummary, HoleResult } from "../engine/round";
import type { Scenario } from "../engine/types";

interface Props {
  summary: RoundSummary;
  scenarios: Scenario[];
  onPlayAgain: () => void;
}

const THEME_LABELS: Record<string, string> = {
  "tucked-pin": "attacking tucked pins",
  "water-carry": "water carries",
  "club-selection": "club selection",
  "short-side": "short-siding yourself",
  "position-value": "position value",
  "lay-up-vs-go": "lay-up decisions",
  "tee-shot-strategy": "tee shot strategy",
  "ob-avoidance": "avoiding out of bounds",
  "par-3": "par 3 strategy",
  "par-4": "par 4 strategy",
  "par-5": "par 5 strategy",
  "fringe-vs-rough": "fringe vs rough choices",
  "closest-to-pin-fallacy": "over-valuing proximity to pin",
  "recovery": "recovery shots",
  "wedge-distance": "wedge distance selection",
  "big-number-avoidance": "avoiding big numbers",
};

function themeLabel(tag: string): string {
  return THEME_LABELS[tag] ?? tag;
}

function scoreBand(total: number): { label: string; color: string } {
  if (total < 0.5) return { label: "Elite decision-making", color: "text-emerald-400" };
  if (total < 1.0) return { label: "Solid round", color: "text-emerald-400" };
  if (total < 1.5) return { label: "Decent — room to sharpen", color: "text-yellow-400" };
  if (total < 2.5) return { label: "Several avoidable leaks", color: "text-amber-400" };
  return { label: "Costly decisions this round", color: "text-red-400" };
}

function Delayed({ children, ms }: { children: React.ReactNode; ms: number }) {
  return (
    <div className="anim-slide-up" style={{ animationDelay: `${ms}ms` }}>
      {children}
    </div>
  );
}

export function ResultsScreen({ summary, scenarios, onPlayAgain }: Props) {
  const { label, color } = scoreBand(summary.totalStrokesLost);

  return (
    <div className="flex flex-col gap-6 anim-pop-in">
      {/* Headline */}
      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 text-center">
        <div className="text-slate-400 text-sm mb-1 uppercase tracking-wider">Round complete</div>
        <div className="text-6xl font-black text-white mb-1">
          {summary.totalStrokesLost.toFixed(2)}
        </div>
        <div className="text-slate-400 text-sm">decision strokes lost</div>
        <div className={`mt-3 font-semibold ${color}`}>{label}</div>
      </div>

      {/* Per-hole scorecard */}
      <Delayed ms={150}>
        <div>
          <h3 className="text-slate-400 text-xs uppercase tracking-wider mb-3">Hole by hole</h3>
          <div className="flex flex-col gap-2">
            {summary.holeResults.map((result, i) => (
              <HoleRow
                key={result.scenarioId}
                result={result}
                holeNumber={i + 1}
                scenario={scenarios[result.scenarioIndex]}
              />
            ))}
          </div>
        </div>
      </Delayed>

      {/* Best and worst */}
      {summary.bestHole && summary.worstHole && (
        <Delayed ms={300}>
          <div className="grid grid-cols-2 gap-3">
            <Highlight
              label="Best decision"
              holeNumber={summary.bestHole.scenarioIndex + 1}
              strokesLost={summary.bestHole.strokesLost}
              color="emerald"
            />
            <Highlight
              label="Costliest decision"
              holeNumber={summary.worstHole.scenarioIndex + 1}
              strokesLost={summary.worstHole.strokesLost}
              color="red"
            />
          </div>
        </Delayed>
      )}

      {/* Theme weaknesses */}
      <Delayed ms={450}>
        {summary.themeWeaknesses.length > 0 ? (
          <div className="bg-amber-900/20 border border-amber-700/40 rounded-2xl p-5">
            <div className="text-xs text-amber-400 uppercase tracking-wider mb-3">Watch out for</div>
            <div className="flex flex-col gap-2">
              {summary.themeWeaknesses.slice(0, 2).map(({ tag, strokesLost }) => (
                <div key={tag} className="flex justify-between items-center">
                  <span className="text-slate-200 text-sm capitalize">{themeLabel(tag)}</span>
                  <span className="text-amber-400 font-mono font-bold text-sm">
                    −{strokesLost.toFixed(2)} SG
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-emerald-900/20 border border-emerald-700/40 rounded-2xl p-5 text-center">
            <span className="text-emerald-400 text-sm font-semibold">
              Solid round — no recurring weakness detected.
            </span>
          </div>
        )}
      </Delayed>

      <Delayed ms={600}>
        <button
          onClick={onPlayAgain}
          className="w-full py-4 rounded-2xl bg-emerald-500 text-white font-bold text-base
            hover:bg-emerald-400 active:scale-95 transition-all"
        >
          Play again
        </button>
      </Delayed>

      <p className="text-xs text-slate-600 text-center pb-2">
        Baseline: approximate PGA Tour data — Broadie, "Every Shot Counts"
      </p>
    </div>
  );
}

function HoleRow({ result, holeNumber, scenario }: {
  result: HoleResult;
  holeNumber: number;
  scenario: Scenario;
}) {
  const isGood = result.strokesLost < 0.05;
  const isOk = result.strokesLost < 0.25;

  return (
    <div className="flex items-center gap-3 bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-2.5">
      <span className="text-slate-500 font-mono text-sm w-4 shrink-0">{holeNumber}</span>
      <div className="flex-1 min-w-0">
        <div className="text-slate-300 text-xs truncate">
          {scenario?.situation.slice(0, 55)}…
        </div>
        <div className="text-slate-600 text-xs mt-0.5">
          Pick #{result.optionRank} • {result.scenarioType === "shot-choice" ? "Shot" : "Position"}
        </div>
      </div>
      <span className={`font-mono font-bold text-sm shrink-0 ${
        isGood ? "text-emerald-400" : isOk ? "text-yellow-400" : "text-red-400"
      }`}>
        {isGood ? "✓" : `−${result.strokesLost.toFixed(2)}`}
      </span>
    </div>
  );
}

function Highlight({ label, holeNumber, strokesLost, color }: {
  label: string;
  holeNumber: number;
  strokesLost: number;
  color: "emerald" | "red";
}) {
  const textColor = color === "emerald" ? "text-emerald-400" : "text-red-400";
  const borderColor = color === "emerald" ? "border-emerald-700/40 bg-emerald-900/20" : "border-red-700/40 bg-red-900/20";

  return (
    <div className={`rounded-xl border p-3 text-center ${borderColor}`}>
      <div className="text-xs text-slate-400 mb-1">{label}</div>
      <div className={`text-lg font-black ${textColor}`}>Hole {holeNumber}</div>
      <div className={`text-xs font-mono ${textColor}`}>
        {strokesLost < 0.05 ? "Perfect" : `−${strokesLost.toFixed(2)}`}
      </div>
    </div>
  );
}
