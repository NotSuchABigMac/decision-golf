import type { Scenario, ShotOption } from "../engine/types";
import { expectedStrokes } from "../engine/expectedStrokes";

interface RankedOption {
  option: ShotOption;
  es: number;
  rank: number;
}

interface Props {
  scenario: Scenario;
  chosenOptionId: string;
  onNext?: () => void;
}

function verdictCopy(cost: number, bestLabel: string): { headline: string; sub: string } {
  if (cost < 0.05) return { headline: "Optimal!", sub: "Best position on the board." };
  if (cost < 0.15) return { headline: `+${cost.toFixed(2)} strokes`, sub: "Good instinct — nearly the best spot." };
  if (cost < 0.35) return { headline: `+${cost.toFixed(2)} strokes`, sub: `The best position was "${bestLabel}". See why below.` };
  return { headline: `+${cost.toFixed(2)} strokes`, sub: "Big positional leak — this one compounds." };
}

export function PositionBreakdown({ scenario, chosenOptionId, onNext }: Props) {
  const ranked: RankedOption[] = scenario.options
    .map(opt => ({ option: opt, es: expectedStrokes(opt.endPosition!), rank: 0 }))
    .sort((a, b) => a.es - b.es)
    .map((item, i) => ({ ...item, rank: i + 1 }));

  const bestES = ranked[0].es;
  const chosen = ranked.find(r => r.option.id === chosenOptionId)!;
  const positionCost = chosen.es - bestES;
  const isOptimal = positionCost < 0.05;
  const worstES = ranked[ranked.length - 1].es;
  const esRange = Math.max(worstES - bestES, 0.01);
  const { headline, sub } = verdictCopy(positionCost, ranked[0].option.label);

  return (
    <div className="flex flex-col gap-5 anim-slide-up">
      {/* Verdict */}
      <div className={`rounded-2xl p-5 border text-center ${
        isOptimal ? "bg-sky-900/30 border-sky-600" : "bg-slate-800 border-slate-700"
      }`}>
        <div className="text-xs text-slate-400 mb-1 uppercase tracking-wider">Position cost</div>
        <div className={`text-4xl font-black mb-1 ${isOptimal ? "text-sky-400" : "text-amber-400"}`}>
          {headline}
        </div>
        <div className="text-slate-400 text-sm">{sub}</div>
      </div>

      {/* Ranked positions */}
      <div className="flex flex-col gap-3">
        {ranked.map(({ option, es, rank }, i) => {
          const isChosen = option.id === chosenOptionId;
          const isOptimalOption = rank === 1;
          const barWidth = Math.max(5, 100 - ((es - bestES) / esRange) * 100);
          const pos = option.endPosition!;
          const unit = (pos.lie === "green" || pos.lie === "fringe") ? "ft" : "yds";
          const delay = `${i * 80}ms`;

          return (
            <div
              key={option.id}
              className={`rounded-xl p-4 border anim-slide-up ${
                isChosen
                  ? isOptimalOption
                    ? "border-sky-500 bg-sky-900/20"
                    : "border-amber-500 bg-amber-900/20"
                  : "border-slate-700 bg-slate-800/50"
              }`}
              style={{ animationDelay: delay }}
            >
              <div className="flex items-start justify-between gap-3 mb-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-slate-500 text-sm font-mono">#{rank}</span>
                  <span className={`text-sm font-semibold ${isChosen ? "text-white" : "text-slate-300"}`}>
                    {option.label}
                  </span>
                  {isChosen && (
                    <span className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full">your pick</span>
                  )}
                </div>
                <ESPill es={es} isOptimal={isOptimalOption} />
              </div>

              <div className="text-xs text-slate-500 font-mono mb-3">
                {pos.lie.toUpperCase()} • {pos.distance.toFixed(1)} {unit} to pin
              </div>

              {/* Animated ES bar */}
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${isOptimalOption ? "bg-sky-500" : isChosen ? "bg-amber-500" : "bg-slate-500"}`}
                  style={{
                    "--bar-target": `${barWidth}%`,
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
        <p className="text-slate-200 text-sm leading-relaxed">{scenario.teaching}</p>
      </div>

      {onNext && (
        <button
          onClick={onNext}
          className="w-full py-4 rounded-2xl bg-sky-500 text-white font-bold text-base
            hover:bg-sky-400 active:scale-95 transition-all"
        >
          Next hole →
        </button>
      )}
    </div>
  );
}

function ESPill({ es, isOptimal }: { es: number; isOptimal: boolean }) {
  return (
    <span className={`text-sm font-bold font-mono px-2 py-0.5 rounded shrink-0 ${
      isOptimal ? "text-sky-400" : "text-amber-400"
    }`}>
      {es.toFixed(2)} exp
    </span>
  );
}
