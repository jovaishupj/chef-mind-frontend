import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  Clock3,
  Globe,
  Sparkles,
} from "lucide-react";

import { getRecipeOfTheDay } from "@/actions/mealdb.actions";

const RecipeOfTheDay = async () => {

  const data = await getRecipeOfTheDay();

  // Actual recipe object
  const recipe = data?.recipe;

  // Safety fallback
  if (!recipe) {
    return null;
  }

  return (
    <section className="bg-[#f8f6f1] px-6 py-24">
      
      <div className="mx-auto max-w-7xl">
        
        {/* TOP CONTENT */}
        <div className="max-w-4xl">
          
          {/* BADGE */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-50 px-4 py-2 text-sm font-bold uppercase tracking-wide text-yellow-700 shadow-sm">
            
            <Sparkles className="h-4 w-4" />

            <span>Recipe of the Day</span>
          </div>

          {/* HEADING */}
          <h2 className="text-5xl font-black leading-[1] tracking-tight text-stone-900 md:text-7xl">
            
            Fresh Recipes,

            <span className="ml-4 text-yellow-400">
              Served Daily
            </span>
          </h2>

          {/* SUBTEXT */}
          <p className="mt-8 max-w-3xl text-xl leading-relaxed text-stone-600">
            Discover comforting homemade meals from around the
            world. Cook smarter, waste less, and create delicious
            dishes with ingredients already in your kitchen.
          </p>
        </div>

        {/* MAIN CARD */}
        <div className="mt-16 overflow-hidden rounded-[2.5rem] border border-yellow-100 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
          
          <div className="grid lg:grid-cols-2">
            
            {/* IMAGE SIDE */}
            <div className="relative min-h-[550px] overflow-hidden">
              
              <Image
                src={
                  recipe?.strMealThumb ||
                  "/images/fallback-food.jpg"
                }
                alt={recipe?.strMeal || "Recipe image"}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              {/* IMAGE OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

              {/* TOP BADGE */}
              <div className="absolute left-6 top-6 rounded-full border border-yellow-300 bg-white/95 px-5 py-2 text-sm font-bold uppercase tracking-wide text-yellow-700 shadow-lg backdrop-blur">
                Today's Special
              </div>
            </div>

            {/* CONTENT SIDE */}
            <div className="flex flex-col justify-center bg-gradient-to-br from-white via-[#fffdf7] to-[#fff8e7] p-8 lg:p-14">
              
              {/* TAGS */}
              <div className="flex flex-wrap items-center gap-3">
                
                <div className="rounded-full border border-yellow-300 bg-yellow-50 px-4 py-2 text-sm font-semibold text-yellow-700">
                  {recipe?.strCategory || "Recipe"}
                </div>

                <div className="flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm font-semibold text-stone-700">
                  
                  <Globe className="h-4 w-4" />

                  {recipe?.strArea || "International"}
                </div>
              </div>

              {/* TITLE */}
              <h3 className="mt-8 text-4xl font-black leading-tight text-stone-900 md:text-5xl">
                {recipe?.strMeal}
              </h3>

              {/* DESCRIPTION */}
              <p className="mt-6 line-clamp-6 text-lg leading-relaxed text-stone-600">
                {recipe?.strInstructions}
              </p>

              {/* SMALL TAGS */}
              <div className="mt-8 flex flex-wrap gap-3">
                
                <div className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-semibold text-yellow-800">
                  Homemade
                </div>

                <div className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-700">
                  Fresh Ingredients
                </div>

                <div className="rounded-full bg-stone-100 px-4 py-2 text-sm font-semibold text-stone-700">
                  Chef Recommended
                </div>
              </div>

              {/* CTA SECTION */}
              <div className="mt-10 flex flex-wrap items-center gap-6">
               <Link
  href={`/recipe?cook=${encodeURIComponent(recipe.strMeal)}`}
  className="group inline-flex items-center gap-3 rounded-2xl bg-yellow-300 px-8 py-5 text-lg font-bold text-stone-900 shadow-lg shadow-[#f6d94f]/30 transition-all duration-300 hover:scale-[1.02] hover:bg-[#f2d232]"
>
  Start Cooking
  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
</Link>

                <div className="flex items-center gap-2 text-stone-500">
                  
                  <Clock3 className="h-5 w-5" />

                  <span>Ready in 30 mins</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecipeOfTheDay;