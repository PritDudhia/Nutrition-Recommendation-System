import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { NUTRITION_COLUMNS, type NutritionKey } from "@/types/recipe";

const COLORS = [
  "#6366f1","#10b981","#f59e0b","#3b82f6","#a855f7","#ef4444","#14b8a6","#f97316",
];

const LABELS: Record<string, string> = {
  FatContent: "Fat", SaturatedFatContent: "Sat. Fat", CholesterolContent: "Cholesterol",
  SodiumContent: "Sodium", CarbohydrateContent: "Carbs", FiberContent: "Fiber",
  SugarContent: "Sugar", ProteinContent: "Protein",
};

interface Props { nutritionData: Record<NutritionKey, number>; }

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0];
  return (
    <div className="rounded-xl border bg-card px-3 py-2 text-xs shadow-md">
      <div className="font-semibold text-foreground">{name}</div>
      <div className="text-muted-foreground">{value}g</div>
    </div>
  );
};

export default function NutritionPieChart({ nutritionData }: Props) {
  const data = NUTRITION_COLUMNS
    .filter(c => c !== "Calories")
    .map(col => ({
      name: LABELS[col] ?? col.replace("Content", ""),
      value: +(nutritionData[col] ?? 0).toFixed(1),
    }))
    .filter(d => d.value > 0);

  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="45%"
            innerRadius="38%"
            outerRadius="62%"
            paddingAngle={3}
            dataKey="value"
            strokeWidth={0}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} opacity={0.9} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: "11px", paddingTop: "8px", fontFamily: "var(--font-body)" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
