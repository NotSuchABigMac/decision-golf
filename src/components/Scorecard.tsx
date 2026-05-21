import type { Round } from "../engine/round";

interface Props {
  round: Round;
}

export function Scorecard({ round }: Props) {
  const total = round.results.reduce((s, r) => s + r.strokesLost, 0);
  const holesPlayed = round.results.length;
  const totalHoles = round.scenarios.length;

  return (
    <div className="flex items-center justify-between bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-2.5 text-sm">
      <div className="flex items-center gap-2">
        <span className="text-slate-400">Hole</span>
        <span className="text-white font-bold">{holesPlayed + 1}</span>
        <span className="text-slate-600">/</span>
        <span className="text-slate-400">{totalHoles}</span>
      </div>

      {/* Hole pip track */}
      <div className="flex gap-1">
        {round.scenarios.map((_, i) => {
          const result = round.results[i];
          let color = "bg-slate-700"; // not yet played
          if (result) {
            color = result.strokesLost < 0.05
              ? "bg-emerald-500"
              : result.strokesLost < 0.25
              ? "bg-yellow-500"
              : "bg-red-500";
          } else if (i === round.currentHole) {
            color = "bg-slate-400";
          }
          return <div key={i} className={`w-2 h-2 rounded-full ${color}`} />;
        })}
      </div>

      <div className="text-right">
        <span className="text-slate-400 text-xs">Lost</span>
        <span className={`ml-1.5 font-bold font-mono ${total === 0 ? "text-emerald-400" : "text-amber-400"}`}>
          {total.toFixed(2)}
        </span>
      </div>
    </div>
  );
}
