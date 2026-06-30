import { Flame, TrendingDown } from "lucide-react";
import { WEIGHT_LOSS_PLANS } from "@/types/recipe";

interface Props { maintainCalories: number; }

const PLAN_COLORS = [
  "from-emerald-500/10 to-teal-500/10 border-emerald-200 text-emerald-700",
  "from-blue-500/10   to-sky-500/10   border-blue-200   text-blue-700",
  "from-violet-500/10 to-purple-500/10 border-violet-200 text-violet-700",
  "from-rose-500/10   to-pink-500/10  border-rose-200   text-rose-700",
];

export default function CaloriesDisplay({ maintainCalories }: Props) {
  return (
    <div className="glass-card p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
          <Flame className="h-4 w-4 text-accent" />
        </div>
        <h3 className="font-display text-base font-semibold text-foreground">Calorie Targets</h3>
      </div>
      <p className="mb-4 text-xs text-muted-foreground leading-relaxed">
        Daily estimates based on your TDEE of <strong className="text-foreground">{Math.round(maintainCalories)} kcal</strong>.
      </p>
      <div className="grid grid-cols-2 gap-2.5">
        {WEIGHT_LOSS_PLANS.map((plan, i) => {
          const cals = Math.round(maintainCalories * plan.weight);
          return (
            <div key={plan.label} className={`rounded-xl border bg-gradient-to-br p-3 ${PLAN_COLORS[i]}`}>
              <div className="flex items-center gap-1 mb-1">
                <TrendingDown className="h-3 w-3 opacity-60" />
                <span className="text-[11px] font-semibold opacity-80 truncate">{plan.label}</span>
              </div>
              <div className="font-display text-xl font-bold">{cals}</div>
              <div className="text-[10px] opacity-70 mt-0.5">{plan.loss}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
