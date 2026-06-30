import { useState } from "react";
import { Recipe, NUTRITION_COLUMNS } from "@/types/recipe";
import { Clock, ChevronDown, ChevronUp, UtensilsCrossed } from "lucide-react";

function formatDuration(iso: string): string {
  if (!iso) return "—";
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?/);
  if (!match) return iso;
  const hours = parseInt(match[1] ?? "0");
  const minutes = parseInt(match[2] ?? "0");
  const total = hours * 60 + minutes;
  return total > 0 ? `${total} min` : "—";
}

// Food emojis cycled by recipe name hash for a fun, colorful placeholder
const FOOD_EMOJIS = ["🍲","🥗","🍝","🥘","🍛","🍜","🥙","🌮","🍱","🥩","🍗","🥦","🍣","🥚","🫕","🍖","🥫","🫔"];
const GRADIENTS = [
  "linear-gradient(135deg,#f6d365,#fda085)",
  "linear-gradient(135deg,#a1c4fd,#c2e9fb)",
  "linear-gradient(135deg,#d4fc79,#96e6a1)",
  "linear-gradient(135deg,#fbc2eb,#a6c1ee)",
  "linear-gradient(135deg,#fddb92,#d1fdff)",
  "linear-gradient(135deg,#a18cd1,#fbc2eb)",
  "linear-gradient(135deg,#fccb90,#d57eeb)",
  "linear-gradient(135deg,#e0c3fc,#8ec5fc)",
  "linear-gradient(135deg,#f093fb,#f5576c)",
  "linear-gradient(135deg,#4facfe,#00f2fe)",
];

function getRecipeHash(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return hash;
}

interface RecipePlaceholderProps {
  name: string;
}

function RecipePlaceholder({ name }: RecipePlaceholderProps) {
  const hash = getRecipeHash(name);
  const gradient = GRADIENTS[hash % GRADIENTS.length];
  const emoji = FOOD_EMOJIS[hash % FOOD_EMOJIS.length];
  return (
    <div
      className="h-40 w-full flex items-center justify-center rounded-t-xl"
      style={{ background: gradient }}
    >
      <span style={{ fontSize: "3.5rem" }}>{emoji}</span>
    </div>
  );
}

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const showPlaceholder = !recipe.image_url || imgFailed;

  return (
    <div className="recipe-card">
      {showPlaceholder ? (
        <RecipePlaceholder name={recipe.Name} />
      ) : (
        <div className="h-40 overflow-hidden rounded-t-xl">
          <img
            src={recipe.image_url}
            alt={recipe.Name}
            className="h-full w-full object-cover"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        </div>
      )}
      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-card-foreground leading-tight">
            {recipe.Name}
          </h3>
          <span className="shrink-0 rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-accent-foreground">
            {Math.round(recipe.Calories)} cal
          </span>
        </div>

        <div className="mb-3 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {formatDuration(recipe.TotalTime)}
          </span>
          <span className="flex items-center gap-1">
            <UtensilsCrossed className="h-3.5 w-3.5" /> {recipe.RecipeIngredientParts.length} ingredients
          </span>
        </div>

        {/* Nutrition mini-bar */}
        <div className="mb-3 grid grid-cols-3 gap-2 text-xs">
          <div className="rounded-md bg-muted p-2 text-center">
            <div className="font-semibold text-foreground">{recipe.ProteinContent}g</div>
            <div className="text-muted-foreground">Protein</div>
          </div>
          <div className="rounded-md bg-muted p-2 text-center">
            <div className="font-semibold text-foreground">{recipe.CarbohydrateContent}g</div>
            <div className="text-muted-foreground">Carbs</div>
          </div>
          <div className="rounded-md bg-muted p-2 text-center">
            <div className="font-semibold text-foreground">{recipe.FatContent}g</div>
            <div className="text-muted-foreground">Fat</div>
          </div>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex w-full items-center justify-center gap-1 rounded-lg border bg-background py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted"
        >
          {expanded ? "Less" : "More"} details
          {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>

        {expanded && (
          <div className="mt-4 animate-fade-in space-y-4 text-sm">
            {/* Full nutrition */}
            <div>
              <h4 className="mb-2 font-semibold text-foreground">Nutritional Values</h4>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {NUTRITION_COLUMNS.map((col) => (
                  <div key={col} className="flex justify-between rounded bg-muted px-2 py-1">
                    <span className="text-muted-foreground">{col.replace('Content', '')}</span>
                    <span className="font-medium text-foreground">
                      {recipe[col as keyof Recipe] as number}{col === 'Calories' ? ' kcal' : 'g'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ingredients */}
            <div>
              <h4 className="mb-2 font-semibold text-foreground">Ingredients</h4>
              <ul className="list-inside list-disc space-y-0.5 text-muted-foreground">
                {recipe.RecipeIngredientParts.map((ing, i) => (
                  <li key={i}>{ing}</li>
                ))}
              </ul>
            </div>

            {/* Instructions */}
            <div>
              <h4 className="mb-2 font-semibold text-foreground">Instructions</h4>
              <ol className="list-inside list-decimal space-y-1 text-muted-foreground">
                {recipe.RecipeInstructions.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>

            {/* Time */}
            <div className="flex gap-4 text-xs text-muted-foreground">
              <span>Prep: {formatDuration(recipe.PrepTime)}</span>
              <span>Cook: {formatDuration(recipe.CookTime)}</span>
              <span>Total: {formatDuration(recipe.TotalTime)}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
