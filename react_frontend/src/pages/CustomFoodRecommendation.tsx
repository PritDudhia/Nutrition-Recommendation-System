import { useState } from "react";
import { predictRecipes, ApiError } from "@/lib/api";
import type { Recipe } from "@/types/recipe";
import { NUTRITION_COLUMNS, type NutritionKey } from "@/types/recipe";
import RecipeCard from "@/components/RecipeCard";
import NutritionPieChart from "@/components/NutritionPieChart";
import { Loader2, SlidersHorizontal, Search, BarChart3 } from "lucide-react";

const SLIDERS = [
  { key: "Calories",            min: 0, max: 2000, default: 500,  unit: "kcal", color: "accent-violet-500" },
  { key: "FatContent",          min: 0, max: 100,  default: 50,   unit: "g",    color: "accent-pink-500" },
  { key: "SaturatedFatContent", min: 0, max: 13,   default: 0,    unit: "g",    color: "accent-rose-500" },
  { key: "CholesterolContent",  min: 0, max: 300,  default: 0,    unit: "mg",   color: "accent-orange-500" },
  { key: "SodiumContent",       min: 0, max: 2300, default: 400,  unit: "mg",   color: "accent-yellow-500" },
  { key: "CarbohydrateContent", min: 0, max: 325,  default: 100,  unit: "g",    color: "accent-green-500" },
  { key: "FiberContent",        min: 0, max: 50,   default: 10,   unit: "g",    color: "accent-teal-500" },
  { key: "SugarContent",        min: 0, max: 40,   default: 10,   unit: "g",    color: "accent-cyan-500" },
  { key: "ProteinContent",      min: 0, max: 40,   default: 10,   unit: "g",    color: "accent-blue-500" },
] as const;

export default function CustomFoodRecommendation() {
  const [values, setValues] = useState<Record<string, number>>(
    Object.fromEntries(SLIDERS.map((s) => [s.key, s.default]))
  );
  const [nbRecs, setNbRecs] = useState(5);
  const [ingredients, setIngredients] = useState("");
  const [results, setResults] = useState<Recipe[] | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const nutrition_input = [
        values.Calories, values.FatContent, values.SaturatedFatContent,
        values.CholesterolContent, values.SodiumContent, values.CarbohydrateContent,
        values.FiberContent, values.SugarContent, values.ProteinContent,
      ] as [number, number, number, number, number, number, number, number, number];

      const recs = await predictRecipes({
        nutrition_input,
        ingredients: ingredients.split(";").map((s) => s.trim()).filter(Boolean),
        params: { n_neighbors: nbRecs, return_distance: false },
      });
      setResults(recs);
      setSelectedRecipe(recs[0]?.Name ?? "");
    } catch (err) {
      setError(err instanceof ApiError
        ? `Server error ${err.status}: ${err.message}`
        : "Unexpected error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const activeRecipe = results?.find((r) => r.Name === selectedRecipe);
  const activeNutritionData = activeRecipe
    ? Object.fromEntries(NUTRITION_COLUMNS.map((col) => [col, activeRecipe[col as keyof Recipe] as number])) as Record<NutritionKey, number>
    : null;

  return (
    <div className="section-container">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/8 px-3 py-1 text-xs font-semibold text-accent mb-3">
          <Search className="h-3 w-3" /> Recipe Finder
        </div>
        <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
          Custom Food Search
        </h1>
        <p className="mt-2 text-muted-foreground">
          Dial in your target nutrition values and find matching recipes from 500K+ options.
        </p>
      </div>

      <form onSubmit={handleGenerate} className="form-card mb-10">
        {/* Nutrition sliders */}
        <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-foreground">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary">
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </span>
          Target Nutritional Values
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-8">
          {SLIDERS.map((s) => {
            const pct = ((values[s.key] - s.min) / (s.max - s.min)) * 100;
            return (
              <div key={s.key} className="space-y-2 rounded-xl bg-muted/50 p-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-foreground">
                    {s.key.replace("Content", "")}
                  </span>
                  <span className="pill-badge bg-primary/10 text-primary text-xs">
                    {values[s.key]} {s.unit}
                  </span>
                </div>
                <input
                  type="range" min={s.min} max={s.max} value={values[s.key]}
                  onChange={(e) => setValues((v) => ({ ...v, [s.key]: +e.target.value }))}
                  className="w-full h-1.5 rounded-full cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>{s.min}</span><span>{s.max} {s.unit}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Options */}
        <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-foreground">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/10 text-accent">
            <Search className="h-3.5 w-3.5" />
          </span>
          Search Options
        </div>
        <div className="grid gap-5 sm:grid-cols-2 mb-6">
          <div className="space-y-2 rounded-xl bg-muted/50 p-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-foreground">Results</span>
              <span className="pill-badge bg-accent/10 text-accent text-xs">{nbRecs} recipes</span>
            </div>
            <input type="range" min={5} max={20} step={5} value={nbRecs}
              onChange={(e) => setNbRecs(+e.target.value)}
              className="w-full h-1.5 rounded-full cursor-pointer accent-primary" />
            <div className="flex justify-between text-[10px] text-muted-foreground">
              <span>5</span><span>10</span><span>15</span><span>20</span>
            </div>
          </div>
          <label className="space-y-1.5">
            <span className="text-sm font-medium text-foreground">Filter by Ingredients</span>
            <input
              type="text" value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="chicken; garlic; lemon…"
              className="input-field"
            />
            <span className="text-xs text-muted-foreground">Separate with semicolons</span>
          </label>
        </div>

        <button type="submit" disabled={loading} className="btn-primary text-base px-8 py-3 w-full sm:w-auto">
          {loading ? <><Loader2 className="h-4 w-4 animate-spin" />Searching…</> : <><Search className="h-4 w-4" />Find Recipes</>}
        </button>
      </form>

      {error && (
        <div className="mb-6 rounded-2xl border border-destructive/30 bg-destructive/8 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      {results && results.length === 0 && (
        <div className="form-card p-12 text-center">
          <div className="text-4xl mb-3">🔍</div>
          <div className="font-display text-lg font-semibold text-foreground mb-1">No recipes found</div>
          <p className="text-sm text-muted-foreground">Try adjusting your nutritional targets or removing ingredient filters.</p>
        </div>
      )}

      {results && results.length > 0 && (
        <div className="animate-fade-up space-y-8">
          <div>
            <h2 className="mb-1 font-display text-2xl font-bold text-foreground flex items-center gap-2">
              <Search className="h-5 w-5 text-accent" /> Results
              <span className="pill-badge bg-accent/10 text-accent ml-2">{results.length} recipes</span>
            </h2>
            <p className="mb-5 text-sm text-muted-foreground">Ranked by nutritional similarity to your targets.</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((r) => (
                <div
                  key={r.Name}
                  onClick={() => setSelectedRecipe(r.Name)}
                  className={`cursor-pointer rounded-2xl ring-2 transition-all ${selectedRecipe === r.Name ? "ring-accent scale-[1.01]" : "ring-transparent hover:ring-accent/30"}`}
                >
                  <RecipeCard recipe={r} />
                </div>
              ))}
            </div>
          </div>

          {activeNutritionData && (
            <div className="form-card">
              <div className="flex items-center gap-2 mb-1">
                <BarChart3 className="h-5 w-5 text-accent" />
                <h2 className="font-display text-xl font-bold text-foreground">Nutritional Breakdown</h2>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Viewing: <strong className="text-foreground">{selectedRecipe}</strong>
              </p>
              <NutritionPieChart nutritionData={activeNutritionData} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
