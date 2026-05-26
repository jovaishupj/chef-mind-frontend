"use client";

import React, { useEffect } from "react";

import Image from "next/image";
import Link from "next/link";

import { motion } from "framer-motion";

import { ArrowLeft, Clock3, Heart, Sparkles } from "lucide-react";

import useFetch from "@/hooks/useFetch";

const RecipeGrid = ({
  type = "cuisine",
  value,
  fetchAction,
  backLink = "/Dashboard",
}) => {
  const { loading, data, fn } = useFetch(fetchAction);

  useEffect(() => {
    if (value) {
      const formattedValue = value.charAt(0).toUpperCase() + value.slice(1);

      fn(formattedValue);
      console.log(meals);
    }
  }, [value]);

  const meals = data?.meals || [];

  const displayName = value?.replace(/-/g, " ");
const formattedDisplayName = displayName.charAt(0).toUpperCase() + displayName.slice(1);
  return (
    <section className="min-h-screen bg-[#f7f2e8] px-6 py-14">
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="mb-14">
          {/* BACK BUTTON */}
          <Link
            href={backLink}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-yellow-200 bg-white px-5 py-3 text-sm font-bold text-stone-700 shadow-sm transition-all duration-300 hover:border-yellow-300 hover:bg-yellow-50 hover:text-stone-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>

          {/* TITLE */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-50 px-4 py-2 text-sm font-bold text-yellow-700">
                <Sparkles className="h-4 w-4" />
                Explore Recipes
              </div>

              <h1 className="text-5xl font-black tracking-tight text-stone-900 md:text-7xl">
                {formattedDisplayName   }

                <span className="ml-3 text-yellow-500">Recipes</span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-600">
                Discover delicious recipes crafted for your cravings. Smart
                cooking meets beautiful homemade meals.
              </p>
            </div>

            {/* COUNT */}
            <div className="rounded-[2rem] border border-yellow-200 bg-white px-6 py-5 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wide text-stone-500">
                Total Recipes
              </p>

              <h2 className="mt-1 text-4xl font-black text-stone-900">
                {meals.length}
              </h2>
            </div>
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="flex min-h-[350px] items-center justify-center">
            <div className="flex flex-col items-center gap-5">
              <div className="h-16 w-16 animate-spin rounded-full border-4 border-yellow-200 border-t-yellow-500" />

              <p className="text-lg font-semibold text-stone-600">
                Cooking delicious recipes...
              </p>
            </div>
          </div>
        )}

        {/* EMPTY */}
        {!loading && meals.length === 0 && (
          <div className="flex min-h-[350px] flex-col items-center justify-center rounded-[2rem] border border-dashed border-yellow-300 bg-white text-center">
            <div className="text-7xl">🍽️</div>

            <h3 className="mt-6 text-3xl font-black text-stone-900">
              No Recipes Found
            </h3>

            <p className="mt-3 max-w-md text-lg text-stone-500">
              We couldn't find recipes for this category right now.
            </p>
          </div>
        )}

        {/* GRID */}
        {/* GRID */}
        {!loading && meals.length > 0 && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {meals.map((meal, index) => {
              const area = meal?.strArea || "Global";

              return (
                <motion.div
                  key={meal.idMeal}
                  initial={{
                    opacity: 0,
                    y: 40,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.04,
                  }}
                  whileHover={{
                    y: -8,
                  }}
                  className="group"
                >
                  <Link
                    href={`/recipe?cook=${encodeURIComponent(meal.strMeal)}`}
                    className="flex h-full flex-col overflow-hidden rounded-[2rem] border border-yellow-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                  >
                    {/* IMAGE */}
                    <div className="relative h-72 overflow-hidden">
                      <Image
                        src={meal.strMealThumb}
                        alt={meal.strMeal}
                        fill
                        sizes="(max-width:768px) 100vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      {/* AREA */}
                      <div className="absolute left-5 top-5 rounded-full bg-white/95 px-5 py-2 text-sm font-bold text-stone-800 shadow-lg backdrop-blur">
                        🌍 {area}
                      </div>

                      {/* HOVER */}
                      <div className="absolute inset-x-0 bottom-5 flex justify-center opacity-0 transition duration-300 group-hover:opacity-100">
                        <div className="rounded-full bg-black/75 px-5 py-3 text-sm font-bold text-white backdrop-blur-md">
                          Click to view recipe ✨
                        </div>
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div className="flex flex-1 items-start p-6">
                      <h3 className="line-clamp-2 min-h-[72px] text-xl font-black leading-tight text-stone-900 transition-colors duration-300 group-hover:text-yellow-600">
                        {meal.strMeal}
                      </h3>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default RecipeGrid;
