import type { RoundResult, ShotOption } from "../engine/types";

interface Props {
  result: RoundResult;
  options: ShotOption[];
  chosenOptionId: string;
  teaching: string;
  onNext?: () => void;
}

function verdictCopy(decisionCost: number, bestOptionLabel: string): { headline: string; sub: string } {
  const lost = Math.abs(decisionCost);
  if (lost < 0.05) return { headline: "Optimal!", sub: "That was the best play on the card." };
  if (lost < 0.15) return { headline: `−${lost.toFixed(2)} strokes`, sub: `Solid thinking — just off the optimal line.` };
  if (lost < 0.35) return { headline: `−${lost.toFixed(2)} strokes`, sub: `The smart play was "${bestOptionLabel}". See why below.` };
  if (lost < 0.6)  return { headline: `−${lost.toFixed(2)} strokes`, sub: `Costly one. A few of these and you've given away a stroke.` };
  return { headline: `−${lost.toFixed(2)} strokes`, sub: `Big leak — one of the most expensive plays you can make here.` };
}

export function SGBreakdown({ result, options, chosenOptionId, teaching, onNext }: Props) {
  const sorted = [...result.optionEVs].sort((a, b) => b.sg - a.sg);
  const bestSG = sorted[0].sg;
  const worstSG = sorted[sorted.length - 1].sg;
  const range = Math.max(Math.abs(worstSG - bestSG), 0.01);
  const isOptimal = Math.abs(result.decisionCost) < 0.05;
  const bestOption = options.find(o => o.id === sorted[0].optionId)!;
  const { headline, sub } = verdictCopy(result.decisionCost, bestOption.label);

  return (
    <div className="flex flex-col gap-5 anim-slide-up">
      {/* Decision verdict */}
      <div className={`rounded-2xl p-5 border text-center ${
        isOptimal ? "bg-emerald-900/30 border-emerald-600" : "bg-slate-800 border-slate-700"
      }`}>
        <div className="text-xs text-slate-400 mb-1 uppercase tracking-wider">Decision cost</div>
        <div className={`text-4xl font-black mb-1 ${isOptimal ? "text-emerald-400" : "text-amber-400"}`}>
          {headline}
        </div>
        <div className="text-slate-400 text-sm">{sub}</div>
      </div>

      {/* Option ranking */}
      <div className="flex flex-col gap-3">
        {sorted.map((optEV, rank) => {
          const option = options.find(o => o.id === optEV.optionId)!;
          const isChosen = optEV.optionId === chosenOptionId;
          const isOptimalOption = rank === 0;
          const normalised = Math.max(5, 100 - (Math.abs(optEV.sg - bestSG) / range) * 100);
          const delay = `${rank * 80}ms`;

          return (
            <div
              key={optEV.optionId}
              className={`rounded-xl p-4 border anim-slide-up ${
                isChosen
                  ? isOptimalOption
                    ? "border-emerald-500 bg-emerald-900/20"
                    : "border-amber-500 bg-amber-900/20"
                  : "border-slate-700 bg-slate-800/50"
              }`}
              style={{ animationDelay: delay }}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-slate-500 text-sm font-mono">#{rank + 1}</span>
                  <span className={`text-sm font-semibold ${isChosen ? "text-white" : "text-slate-300"}`}>
                    {option.label}
                  </span>
                  {isChosen && (
                    <span className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full">your pick</span>
                  )}
                </div>
                <SGPill sg={optEV.sg} />
              </div>

              {/* Animated SG bar */}
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${isOptimalOption ? "bg-emerald-500" : isChosen ? "bg-amber-500" : "bg-slate-500"}`}
                  style={{
                    "--bar-target": `${normalised}%`,
                    animation: `bar-fill 0.55s ease-out ${delay} both`,
                  } as React.CSSProperties}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Teaching line */}
      <div className="bg-blue-900/20 border border-blue-700/50 rounded-2xl p-5">
        <div className="text-xs text-blue-400 uppercase tracking-wider mb-2">The lesson</div>
        <p className="text-slate-200 text-sm leading-relaxed">{teaching}</p>
      </div>

      {onNext && (
        <button
          onClick={onNext}
          className="w-full py-4 rounded-2xl bg-emerald-500 text-white font-bold text-base
            hover:bg-emerald-400 active:scale-95 transition-all"
        >
          Next hole →
        </button>
      )}
    </div>
  );
}

function SGPill({ sg }: { sg: number }) {
  const isGood = sg >= -0.05;
  const label = sg >= 0 ? `+${sg.toFixed(2)}` : sg.toFixed(2);
  return (
    <span className={`text-sm font-bold font-mono px-2 py-0.5 rounded shrink-0 ${
      isGood ? "text-emerald-400" : "text-amber-400"
    }`}>
      {label} SG
    </span>
  );
}
