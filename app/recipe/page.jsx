"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Clock,
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Loader2,
  Lightbulb,
  Sparkles,
  Flame,
  Zap,
  Layers,
  Droplets,
  ChefHat,
} from "lucide-react";
import useFetch from "@/hooks/useFetch";
import {
  getOrGenerateRecipe,
  saveRecipeToCollection,
  removeRecipeFromCollection,
} from "@/actions/recipe.actions";
import { toast } from "sonner";

// ── constants ─────────────────────────────────────────────────────────────

const INGREDIENT_STYLES = {
  protein:   { label: "Protein",   bg: "bg-red-50",    text: "text-red-700",   dot: "bg-red-300" },
  vegetable: { label: "Vegetable", bg: "bg-green-50",  text: "text-green-700", dot: "bg-green-300" },
  spice:     { label: "Spice",     bg: "bg-amber-50",  text: "text-amber-700", dot: "bg-amber-300" },
  dairy:     { label: "Dairy",     bg: "bg-blue-50",   text: "text-blue-700",  dot: "bg-blue-300" },
  grain:     { label: "Grain",     bg: "bg-yellow-50", text: "text-amber-600", dot: "bg-yellow-300" },
  other:     { label: "Other",     bg: "bg-stone-50",  text: "text-stone-600", dot: "bg-stone-300" },
};

const NUTRITION_META = [
  { key: "calories", label: "Calories", unit: "kcal", Icon: Flame,   bg: "bg-orange-50", text: "text-orange-600", ring: "ring-orange-100" },
  { key: "protein",  label: "Protein",  unit: "g",    Icon: Zap,     bg: "bg-red-50",    text: "text-red-600",    ring: "ring-red-100" },
  { key: "carbs",    label: "Carbs",    unit: "g",    Icon: Layers,  bg: "bg-yellow-50", text: "text-amber-600",  ring: "ring-yellow-100" },
  { key: "fat",      label: "Fat",      unit: "g",    Icon: Droplets,bg: "bg-blue-50",   text: "text-blue-600",   ring: "ring-blue-100" },
];

// ── helpers ───────────────────────────────────────────────────────────────

function groupByCategory(ingredients = []) {
  return ingredients.reduce((acc, ing) => {
    const cat = (ing.category || "Other").toLowerCase();
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(ing);
    return acc;
  }, {});
}

function formatTime(min) {
  if (!min) return "—";
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
}

// ── animation presets ─────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const stagger = (delay = 0.07) => ({
  hidden: {},
  show:   { transition: { staggerChildren: delay } },
});

// ── skeleton ──────────────────────────────────────────────────────────────

function RecipeSkeleton() {
  return (
    <div className="min-h-screen bg-[#fffdf6]">
      {/* Hero skeleton */}
      <div className="h-[460px] w-full animate-pulse bg-gradient-to-br from-yellow-100 via-amber-50 to-orange-50" />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[300px_1fr]">
          {/* Left skeleton */}
          <div className="space-y-4">
            {[120, 160, 140, 100].map((h, i) => (
              <div
                key={i}
                className="animate-pulse rounded-2xl bg-stone-100"
                style={{ height: h }}
              />
            ))}
          </div>
          {/* Right skeleton */}
          <div className="space-y-5">
            {[80, 100, 90, 110, 80].map((h, i) => (
              <div
                key={i}
                className="animate-pulse rounded-2xl bg-stone-100"
                style={{ height: h }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── recipe content ────────────────────────────────────────────────────────

function RecipeContent() {
  const searchParams   = useSearchParams();
  const recipeName     = searchParams.get("cook") || "";

  const [isSaved,   setIsSaved]   = useState(false);
  const [recipeId,  setRecipeId]  = useState(null);

  const { data, loading, fn: fetchRecipe } = useFetch(getOrGenerateRecipe);
  const { loading: saveLoading,   fn: doSave }   = useFetch(saveRecipeToCollection);
  const { loading: removeLoading, fn: doRemove } = useFetch(removeRecipeFromCollection);

  useEffect(() => {
     console.log(recipeName)
    if (!recipeName) return;
    
    const fd = new FormData();
    fd.append("recipeName", recipeName);
    fetchRecipe(fd);
  }, [recipeName]);

  useEffect(() => {
    console.log(data)
    if (data?.success) {
      setIsSaved(data.isSaved ?? false);
      setRecipeId(data.recipeId ?? null);
    }
  }, [data]);

  const handleSaveToggle = async () => {
    if (!recipeId) return;
    const fd = new FormData();
    fd.append("recipeId", recipeId);
    if (isSaved) {
      const res = await doRemove(fd);
      if (res?.success) { setIsSaved(false); toast.success("Removed from collection"); }
    } else {
      const res = await doSave(fd);
      if (res?.success) { setIsSaved(true); toast.success("Saved to your collection!"); }
    }
  };

  // ── guard states ──────────────────────────────────────────────────────

  if (!recipeName) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#fffdf6]">
        <ChefHat className="h-12 w-12 text-amber-300" />
        <p className="text-stone-500">No recipe specified.</p>
        <Link href="/recipes" className="text-sm font-bold text-amber-600 hover:underline">
          ← Browse recipes
        </Link>
      </div>
    );
  }

  if (!data || loading) return <RecipeSkeleton />;

  if (!data.success) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#fffdf6]">
        <p className="text-stone-500">Could not load this recipe. Please try again.</p>
        <Link href="/recipes" className="text-sm font-bold text-amber-600 hover:underline">
          ← Browse recipes
        </Link>
      </div>
    );
  }

  const recipe = data.recipe;
  const groups = groupByCategory(recipe.ingredients);

  // ── render ────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fffdf6] to-white">

      {/* ════════════════════════════════════════
          HERO
      ════════════════════════════════════════ */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative h-[460px] w-full overflow-hidden"
      >
        {/* Background image / gradient */}
        {recipe.imageUrl ? (
          <Image
            src={recipe.imageUrl}
            alt={recipe.title}
            fill
            priority
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-200 via-amber-100 to-orange-100">
            {/* Decorative blobs */}
            <div className="absolute left-10 top-10 h-64 w-64 rounded-full bg-yellow-300/30 blur-3xl" />
            <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-amber-200/30 blur-3xl" />
            <div className="flex h-full items-center justify-center opacity-10">
              <ChefHat className="h-48 w-48 text-stone-800" />
            </div>
          </div>
        )}

        {/* Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

        {/* Top bar */}
        <div className="absolute left-0 right-0 top-0 flex items-center justify-between p-5 sm:p-7">
          <Link
            href="/recipes"
            className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/25"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>

          <button
            onClick={handleSaveToggle}
            disabled={saveLoading || removeLoading || !recipeId}
            className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/25 disabled:opacity-50"
          >
            {(saveLoading || removeLoading) ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : isSaved ? (
              <BookmarkCheck className="h-4 w-4 fill-white" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
            {isSaved ? "Saved" : "Save Recipe"}
          </button>
        </div>

        {/* Hero text (bottom) */}
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          animate="show"
          className="absolute bottom-0 left-0 right-0 p-6 sm:p-10"
        >
          {/* Category + cuisine chips */}
          <motion.div variants={fadeUp} className="mb-3 flex flex-wrap gap-2">
            {recipe.category && (
              <span className="rounded-full bg-yellow-300 px-3 py-1 text-xs font-black text-stone-800 shadow-sm">
                {capitalize(recipe.category)}
              </span>
            )}
            {recipe.cuisine && (
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {capitalize(recipe.cuisine)} Cuisine
              </span>
            )}
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={fadeUp}
            className="text-4xl font-black text-white drop-shadow-sm md:text-5xl lg:text-6xl"
          >
            {recipe.title}
          </motion.h1>

          {/* Description */}
          {recipe.description && (
            <motion.p
              variants={fadeUp}
              className="mt-2 max-w-2xl text-sm text-white/80 md:text-base"
            >
              {recipe.description}
            </motion.p>
          )}

          {/* Stat pills */}
          <motion.div variants={fadeUp} className="mt-4 flex flex-wrap gap-2.5">
            {[
              { label: "Prep",   value: formatTime(recipe.prepTime)  },
              { label: "Cook",   value: formatTime(recipe.cookTime)  },
              { label: "Serves", value: recipe.servings ? `${recipe.servings}` : "—" },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1.5 text-sm text-white backdrop-blur-sm"
              >
                <Clock className="h-3.5 w-3.5 opacity-70" />
                <span className="font-semibold">{label}:</span>
                <span>{value}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.section>

      {/* ════════════════════════════════════════
          CONTENT GRID
      ════════════════════════════════════════ */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[300px_1fr]">

          {/* ────────────────────────────────────
              LEFT SIDEBAR
          ──────────────────────────────────── */}
          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">

            {/* Ingredients */}
            <motion.div
              variants={stagger(0.06)}
              initial="hidden"
              animate="show"
            >
              <motion.h2 variants={fadeUp} className="mb-5 flex items-center gap-2 text-xl font-black text-stone-800">
                <span className="text-2xl">🧺</span>
                Ingredients
              </motion.h2>

              <div className="space-y-3">
                {Object.entries(groups).map(([cat, items]) => {
                  const s = INGREDIENT_STYLES[cat] ?? INGREDIENT_STYLES.other;
                  return (
                    <motion.div
                      key={cat}
                      variants={fadeUp}
                      className={`rounded-2xl p-4 ${s.bg}`}
                    >
                      <p className={`mb-2.5 text-[10px] font-black uppercase tracking-widest ${s.text}`}>
                        {s.label}
                      </p>
                      <ul className="space-y-2">
                        {items.map((ing) => (
                          <li key={ing.item} className="flex items-center gap-2 text-sm">
                            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${s.dot}`} />
                            <span className="flex-1 text-stone-700">{ing.item}</span>
                            <span className="text-xs font-semibold text-stone-500">{ing.amount}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Nutrition */}
            {recipe.nutrition && (
              <motion.div
                variants={stagger(0.09)}
                initial="hidden"
                animate="show"
              >
                <motion.h2 variants={fadeUp} className="mb-4 flex items-baseline gap-2 text-xl font-black text-stone-800">
                  <span className="text-2xl">📊</span>
                  Nutrition
                  <span className="text-xs font-semibold text-stone-400">per serving</span>
                </motion.h2>

                <div className="grid grid-cols-2 gap-3">
                  {NUTRITION_META.map(({ key, label, unit, Icon, bg, text, ring }) => (
                    <motion.div
                      key={key}
                      variants={fadeUp}
                      className={`flex flex-col items-center rounded-2xl p-4 ring-1 ${bg} ${ring}`}
                    >
                      <Icon className={`mb-1.5 h-5 w-5 ${text}`} />
                      <p className={`text-2xl font-black ${text}`}>
                        {recipe.nutrition[key] ?? "—"}
                      </p>
                      <p className="mt-0.5 text-xs text-stone-500">
                        {label}{recipe.nutrition[key] ? ` ${unit}` : ""}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </aside>

          {/* ────────────────────────────────────
              MAIN AREA
          ──────────────────────────────────── */}
          <main className="space-y-14">

            {/* Instructions */}
            <motion.section
              variants={stagger(0.09)}
              initial="hidden"
              animate="show"
            >
              <motion.h2 variants={fadeUp} className="mb-6 flex items-center gap-2 text-xl font-black text-stone-800">
                <span className="text-2xl">👨‍🍳</span>
                Instructions
              </motion.h2>

              <div className="space-y-4">
                {(recipe.instructions || []).map((step) => (
                  <motion.div
                    key={step.step}
                    variants={fadeUp}
                    className="group relative overflow-hidden rounded-2xl border border-yellow-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-yellow-200 hover:shadow-md hover:shadow-yellow-50/60"
                  >
                    {/* Yellow left accent on hover */}
                    <div className="absolute left-0 top-0 h-full w-1 rounded-l-2xl bg-yellow-300 opacity-0 transition-all duration-300 group-hover:opacity-100" />

                    {/* Step header */}
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow-300 text-sm font-black text-stone-800 shadow-sm">
                        {String(step.step).padStart(2, "0")}
                      </div>
                      <h3 className="font-black text-stone-800">{step.title}</h3>
                    </div>

                    {/* Instruction */}
                    <p className="pl-12 text-sm leading-relaxed text-stone-600">
                      {step.instruction}
                    </p>

                    {/* Tip callout */}
                    {step.tip && (
                      <div className="mt-4 ml-12 flex items-start gap-2.5 rounded-xl bg-amber-50 px-4 py-3">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                        <p className="text-xs leading-relaxed text-amber-800">
                          <span className="font-bold">Chef&apos;s tip: </span>
                          {step.tip}
                        </p>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Pro Tips */}
            {recipe.tips && recipe.tips.length > 0 && (
              <motion.section
                variants={stagger(0.08)}
                initial="hidden"
                animate="show"
              >
                <motion.h2 variants={fadeUp} className="mb-5 flex items-center gap-2 text-xl font-black text-stone-800">
                  <span className="text-2xl">✨</span>
                  Pro Tips
                </motion.h2>
                <div className="space-y-3">
                  {recipe.tips.map((tip, i) => (
                    <motion.div
                      key={i}
                      variants={fadeUp}
                      className="flex items-start gap-3 rounded-2xl border border-yellow-100 bg-gradient-to-r from-yellow-50 to-[#fffdf6] px-5 py-4 transition-all hover:border-yellow-200"
                    >
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400" />
                      <p className="text-sm text-stone-700">{tip}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Substitutions */}
            {recipe.substitutions && recipe.substitutions.length > 0 && (
              <motion.section
                variants={stagger(0.07)}
                initial="hidden"
                animate="show"
              >
                <motion.h2 variants={fadeUp} className="mb-5 flex items-center gap-2 text-xl font-black text-stone-800">
                  <span className="text-2xl">🔄</span>
                  Substitutions
                </motion.h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {recipe.substitutions.map((sub, i) => (
                    <motion.div
                      key={i}
                      variants={fadeUp}
                      className="rounded-2xl border border-stone-100 bg-white p-4 shadow-sm transition-all hover:border-yellow-100 hover:shadow-md hover:shadow-yellow-50"
                    >
                      <p className="mb-2 text-sm text-stone-500">
                        Instead of{" "}
                        <span className="font-bold text-amber-700">{sub.original}</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {(sub.alternatives || []).map((alt) => (
                          <span
                            key={alt}
                            className="rounded-full bg-yellow-50 px-2.5 py-0.5 text-xs font-semibold text-stone-700 ring-1 ring-yellow-200"
                          >
                            {alt}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Bottom CTA */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="overflow-hidden rounded-3xl border border-yellow-200 bg-gradient-to-br from-yellow-300 to-amber-300 p-8 shadow-xl shadow-yellow-200/50"
            >
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl font-black text-stone-800">Ready to cook?</h3>
                  <p className="text-sm text-stone-700">
                    Check out more recipes based on your pantry.
                  </p>
                </div>
                <Link
                  href="/recipes"
                  className="flex shrink-0 items-center gap-2 rounded-full bg-stone-800 px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-stone-700"
                >
                  <Sparkles className="h-4 w-4" />
                  More Recipes
                </Link>
              </div>
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
}

// ── page export ───────────────────────────────────────────────────────────

export default function RecipePage() {
  return (
    <Suspense fallback={<RecipeSkeleton />}>
      <RecipeContent />
    </Suspense>
  );
}
