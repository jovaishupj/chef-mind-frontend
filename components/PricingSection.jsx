"use client";

import { motion } from "framer-motion";

import { Check, Sparkles, Crown } from "lucide-react";
import UpgradeButton from "./UpgradeButton";

const freeFeatures = [
  "10 pantry scans per month",
  "5 AI meal recommendations",
  "Standard support",
  "Standard recipes",
];

const proFeatures = [
  "Unlimited pantry scans",
  "Unlimited AI recipes",
  "Priority support",
  "Nutritional analysis",
  "Chef tips & tricks",
  "Ingredient substitutions",
];

const PricingSection = ({ subscriptionTier }) => {
  console.log("PricingSection" + subscriptionTier);
  return (
    <section className="relative overflow-hidden bg-[#fffdf6] py-28">
      {/* BACKGROUND */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-yellow-200/20 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-amber-200/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* HEADER */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-yellow-200 bg-white px-4 py-2 text-sm font-semibold text-amber-700 shadow-sm">
            <Sparkles className="h-4 w-4 text-yellow-500" />

            <span>Flexible Pricing</span>
          </div>

          <h2 className="text-5xl font-black tracking-tight text-stone-800 md:text-6xl">
            Simple plans for every home cook.
          </h2>

          <p className="mt-6 text-xl leading-relaxed text-stone-600">
            Start free and upgrade whenever you’re ready to unlock the full
            power of Chef Mind AI.
          </p>
        </div>

        {/* CARDS */}
        <div className="mt-20 grid gap-10 lg:grid-cols-2">
          {/* FREE PLAN */}
          <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="relative overflow-hidden rounded-[2.5rem] border border-yellow-100 bg-white/80 p-10 shadow-xl shadow-yellow-100/40 backdrop-blur"
          >
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-yellow-100/40 blur-3xl" />

            <div className="relative z-10">
              <div className="inline-flex rounded-full bg-stone-100 px-4 py-2 text-sm font-semibold text-stone-700">
                Free Plan
              </div>

              <h3 className="mt-8 text-4xl font-black text-stone-800">
                Sous Chef
              </h3>

              <div className="mt-6 flex items-end gap-2">
                <span className="text-6xl font-black text-stone-900">$0</span>

                <span className="pb-2 text-lg text-stone-500">/month</span>
              </div>

              <p className="mt-4 text-lg text-stone-600">
                Perfect for casual weekly cooking.
              </p>

              <div className="mt-10 space-y-5">
                {freeFeatures.map((feature) => (
                  <div key={feature} className="flex items-center gap-4">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-yellow-100">
                      <Check className="h-4 w-4 text-amber-700" />
                    </div>

                    <span className="text-lg text-stone-700">{feature}</span>
                  </div>
                ))}
              </div>

              <button className="mt-12 w-full rounded-2xl border border-yellow-200 bg-white py-4 text-lg font-bold text-stone-800 transition-all duration-300 hover:bg-yellow-50">
                Get Started
              </button>
            </div>
          </motion.div>

          {/* PRO PLAN */}
          <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="relative overflow-hidden rounded-[2.5rem] border-2 border-yellow-300 bg-gradient-to-br from-[#fff8e8] via-white to-[#fff3d6] p-10 shadow-2xl shadow-yellow-200/50"
          >
            {/* MOST POPULAR */}
            <div className="absolute right-6 top-6 rounded-full bg-yellow-300 px-4 py-2 text-sm font-black text-stone-800 shadow-md">
              MOST POPULAR
            </div>

            <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-yellow-200/40 blur-3xl" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-yellow-100 px-4 py-2 text-sm font-semibold text-amber-700">
                <Crown className="h-4 w-4" />

                <span>Pro Plan</span>
              </div>

              <h3 className="mt-8 text-4xl font-black text-stone-800">
                Head Chef
              </h3>

              <div className="mt-6 flex items-end gap-2">
                <span className="text-6xl font-black text-amber-600">
                  $7.99
                </span>

                <span className="pb-2 text-lg text-stone-500">/month</span>
              </div>

              <p className="mt-4 text-lg text-stone-600">
                For serious home cooks and meal planners.
              </p>

              <div className="mt-10 space-y-5">
                {proFeatures.map((feature) => (
                  <div key={feature} className="flex items-center gap-4">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-yellow-300">
                      <Check className="h-4 w-4 text-stone-800" />
                    </div>

                    <span className="text-lg font-medium text-stone-800">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <UpgradeButton subscriptionTier={subscriptionTier} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
