import { Activity } from "lucide-react";

interface Props { bmi: number; }

function getBMICategory(bmi: number) {
  if (bmi < 18.5) return { label: "Underweight", ring: "hsl(var(--accent))",    bg: "bg-accent/10 text-accent" };
  if (bmi < 25)   return { label: "Healthy",     ring: "hsl(var(--primary))",   bg: "bg-primary/10 text-primary" };
  if (bmi < 30)   return { label: "Overweight",  ring: "hsl(40 90% 50%)",       bg: "bg-orange-100 text-orange-600" };
  return            { label: "Obese",            ring: "hsl(var(--destructive))", bg: "bg-destructive/10 text-destructive" };
}

const ZONES = [
  { label: "Under", end: 18.5, color: "bg-sky-400" },
  { label: "Healthy", end: 25, color: "bg-emerald-400" },
  { label: "Over", end: 30, color: "bg-orange-400" },
  { label: "Obese", end: 40, color: "bg-red-500" },
];
const MIN = 15, MAX = 40;

export default function BMIDisplay({ bmi }: Props) {
  const { label, bg } = getBMICategory(bmi);
  const pct = Math.min(Math.max(((bmi - MIN) / (MAX - MIN)) * 100, 0), 100);

  return (
    <div className="glass-card p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Activity className="h-4 w-4 text-primary" />
          </div>
          <h3 className="font-display text-base font-semibold text-foreground">BMI</h3>
        </div>
        <span className={`pill-badge ${bg}`}>{label}</span>
      </div>

      <div className="mb-4 text-center">
        <span className="font-display text-5xl font-bold tracking-tight text-foreground">{bmi}</span>
        <span className="ml-1.5 text-sm text-muted-foreground">kg/m²</span>
      </div>

      {/* Scale bar */}
      <div className="relative mb-1.5 h-2.5 w-full overflow-hidden rounded-full bg-muted">
        <div className="absolute inset-0 flex">
          {ZONES.map((z, i, arr) => {
            const prev = i === 0 ? MIN : arr[i-1].end;
            const w = ((z.end - prev) / (MAX - MIN)) * 100;
            return <div key={z.label} className={`h-full ${z.color} opacity-70`} style={{ width: `${w}%` }} />;
          })}
        </div>
        {/* Indicator */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-4 w-4 rounded-full border-2 border-white bg-foreground shadow-md transition-all duration-500"
          style={{ left: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between text-[10px] font-medium text-muted-foreground">
        <span>15</span><span>18.5</span><span>25</span><span>30</span><span>40</span>
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">Healthy range: 18.5 – 24.9</p>
    </div>
  );
}
