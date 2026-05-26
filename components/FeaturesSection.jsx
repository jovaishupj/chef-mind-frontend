"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
} from "lucide-react";

import { FEATURES } from "@/lib/data";

const FeaturesSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#fffdf6] py-28">
      
      {/* BACKGROUND */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-yellow-200/30 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-amber-200/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-yellow-200 bg-white px-4 py-2 text-sm font-semibold text-amber-700 shadow-sm">
            
            <Sparkles className="h-4 w-4 text-yellow-500" />

            <span>Everything You Need To Cook Smarter</span>
          </div>

          <h2 className="text-5xl font-black leading-tight tracking-tight text-stone-800 md:text-6xl">
            Your AI-powered kitchen companion.
          </h2>

          <p className="mt-6 text-xl leading-relaxed text-stone-600">
            Built for busy families, home cooks, and anyone tired of
            wasting ingredients or wondering what to cook next.
          </p>
        </motion.div>

        {/* GRID */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-[2rem] border border-yellow-100 bg-white/80 p-7 shadow-lg shadow-yellow-100/40 backdrop-blur transition-all duration-300 hover:border-yellow-200 hover:shadow-2xl"
              >
                
                {/* GLOW */}
                <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-yellow-200/20 blur-3xl transition-all duration-500 group-hover:scale-150" />

                {/* ICON */}
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-100 shadow-inner">
                  
                  <Icon className="h-8 w-8 text-amber-700" />
                </div>

                {/* CONTENT */}
                <div className="relative z-10 mt-8">
                  
                  <h3 className="text-2xl font-bold text-stone-800">
                    {feature.title}
                  </h3>

                  <p className="mt-4 leading-relaxed text-stone-600">
                    {feature.description}
                  </p>

                  {/* LIMIT */}
                  <div className="mt-6 inline-flex rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-600">
                    {feature.limit}
                  </div>

                  {/* LINK
                  <button className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-amber-700 transition-all duration-300 hover:gap-3">
                    
                    Learn More

                    <ArrowRight className="h-4 w-4" />
                  </button> */}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;