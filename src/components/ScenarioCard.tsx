import type { Scenario, ShotOption } from "../engine/types";

interface Props {
  scenario: Scenario;
  selected: string | null;
  onSelect: (id: string) => void;
  onCommit: () => void;
}

export function ScenarioCard({ scenario, selected, onSelect, onCommit }: Props) {
  const par = scenario.hole.par;
  const yards = scenario.hole.yards;

  return (
    <div className="flex flex-col gap-6">
      {/* Hole header */}
      <div className="flex items-center gap-3">
        <div className="bg-emerald-600 text-white text-sm font-bold px-3 py-1 rounded-full">
          Par {par} • {yards} yds
        </div>
        {scenario.difficulty && (
          <div className="text-slate-400 text-sm">
            {"★".repeat(scenario.difficulty)}{"☆".repeat(3 - scenario.difficulty)}
          </div>
        )}
      </div>

      {/* Situation */}
      <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700">
        <p className="text-base leading-relaxed text-slate-200">{scenario.situation}</p>
        {scenario.windOrConditions && (
          <p className="mt-2 text-sm text-slate-400 italic">{scenario.windOrConditions}</p>
        )}
      </div>

      {/* Question */}
      <h2 className="text-xl font-bold text-white text-center">
        What's your play?
      </h2>

      {/* Options */}
      <div className="flex flex-col gap-3">
        {scenario.options.map((opt) => (
          <OptionButton
            key={opt.id}
            option={opt}
            isSelected={selected === opt.id}
            onSelect={() => onSelect(opt.id)}
          />
        ))}
      </div>

      {/* Commit */}
      <button
        onClick={onCommit}
        disabled={!selected}
        className="w-full py-4 rounded-2xl text-base font-bold transition-all
          disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed
          enabled:bg-emerald-500 enabled:text-white enabled:hover:bg-emerald-400 enabled:active:scale-95"
      >
        {selected ? "Commit to this shot →" : "Select a shot first"}
      </button>
    </div>
  );
}

function OptionButton({ option, isSelected, onSelect }: {
  option: ShotOption;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={`w-full text-left p-4 rounded-xl border-2 transition-all active:scale-98 ${
        isSelected
          ? "border-emerald-400 bg-emerald-900/30 text-white"
          : "border-slate-700 bg-slate-800/50 text-slate-200 hover:border-slate-500 hover:bg-slate-800"
      }`}
    >
      <div className="font-semibold text-sm">{option.label}</div>
      {option.blurb && (
        <div className="mt-1 text-xs text-slate-400">{option.blurb}</div>
      )}
    </button>
  );
}
