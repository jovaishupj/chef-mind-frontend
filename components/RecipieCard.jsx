"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Users, ChefHat, AlertCircle, CheckCircle2 } from "lucide-react";
import fetchRecipeImage from "@/actions/recipe.actions";
import useFetch from "@/hooks/useFetch";

// ── helpers ────────────────────────────────────────────────────────────────

const CATEGORY_META = {
  breakfast: { emoji: "☀️", gradient: "from-orange-100 to-yellow-50" },
  lunch: { emoji: "🥗", gradient: "from-green-100 to-emerald-50" },
  dinner: { emoji: "🍽️", gradient: "from-indigo-100 to-blue-50" },
  snack: { emoji: "🧀", gradient: "from-purple-100 to-pink-50" },
  dessert: { emoji: "🍰", gradient: "from-pink-100 to-rose-50" },
};

function getMatchColors(pct) {
  if (pct >= 90) return "bg-green-100 text-green-700";
  if (pct >= 75) return "bg-yellow-100 text-amber-700";
  return "bg-orange-100 text-orange-700";
}

function formatTime(minutes) {
  if (!minutes) return null;
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ── component ──────────────────────────────────────────────────────────────

const RecipieCard = ({
  title,
  description,
  category,
  cuisine,
  prepTime,
  cookTime,
  servings,
  matchPercentage,
  missingIngredients = [],
  image,
  href,
  showImage,
}) => {
  const meta = CATEGORY_META[category?.toLowerCase()] ?? {
    emoji: "🍴",
    gradient: "from-yellow-100 to-amber-50",
  };

  const totalTime = (prepTime || 0) + (cookTime || 0);
  const matchPct = Math.round(matchPercentage);

  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-yellow-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-yellow-200 hover:shadow-lg hover:shadow-yellow-100/60">

      {/* ── CARD BODY ── */}
      <div className="flex flex-1 flex-col p-5">
        {/* Cuisine chip */}
        {cuisine && (
          <span className="mb-2 inline-flex self-start rounded-full bg-yellow-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-yellow-200">
            {capitalize(cuisine)}
          </span>
        )}

        {/* Title */}
        <h3 className="text-lg font-black text-stone-800 leading-snug line-clamp-2">
          {title}
        </h3>

        {/* Description */}
        {description && (
          <p className="mt-1.5 text-sm text-stone-500 line-clamp-2 leading-relaxed">
            {description}
          </p>
        )}

        {/* Meta row */}
        <div className="mt-3 flex items-center gap-4 text-xs text-stone-500">
          {totalTime > 0 && (
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-amber-500" />
              <span className="font-semibold">{formatTime(totalTime)}</span>
            </div>
          )}
          {servings && (
            <div className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-amber-500" />
              <span className="font-semibold">{servings} servings</span>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="my-4 h-px bg-yellow-50" />

        {/* Missing ingredients */}
        {missingIngredients.length === 0 ? (
          <div className="flex items-center gap-2 text-xs font-semibold text-green-600">
            <CheckCircle2 className="h-4 w-4" />
            All ingredients available
          </div>
        ) : (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-500">
              <AlertCircle className="h-3.5 w-3.5 text-amber-500" />
              Missing {missingIngredients.length} ingredient
              {missingIngredients.length !== 1 ? "s" : ""}
            </div>
            <div className="flex flex-wrap gap-1">
              {missingIngredients.map((ing) => (
                <span
                  key={ing}
                  className="rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-600"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* CTA */}
        <Link
          href={href}
          className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-yellow-300 py-3 text-sm font-black text-stone-800 shadow-sm transition-all duration-200 hover:bg-yellow-400 hover:shadow-md hover:shadow-yellow-200"
        >
          <ChefHat className="h-4 w-4" />
          Cook This
        </Link>
      </div>
    </div>
  );
};

export default RecipieCard;
