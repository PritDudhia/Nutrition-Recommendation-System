# Nutrition Recommendation System

<div align="center">
  <img src="logo.png" width="100" alt="Logo"/>
  <h4>A full-stack AI-powered nutrition and diet recommendation web app.</h4>
</div>

**🌐 Live Demo:** [https://huggingface.co/spaces/Prit999999999/nutrition-recommendation-system](https://huggingface.co/spaces/Prit999999999/nutrition-recommendation-system)

---

## Overview

A full-stack nutrition recommendation system that generates personalized meal plans based on user health data (age, weight, height, activity level) or custom nutritional targets. The recommendation engine uses a content-based approach with cosine similarity over nutritional vectors to find the closest matching recipes from a dataset of 500,000+ Food.com recipes.

**Key features:**
- Automatic meal plan generation from personal health metrics (BMI, BMR, TDEE)
- Custom food search by nutritional values and ingredients
- Configurable weight goal plans (maintain, mild loss, moderate loss, extreme loss)
- Interactive nutritional breakdown charts
- Fully interactive Architecture and Tech Stack visualizations

---

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React 18, TypeScript, Tailwind CSS, Vite |
| Backend API | FastAPI 0.115, Python 3.12 |
| ML / Recommendation | scikit-learn 1.4 (NearestNeighbors, cosine similarity) |
| Data processing | pandas 2.2, numpy 1.26 |
| Containerization | Docker, Docker Compose |
| Web Server | Nginx 1.27 |

---

## How It Works

### Recommendation Engine

Recipes are embedded as 9-dimensional nutritional vectors (Calories, Fat, Saturated Fat, Cholesterol, Sodium, Carbohydrates, Fiber, Sugar, Protein). A `NearestNeighbors` model with cosine similarity finds the closest recipes to a given target vector.

### Automatic Meal Plan (`/generate-meal-plan/`)

1. **BMI** — weight(kg) / height(m)²
2. **BMR** — Mifflin-St Jeor equation
3. **TDEE** — BMR × activity multiplier
4. **Target calories** — TDEE × weight-loss factor
5. Calories distributed across meals (35/40/25% for 3 meals, etc.)
6. Per-meal nutrition vectors passed to the nearest-neighbor model

### Ingredient Filtering

At startup, each recipe's ingredient list is pre-parsed into a `frozenset` of lowercase strings — enabling fast set-based filtering on every request.

---

## Dataset

Food.com recipes dataset — 500,000+ recipes.

**Download:** [Kaggle — Food.com Recipes and Reviews](https://www.kaggle.com/datasets/irkaal/foodcom-recipes-and-reviews?select=recipes.csv)

Place the downloaded `recipes.csv` (renamed to `dataset.csv`, gzip-compressed) in the `Data/` folder. The dataset is already included in this project at `Data/dataset.csv`.

---

## Setup

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and Docker Compose

### Run with Docker Compose

**Build and start:**

```bash
docker compose up --build -d
```

Open **http://localhost** in your browser.

> The backend loads the ~95MB dataset at startup — first boot takes ~30–60 seconds.

**Stop:**

```bash
docker compose down
```

---

## API Reference

Interactive docs at **http://localhost:8080/docs** when running.

### `POST /generate-meal-plan/`

Generates a full daily meal plan from personal health data.

```json
{
  "age": 28,
  "height": 175,
  "weight": 70,
  "gender": "Male",
  "activity": "Moderate exercise (3-5 days/wk)",
  "number_of_meals": 3,
  "weight_loss": "Maintain weight"
}
```

### `POST /predict/`

Finds recipes matching a custom 9-value nutrition vector.

```json
{
  "nutrition_input": [500, 20, 3, 50, 800, 60, 8, 5, 30],
  "ingredients": ["chicken", "garlic"],
  "params": {"n_neighbors": 5, "return_distance": false}
}
```

---

## License

Apache License 2.0
