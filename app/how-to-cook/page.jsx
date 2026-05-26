"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, ChefHat, Sparkles, ArrowRight, Flame, ArrowLeft } from "lucide-react";
import Link from "next/link";

const QUICK_PICKS = [
  { name: "Butter Chicken",       emoji: "🍗" },
  { name: "Pasta Carbonara",      emoji: "🍝" },
  { name: "Sushi Rolls",          emoji: "🍱" },
  { name: "Caesar Salad",         emoji: "🥗" },
  { name: "Beef Tacos",           emoji: "🌮" },
  { name: "Chocolate Lava Cake",  emoji: "🍰" },
  { name: "Tom Yum Soup",         emoji: "🍜" },
  { name: "Margherita Pizza",     emoji: "🍕" },
  { name: "Vegetable Stir Fry",   emoji: "🥦" },
  { name: "French Omelette",      emoji: "🍳" },
  { name: "Beef Burrito",         emoji: "🌯" },
  { name: "Tiramisu",             emoji: "☕" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

export default function HowToCookPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const navigate = (name) => {
    if (!name.trim()) return;
    router.push(`/recipe?cook=${encodeURIComponent(name.trim())}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fffdf6] via-[#fff8e8] to-[#fffdf6]">

      {/* Decorative blobs */}
      <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 rounded-full bg-yellow-200/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-amber-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-2xl px-4 pb-20 pt-12 sm:px-6">

        {/* Back */}
        <Link
          href="/Dashboard"
          className="mb-10 inline-flex items-center gap-2 rounded-full border border-yellow-200 bg-white px-4 py-2 text-sm font-semibold text-stone-600 shadow-sm transition-all hover:border-yellow-300 hover:bg-yellow-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        {/* HERO TEXT */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="text-center"
        >
          <motion.div variants={fadeUp} className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-200 bg-white px-4 py-2 text-sm font-semibold text-amber-700 shadow-sm">
            <Flame className="h-4 w-4 text-yellow-500" />
            AI Recipe Generator
          </motion.div>

          <motion.div variants={fadeUp} className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-yellow-300 shadow-xl shadow-yellow-200">
            <ChefHat className="h-10 w-10 text-stone-800" />
          </motion.div>

          <motion.h1 variants={fadeUp} className="text-4xl font-black text-stone-800 md:text-5xl">
            What do you want
            <span className="block text-amber-500">to cook today?</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-4 text-stone-500">
            Type any dish name and our AI chef will generate the complete recipe — ingredients, step-by-step instructions, nutrition facts, and pro tips.
          </motion.p>
        </motion.div>

        {/* SEARCH FORM */}
        <motion.form
          variants={fadeUp}
          initial="hidden"
          animate="show"
          onSubmit={(e) => { e.preventDefault(); navigate(query); }}
          className="mt-10"
        >
          <div className="flex overflow-hidden rounded-2xl border-2 border-yellow-200 bg-white shadow-xl shadow-yellow-100/60 focus-within:border-yellow-400">
            <div className="relative flex-1">
              <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
              <input
                autoFocus
                type="text"
                placeholder="e.g., Butter Chicken, Spaghetti Carbonara…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent py-4 pl-14 pr-4 text-base text-stone-800 placeholder-stone-400 outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={!query.trim()}
              className="flex items-center gap-2 bg-yellow-300 px-7 py-4 text-sm font-black text-stone-800 transition-all hover:bg-yellow-400 disabled:opacity-40"
            >
              <ArrowRight className="h-5 w-5" />
              <span className="hidden sm:inline">Find Recipe</span>
            </button>
          </div>
          <p className="mt-2 text-center text-xs text-stone-400">
            Press Enter or click Find Recipe
          </p>
        </motion.form>

        {/* QUICK PICKS */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mt-12"
        >
          <motion.p variants={fadeUp} className="mb-4 flex items-center justify-center gap-2 text-sm font-bold text-stone-500">
            <Sparkles className="h-4 w-4 text-yellow-400" />
            Popular Recipes
          </motion.p>

          <motion.div variants={stagger} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {QUICK_PICKS.map(({ name, emoji }) => (
              <motion.button
                key={name}
                variants={fadeUp}
                onClick={() => navigate(name)}
                className="group flex items-center gap-3 rounded-2xl border border-yellow-100 bg-white px-4 py-3 text-left text-sm font-semibold text-stone-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-yellow-300 hover:bg-yellow-50 hover:shadow-md hover:shadow-yellow-100"
              >
                <span className="text-xl">{emoji}</span>
                <span className="line-clamp-1">{name}</span>
              </motion.button>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
