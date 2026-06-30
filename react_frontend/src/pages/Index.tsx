import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, ChevronRight, Network, Layers, Database } from "lucide-react";
import logo from "@/assets/logo.png";



const stats = [
  { value: "500K+", label: "Recipes" },
  { value: "9", label: "Nutrients Tracked" },
  { value: "4", label: "Weight Plans" },
  { value: "100%", label: "Personalized" },
];

export default function Index() {
  return (
    <div className="min-h-[calc(100vh-4rem)] overflow-hidden">

      {/* ── Hero ── */}
      <section className="relative py-14 md:py-28">
        {/* Background blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute top-1/2 -left-32 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-primary/8 blur-2xl" />
        </div>

        <div className="container relative px-4">
          <div className="mx-auto max-w-3xl text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 text-sm font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered · 500K+ Recipes · Free
            </div>

            {/* Logo */}
            <div className="mb-6 flex justify-center">
              <div className="animate-float rounded-3xl bg-gradient-to-br from-primary/15 to-accent/15 p-4 ring-1 ring-primary/20">
                <img
                  src={logo}
                  alt="Nutrition Recommendation System"
                  className="h-20 w-20 object-contain"
                />
              </div>
            </div>

            {/* Headline */}
            <h1 className="mb-5 font-display text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Nutrition{" "}
              <span className="gradient-text">Recommendation</span>
              <br />System
            </h1>

            <p className="mb-8 text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
              Enter your health metrics and get a fully personalized meal plan in seconds — or search 500K+ recipes by exact nutritional targets.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <Link to="/diet" className="btn-primary text-base px-8 py-3 w-full sm:w-auto">
                Generate My Meal Plan <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/custom" className="btn-ghost text-base px-8 py-3 w-full sm:w-auto">
                Custom Search <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats strip ── */}
      <section className="border-y bg-card/60 backdrop-blur-sm py-8">
        <div className="container px-4">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-3xl font-bold gradient-text">{s.value}</div>
                <div className="mt-1 text-sm font-medium text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Explore section (replaces How it works) ── */}
      <section className="section-container">
        <div className="mx-auto max-w-2xl text-center mb-8">
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Explore the Project
          </h2>
          <p className="mt-3 text-muted-foreground">
            Dive into how everything is built and what powers it.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href="/architecture.html"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 to-primary/5 p-6 text-left transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1"
          >
            <div className="mb-3 inline-flex rounded-xl bg-primary/15 p-2.5">
              <Layers className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-display text-lg font-bold text-foreground mb-1">System Architecture</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Interactive visualization of how every component — browser, Nginx, FastAPI, ML model, and dataset — connects and communicates.
            </p>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
              View <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </a>

          <a
            href="/techstack.html"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/10 to-accent/5 p-6 text-left transition-all hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-1"
          >
            <div className="mb-3 inline-flex rounded-xl bg-accent/15 p-2.5">
              <Network className="h-6 w-6 text-accent" />
            </div>
            <h3 className="font-display text-lg font-bold text-foreground mb-1">Technology Stack</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Futuristic interactive ecosystem map of all 14 technologies — React, FastAPI, Python, scikit-learn, Docker, Nginx and more.
            </p>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
              View <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </a>

          <a
            href="/database.html"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-500/10 to-blue-400/5 p-6 text-left transition-all hover:border-blue-400/60 hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-1"
          >
            <div className="mb-3 inline-flex rounded-xl bg-blue-500/15 p-2.5">
              <Database className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-display text-lg font-bold text-foreground mb-1">Dataset Explorer</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Understand the 500K+ Food.com recipe dataset — columns, data types, how it's stored, and how the ML model uses it.
            </p>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
              View <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </a>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="container px-4 pb-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-accent p-8 md:p-12 text-center">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
          </div>
          <div className="relative">
            <img src={logo} alt="" className="mx-auto mb-4 h-14 w-14 object-contain opacity-90" />
            <h2 className="font-display text-3xl font-bold text-white mb-3">
              Ready to eat better?
            </h2>
            <p className="text-white/80 mb-6 max-w-md mx-auto">
              Takes less than 30 seconds to generate your personalized plan.
            </p>
            <Link
              to="/diet"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3 font-bold text-primary transition-all hover:scale-105 hover:shadow-xl"
            >
              Get Started Free <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
