import { useState, useEffect } from "react";
import type { SampledOutcome, ShotOption } from "../engine/types";

interface Props {
  sampled: SampledOutcome;
  chosenOption: ShotOption;
  onContinue: () => void;
}

type Phase = "striking" | "revealed";

function outcomeEmoji(hasPenalty: boolean, isHoled: boolean): string {
  if (isHoled) return "🕳️";
  if (hasPenalty) return "💦";
  return "⛳";
}

export function OutcomeReveal({ sampled, chosenOption, onContinue }: Props) {
  const [phase, setPhase] = useState<Phase>("striking");
  const { outcome } = sampled;
  const hasPenalty = (outcome.penaltyStrokes ?? 0) > 0;
  const isHoled = outcome.holed === true;

  useEffect(() => {
    const t = setTimeout(() => setPhase("revealed"), 1400);
    return () => clearTimeout(t);
  }, []);

  /* ── Striking phase ── */
  if (phase === "striking") {
    return (
      <div className="flex flex-col items-center gap-8 text-center py-10">
        <div className="text-7xl anim-pulse">🏌️</div>
        <div>
          <div className="text-slate-400 text-sm uppercase tracking-wider mb-2">
            {chosenOption.label}
          </div>
          <div className="text-white text-2xl font-bold">Striking the ball…</div>
        </div>
        <div className="flex gap-1.5">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-emerald-500"
              style={{ animation: `pulse-slow 1s ease-in-out ${i * 200}ms infinite` }}
            />
          ))}
        </div>
      </div>
    );
  }

  /* ── Revealed phase ── */
  const resultUnit = outcome.result && (outcome.result.lie === "green" || outcome.result.lie === "fringe") ? "ft" : "yds";

  return (
    <div className="flex flex-col items-center gap-6 text-center anim-pop-in">
      <div className="text-6xl">{outcomeEmoji(hasPenalty, isHoled)}</div>

      <div>
        <div className="text-slate-400 text-xs uppercase tracking-wider mb-2">
          {chosenOption.label}
        </div>
        <div className="text-2xl font-bold text-white leading-tight px-2">
          {outcome.label}
        </div>
      </div>

      {hasPenalty && (
        <div className="bg-red-900/40 border border-red-700 rounded-xl px-5 py-3 text-red-300 text-sm w-full">
          Penalty stroke — dropping from relief area
        </div>
      )}

      {!hasPenalty && !isHoled && outcome.result && (
        <div className="bg-slate-800 border border-slate-700 rounded-xl px-5 py-3 text-slate-300 text-sm w-full">
          Ball at rest:{" "}
          <span className="text-white font-semibold capitalize">{outcome.result.lie}</span>
          {" "}— {typeof outcome.result.distance === "number" ? outcome.result.distance.toFixed(1) : outcome.result.distance} {resultUnit} from the hole
        </div>
      )}

      <div className="bg-amber-900/20 border border-amber-700/50 rounded-xl px-5 py-3 text-amber-300 text-sm w-full">
        Your score is based on the <strong>decision</strong>, not this result.
        Good process beats good luck every time.
      </div>

      <button
        onClick={onContinue}
        className="w-full py-4 rounded-2xl bg-white text-slate-900 font-bold text-base
          hover:bg-slate-100 active:scale-95 transition-all"
      >
        See the numbers →
      </button>
    </div>
  );
}

