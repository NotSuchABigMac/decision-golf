import { getBaseline } from "../engine/baseline";

interface Props {
  onStart: () => void;
}

export function StartScreen({ onStart }: Props) {
  const baseline = getBaseline();
  return (
    <div className="flex flex-col items-center gap-8 py-8 anim-pop-in">
      {/* Logo / hero */}
      <div className="text-center">
        <div className="text-7xl mb-4">⛳</div>
        <div className="text-emerald-400 text-xs uppercase tracking-widest mb-2">
          Strokes Gained Trainer
        </div>
        <h1 className="text-white text-4xl font-black leading-tight">
          Decision<br />Golf
        </h1>
      </div>

      {/* Pitch */}
      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 text-center max-w-xs">
        <p className="text-slate-300 text-sm leading-relaxed">
          Most amateurs lose strokes through <span className="text-white font-semibold">decisions</span>, not swings.
          Each hole asks you to make the smartest play — scored on real strokes gained data.
        </p>
      </div>

      {/* Format */}
      <div className="flex flex-col gap-3 w-full max-w-xs">
        {[
          { icon: "🏌️", text: "9 holes, two question types" },
          { icon: "📊", text: "Scored on strokes gained, not luck" },
          { icon: "🧠", text: "Learn the non-obvious, EV-maximising play" },
        ].map(({ icon, text }) => (
          <div key={text} className="flex items-center gap-3 text-sm text-slate-400">
            <span className="text-lg">{icon}</span>
            <span>{text}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <button
        onClick={onStart}
        className="w-full max-w-xs py-5 rounded-2xl bg-emerald-500 text-white font-black text-lg
          hover:bg-emerald-400 active:scale-95 transition-all shadow-lg shadow-emerald-900/40"
      >
        Tee off →
      </button>

      <p className="text-xs text-slate-600 text-center">
        Baseline: {baseline.description}
      </p>
    </div>
  );
}
