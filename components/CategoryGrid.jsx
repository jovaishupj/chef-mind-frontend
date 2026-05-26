"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

const getCategoryEmoji = (category) => {
  const emojiMap = {
    Beef: "🥩",
    Chicken: "🍗",
    Dessert: "🍰",
    Lamb: "🍖",
    Miscellaneous: "🍴",
    Pasta: "🍝",
    Pork: "🥓",
    Seafood: "🦐",
    Side: "🥗",
    Starter: "🥟",
    Vegan: "🥬",
    Vegetarian: "🥕",
    Breakfast: "🍳",
    Goat: "🐐",
  };

  return emojiMap[category] || "🍽️";
};

const CategoryGrid = ({ categories }) => {
  return (
    <section className="bg-[#f7f2e8] px-6 py-24">

      <div className="mx-auto max-w-7xl">

        {/* TOP */}
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

          <div>
            <div className="mb-4 inline-flex items-center rounded-full border border-yellow-300 bg-yellow-50 px-4 py-2 text-sm font-bold text-yellow-700">
              🍴 Explore Categories
            </div>

            <h2 className="text-5xl font-black tracking-tight text-stone-900 md:text-6xl">
              Cook what you
              <span className="ml-3 text-yellow-400">
                crave.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-600">
              Browse recipes by category and discover delicious meals
              matching your mood, lifestyle, and cravings.
            </p>
          </div>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6 xl:grid-cols-7">

          {categories.map((item, index) => (
                   <Link
                key={item.strCategory}
                href={`/recipes/category/${item.strCategory.toLowerCase()}`}
              >
            <motion.div
              key={item.strCategory}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.45,
                delay: index * 0.05,
              }}
              className="group cursor-pointer rounded-[2rem] border border-yellow-300 bg-white p-6 shadow-sm transition-all duration-300 hover:border-yellow-200 hover:shadow-xl"
            >

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-300 to-amber-50 text-4xl shadow-inner">
                {getCategoryEmoji(item.strCategory)}
              </div>

              <div className="mt-6">
                <h3 className="text-l font-black text-stone-800 transition group-hover:text-yellow-700">
                  {item.strCategory}
                </h3>

                {/* <p className="mt-2 text-sm leading-relaxed text-stone-500">
                  Explore tasty {item.strCategory.toLowerCase()} recipes.
                </p> */}
              </div>

              {/* <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-yellow-700">
                Explore
                <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div> */}
            </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;