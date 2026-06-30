import { useState, useMemo } from "react";
import { ACTIVITY_LEVELS, WEIGHT_LOSS_PLANS, NUTRITION_COLUMNS } from "@/types/recipe";
import type { MealPlan, Recipe, NutritionKey } from "@/types/recipe";
import { generateMealPlan, ApiError } from "@/lib/api";
import BMIDisplay from "@/components/BMIDisplay";
import CaloriesDisplay from "@/components/CaloriesDisplay";
import RecipeCard from "@/components/RecipeCard";
import NutritionPieChart from "@/components/NutritionPieChart";
import { Loader2, Sparkles, User, Activity, Utensils, BarChart3 } from "lucide-react";

export default function DietRecommendation() {
  const [form, setForm] = useState({
    age: 25, height: 175, weight: 70,
    gender: "Male" as "Male" | "Female",
    activity: ACTIVITY_LEVELS[2],
    plan: WEIGHT_LOSS_PLANS[0].label,
    meals: 3 as 3 | 4 | 5,
  });
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
  const [selectedPerMeal, setSelectedPerMeal] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await generateMealPlan({
        age: form.age, height: form.height, weight: form.weight,
        gender: form.gender, activity: form.activity,
        number_of_meals: form.meals, weight_loss: form.plan,
      });
      setMealPlan(data);
      const initial: Record<string, string> = {};
      data.meals.forEach((meal) => {
        if (meal.recipes[0]) initial[meal.meal_name] = meal.recipes[0].Name;
      });
      setSelectedPerMeal(initial);
    } catch (err) {
      setError(err instanceof ApiError
        ? `Server error ${err.status}: ${err.message}`
        : "Unexpected error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const update = (key: string, value: string | number) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const summedNutrition = useMemo((): Record<NutritionKey, number> | null => {
    if (!mealPlan) return null;
    const sum = Object.fromEntries(NUTRITION_COLUMNS.map((c) => [c, 0])) as Record<NutritionKey, number>;
    mealPlan.meals.forEach((meal) => {
      const recipe = meal.recipes.find((r) => r.Name === selectedPerMeal[meal.meal_name]);
      if (recipe) NUTRITION_COLUMNS.forEach((col) => { sum[col] += recipe[col as keyof Recipe] as number; });
    });
    return sum;
  }, [mealPlan, selectedPerMeal]);

  const fieldClass = "input-field";
  const labelClass = "space-y-1.5";
  const spanClass = "text-sm font-medium text-foreground flex items-center gap-1.5";

  return (
    <div className="section-container">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-xs font-semibold text-primary mb-3">
          <Sparkles className="h-3 w-3" /> AI Meal Planner
        </div>
        <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
          Diet Recommendation
        </h1>
        <p className="mt-2 text-muted-foreground">
          Fill in your details and we'll generate a science-backed, personalized meal plan.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleGenerate} className="form-card mb-10">
        {/* Section: Personal */}
        <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-foreground">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary">
            <User className="h-3.5 w-3.5" />
          </span>
          Personal Information
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-8">
          <label className={labelClass}>
            <span className={spanClass}>Age</span>
            <input type="number" min={2} max={120} value={form.age}
              onChange={(e) => update("age", +e.target.value)} className={fieldClass} />
          </label>
          <label className={labelClass}>
            <span className={spanClass}>Height (cm)</span>
            <input type="number" min={50} max={300} value={form.height}
              onChange={(e) => update("height", +e.target.value)} className={fieldClass} />
          </label>
          <label className={labelClass}>
            <span className={spanClass}>Weight (kg)</span>
            <input type="number" min={10} max={300} value={form.weight}
              onChange={(e) => update("weight", +e.target.value)} className={fieldClass} />
          </label>
          <label className={labelClass}>
            <span className={spanClass}>Gender</span>
            <select value={form.gender} onChange={(e) => update("gender", e.target.value)} className={fieldClass}>
              <option>Male</option>
              <option>Female</option>
            </select>
          </label>
        </div>

        {/* Section: Activity & Plan */}
        <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-foreground">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/10 text-accent">
            <Activity className="h-3.5 w-3.5" />
          </span>
          Activity & Goals
        </div>
        <div className="grid gap-5 sm:grid-cols-2 mb-8">
          <label className={labelClass}>
            <span className={spanClass}>Activity Level</span>
            <select value={form.activity} onChange={(e) => update("activity", e.target.value)} className={fieldClass}>
              {ACTIVITY_LEVELS.map((a) => <option key={a}>{a}</option>)}
            </select>
          </label>
          <label className={labelClass}>
            <span className={spanClass}>Weight Goal</span>
            <select value={form.plan} onChange={(e) => update("plan", e.target.value)} className={fieldClass}>
              {WEIGHT_LOSS_PLANS.map((p) => <option key={p.label}>{p.label}</option>)}
            </select>
          </label>
        </div>

        {/* Section: Meals */}
        <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-foreground">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500/10 text-blue-600">
            <Utensils className="h-3.5 w-3.5" />
          </span>
          Meal Frequency
        </div>
        <div className="mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Meals per day</span>
            <span className="pill-badge bg-primary/10 text-primary">{form.meals} meals</span>
          </div>
          <input type="range" min={3} max={5} value={form.meals}
            onChange={(e) => update("meals", +e.target.value as 3 | 4 | 5)}
            className="w-full accent-primary h-2 cursor-pointer" />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>3 meals</span><span>4 meals</span><span>5 meals</span>
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary text-base px-8 py-3 w-full sm:w-auto">
          {loading ? <><Loader2 className="h-4 w-4 animate-spin" />Generating Plan…</> : <><Sparkles className="h-4 w-4" />Generate Meal Plan</>}
        </button>
      </form>
      {error && (
        <div className="mb-6 rounded-2xl border border-destructive/30 bg-destructive/8 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      {mealPlan && (
        <div className="animate-fade-up space-y-8">
          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-2">
            <BMIDisplay bmi={mealPlan.bmi} />
            <CaloriesDisplay maintainCalories={mealPlan.maintain_calories} />
          </div>

          {/* Target calories banner */}
          <div className="rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-sm font-medium text-muted-foreground">Your Daily Target</div>
              <div className="font-display text-3xl font-bold gradient-text">{Math.round(mealPlan.target_calories)} kcal</div>
            </div>
            <div className="text-sm text-muted-foreground max-w-xs">
              Based on your TDEE of <strong>{Math.round(mealPlan.maintain_calories)} kcal</strong> adjusted for your weight goal.
            </div>
          </div>

          {/* Meals */}
          <div>
            <h2 className="mb-1 font-display text-2xl font-bold text-foreground flex items-center gap-2">
              <Utensils className="h-5 w-5 text-primary" /> Your Meal Plan
            </h2>
            <p className="mb-6 text-sm text-muted-foreground">Click a recipe card to select it for your daily nutrition summary.</p>
            <div className="space-y-8">
              {mealPlan.meals.map((meal) => (
                <div key={meal.meal_name}>
                  <div className="mb-3 flex items-center gap-3">
                    <div className="h-px flex-1 bg-border" />
                    <h3 className="font-display text-base font-semibold capitalize text-foreground px-3 py-1 rounded-full bg-primary/8 text-primary">
                      {meal.meal_name}
                    </h3>
                    <div className="h-px flex-1 bg-border" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {meal.recipes.map((recipe) => {
                      const isSelected = selectedPerMeal[meal.meal_name] === recipe.Name;
                      return (
                        <div
                          key={recipe.Name}
                          onClick={() => setSelectedPerMeal((prev) => ({ ...prev, [meal.meal_name]: recipe.Name }))}
                          className={`cursor-pointer rounded-2xl ring-2 transition-all ${isSelected ? "ring-primary scale-[1.01]" : "ring-transparent hover:ring-primary/30"}`}
                        >
                          <RecipeCard recipe={recipe} />
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nutrition overview */}
          {Object.keys(selectedPerMeal).length > 0 && summedNutrition && (
            <div className="form-card">
              <div className="flex items-center gap-2 mb-1">
                <BarChart3 className="h-5 w-5 text-primary" />
                <h2 className="font-display text-xl font-bold text-foreground">Nutritional Overview</h2>
              </div>
              <p className="text-sm text-muted-foreground mb-2">Combined nutrients from your selected recipes.</p>
              <div className="text-2xl font-bold gradient-text mb-4">{Math.round(summedNutrition.Calories)} kcal total</div>
              <NutritionPieChart nutritionData={summedNutrition} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
