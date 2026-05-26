"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bookmark,
  Sparkles,
  RefreshCw,
  PackageOpen,
  BookmarkX,
  ChefHat,
  Crown,
  Loader2,
  Clock,
  Users,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import useFetch from "@/hooks/useFetch";
import RecipieCard from "@/components/RecipieCard";
import {
  getSavedRecipes,
  getRecipesByPantryIngredients,
  removeRecipeFromCollection,
} from "@/actions/recipe.actions";
import { toast } from "sonner";

// ── helpers ────────────────────────────────────────────────────────────────

function formatTime(min) {
  if (!min) return null;
  if (min < 60) return `${min}m`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
}

// ── animation presets ──────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

// ── skeleton card ──────────────────────────────────────────────────────────

const SkeletonCard = () => (
  <div className="overflow-hidden rounded-3xl border border-yellow-100 bg-white shadow-sm">
    <div className="h-44 animate-pulse bg-gradient-to-br from-yellow-50 to-amber-50" />
    <div className="space-y-3 p-5">
      <div className="h-3 w-20 animate-pulse rounded-full bg-stone-100" />
      <div className="h-5 w-3/4 animate-pulse rounded-xl bg-stone-100" />
      <div className="h-3 w-full animate-pulse rounded-full bg-stone-50" />
      <div className="mt-4 h-10 animate-pulse rounded-2xl bg-yellow-100" />
    </div>
  </div>
);

// ── saved recipe card ──────────────────────────────────────────────────────

const SavedRecipeCard = ({ recipe, onRemove, removeLoading }) => {
  const totalTime = (recipe.prepTime || 0) + (recipe.cookTime || 0);

  return (
    <motion.div
      variants={fadeUp}
      layout
      className="group flex flex-col overflow-hidden rounded-3xl border border-yellow-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-yellow-200 hover:shadow-lg hover:shadow-yellow-100/60"
    >
      {/* Image or gradient */}
      <div className="relative h-44 overflow-hidden">
        {recipe.imageUrl ? (
          <Image
            src={recipe.imageUrl}
            alt={recipe.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-yellow-100 to-amber-50">
            <ChefHat className="h-12 w-12 text-amber-300" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        {/* Category pill */}
        {recipe.category && (
          <div className="absolute bottom-3 left-3 rounded-full bg-yellow-300 px-3 py-1 text-xs font-black text-stone-800 shadow-sm">
            {capitalize(recipe.category)}
          </div>
        )}

        {/* Remove button */}
        <button
          onClick={() => onRemove(recipe.id)}
          disabled={removeLoading}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-sm transition-all hover:bg-red-500/80 group-hover:opacity-100 disabled:opacity-50"
          title="Remove from saved"
        >
          {removeLoading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <BookmarkX className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        {recipe.cuisine && (
          <span className="mb-2 inline-flex self-start rounded-full bg-yellow-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-yellow-200">
            {capitalize(recipe.cuisine)}
          </span>
        )}

        <h3 className="line-clamp-2 text-base font-black leading-snug text-stone-800">
          {recipe.title}
        </h3>

        {recipe.description && (
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-500">
            {recipe.description}
          </p>
        )}

        {/* Meta */}
        <div className="mt-3 flex items-center gap-3 text-xs text-stone-500">
          {totalTime > 0 && (
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-amber-500" />
              <span className="font-semibold">{formatTime(totalTime)}</span>
            </div>
          )}
          {recipe.servings && (
            <div className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-amber-500" />
              <span className="font-semibold">{recipe.servings} servings</span>
            </div>
          )}
        </div>

        <div className="flex-1" />

        <Link
          href={`/recipe?cook=${encodeURIComponent(recipe.title)}`}
          className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-yellow-300 py-3 text-sm font-black text-stone-800 shadow-sm transition-all hover:bg-yellow-400 hover:shadow-md hover:shadow-yellow-200"
        >
          <ChefHat className="h-4 w-4" />
          Cook This
        </Link>
      </div>
    </motion.div>
  );
};

// ── main page ──────────────────────────────────────────────────────────────

export default function RecipesPage() {
  const [activeTab, setActiveTab] = useState("saved");
  const [aiSearched, setAiSearched] = useState(false);
  const [removingId, setRemovingId] = useState(null);

  // Saved recipes
  const { data: savedData, loading: savedLoading, fn: fetchSaved, setData: setSavedData } = useFetch(getSavedRecipes);

  // AI suggestions
  const { data: aiData, loading: aiLoading, fn: fetchAI } = useFetch(getRecipesByPantryIngredients);

  // Remove saved recipe
  const { fn: doRemove } = useFetch(removeRecipeFromCollection);

  // Load saved recipes on mount
  useEffect(() => {
    fetchSaved();
  }, []);

  // Load AI suggestions when user switches to that tab (once)
  useEffect(() => {
    if (activeTab === "ai" && !aiSearched) {
      setAiSearched(true);
      fetchAI();
    }
  }, [activeTab]);

  const savedRecipes = savedData?.recipes ?? [];
  const aiRecipes = (aiData?.recipes ?? []).slice(0, 5);
  const isPro = aiData?.recommendationsLimit === "unlimited";
  const emptyPantry = aiData && !aiData.success;

  const handleRemove = async (recipeId) => {
    setRemovingId(recipeId);
    const fd = new FormData();
    fd.append("recipeId", recipeId);
    const res = await doRemove(fd);
    if (res?.success) {
      toast.success("Recipe removed from saved");
      // Optimistically remove from local state
      setSavedData((prev) =>
        prev ? { ...prev, recipes: prev.recipes.filter((r) => r.id !== recipeId) } : prev
      );
    }
    setRemovingId(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fffdf6] via-[#fff8e8] to-[#fffdf6]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* ── PAGE HEADER ── */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-yellow-200 bg-white px-4 py-1.5 text-sm font-semibold text-amber-700 shadow-sm">
              <ChefHat className="h-4 w-4 text-yellow-500" />
              Recipe Collection
            </div>
            <h1 className="text-4xl font-black text-stone-800">My Recipes</h1>
            <p className="mt-1 text-sm text-stone-500">
              Saved recipes &amp; AI-powered suggestions from your pantry
            </p>
          </div>

          <Link
            href="/how-to-cook"
            className="flex items-center gap-2 rounded-full bg-yellow-300 px-6 py-3 text-sm font-black text-stone-800 shadow-lg shadow-yellow-200 transition-all hover:-translate-y-0.5 hover:bg-yellow-400"
          >
            <Sparkles className="h-4 w-4" />
            Find a Recipe
          </Link>
        </div>

        {/* ── TABS ── */}
        <div className="mt-8 flex gap-1 rounded-2xl bg-stone-100 p-1 w-fit">
          {[
            { id: "saved", label: "Saved Recipes",    Icon: Bookmark  },
            { id: "ai",    label: "AI Suggestions",   Icon: Sparkles  },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-all duration-200 ${
                activeTab === id
                  ? "bg-white text-stone-800 shadow-sm"
                  : "text-stone-500 hover:text-stone-700"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
              {id === "saved" && savedData && (
                <span className={`rounded-full px-2 py-0.5 text-xs font-black ${activeTab === id ? "bg-yellow-300 text-stone-800" : "bg-stone-200 text-stone-600"}`}>
                  {savedRecipes.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ══════════════════════════════════════
            SAVED RECIPES TAB
        ══════════════════════════════════════ */}
        <AnimatePresence mode="wait">
          {activeTab === "saved" && (
            <motion.div
              key="saved"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-8"
            >
              {/* Loading */}
              {savedLoading && (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
                </div>
              )}

              {/* Empty */}
              {!savedLoading && savedRecipes.length === 0 && (
                <div className="flex flex-col items-center justify-center gap-6 py-20 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-yellow-100 shadow-lg shadow-yellow-100">
                    <Bookmark className="h-12 w-12 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-stone-800">No saved recipes yet</h3>
                    <p className="mt-2 max-w-sm text-stone-500">
                      Open any recipe and click &quot;Save Recipe&quot; to add it to your collection.
                    </p>
                  </div>
                  <Link
                    href="/how-to-cook"
                    className="flex items-center gap-2 rounded-full bg-yellow-300 px-8 py-4 font-black text-stone-800 shadow-lg shadow-yellow-200 transition-all hover:-translate-y-0.5 hover:bg-yellow-400"
                  >
                    <Sparkles className="h-5 w-5" />
                    Find Recipes to Save
                  </Link>
                </div>
              )}

              {/* Grid */}
              {!savedLoading && savedRecipes.length > 0 && (
                <>
                  <p className="mb-5 text-sm font-semibold text-stone-500">
                    {savedRecipes.length} saved recipe{savedRecipes.length !== 1 ? "s" : ""}
                  </p>
                  <motion.div
                    variants={stagger}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {savedRecipes.map((recipe) => (
                      <SavedRecipeCard
                        key={recipe.id}
                        recipe={recipe}
                        onRemove={handleRemove}
                        removeLoading={removingId === recipe.id}
                      />
                    ))}
                  </motion.div>
                </>
              )}
            </motion.div>
          )}

          {/* ══════════════════════════════════════
              AI SUGGESTIONS TAB
          ══════════════════════════════════════ */}
          {activeTab === "ai" && (
            <motion.div
              key="ai"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-8"
            >
              {/* Toolbar */}
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-stone-700">
                    AI picks based on your pantry ingredients
                  </p>
                  {aiData?.ingredientsUsed && (
                    <p className="mt-0.5 text-xs text-stone-400 line-clamp-1">
                      Using: {aiData.ingredientsUsed}
                    </p>
                  )}
                </div>
                {aiSearched && !emptyPantry && (
                  <button
                    onClick={() => fetchAI()}
                    disabled={aiLoading}
                    className="flex items-center gap-2 rounded-full border-2 border-yellow-200 bg-white px-4 py-2 text-xs font-bold text-stone-700 shadow-sm transition-all hover:border-yellow-400 hover:bg-yellow-50 disabled:opacity-50"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${aiLoading ? "animate-spin" : ""}`} />
                    Refresh
                  </button>
                )}
              </div>

              {/* Loading */}
              {aiLoading && (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {[...Array(5)].map((_, i) => <SkeletonCard key={i} />)}
                </div>
              )}

              {/* Empty pantry */}
              {!aiLoading && emptyPantry && (
                <div className="flex flex-col items-center justify-center gap-6 py-20 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-yellow-100 shadow-lg shadow-yellow-100">
                    <PackageOpen className="h-12 w-12 text-amber-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-stone-800">Your pantry is empty</h3>
                    <p className="mt-2 max-w-sm text-stone-500">
                      Add ingredients to your pantry and AI will suggest personalized recipes.
                    </p>
                  </div>
                  <Link
                    href="/pantry"
                    className="flex items-center gap-2 rounded-full bg-yellow-300 px-8 py-4 font-black text-stone-800 shadow-lg shadow-yellow-200 transition-all hover:-translate-y-0.5 hover:bg-yellow-400"
                  >
                    Go to My Pantry
                  </Link>
                </div>
              )}

              {/* AI recipe cards */}
              {!aiLoading && aiRecipes.length > 0 && (
                <>
                  <motion.div
                    variants={stagger}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {aiRecipes.map((recipe, idx) => (
                      <motion.div key={`${recipe.title}-${idx}`} variants={fadeUp}>
                        <RecipieCard
                          title={recipe.title}
                          description={recipe.description}
                          category={recipe.category}
                          cuisine={recipe.cuisine}
                          prepTime={recipe.prepTime}
                          cookTime={recipe.cookTime}
                          servings={recipe.servings}
                          matchPercentage={recipe.matchPercentage}
                          missingIngredients={recipe.missingIngredients || []}
                          image={recipe.imageUrl}
                          href={`/recipe?cook=${encodeURIComponent(recipe.title)}`}
                          showImage={!!recipe.imageUrl}
                        />
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Upgrade banner */}
                  {!isPro && (
                    <div className="mt-10 overflow-hidden rounded-3xl border border-yellow-200 bg-gradient-to-r from-[#fff8e8] to-[#fffdf6] p-8 shadow-lg shadow-yellow-100/50">
                      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-300">
                            <Crown className="h-6 w-6 text-stone-800" />
                          </div>
                          <div>
                            <h3 className="font-black text-stone-800">Unlock Unlimited Suggestions</h3>
                            <p className="text-sm text-stone-600">Free plan: 5 AI suggestions/month. Pro: unlimited daily.</p>
                          </div>
                        </div>
                        <Link
                          href="/#pricing"
                          className="flex shrink-0 items-center gap-2 rounded-full bg-yellow-300 px-6 py-3 text-sm font-black text-stone-800 shadow-md transition-all hover:bg-yellow-400"
                        >
                          <Sparkles className="h-4 w-4" />
                          Upgrade to Pro
                        </Link>
                      </div>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
