"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
   Camera,
  UtensilsCrossed
} from "lucide-react";

import { HOW_IT_WORKS_STEPS } from "@/lib/data";

const HowItWorksSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#fff8e8] via-[#fffdf6] to-[#fff3d6] py-28">
      
      {/* BACKGROUND DECOR */}
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-yellow-200/20 blur-3xl" />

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

            <span>Simple Workflow</span>
          </div>

          <h2 className="text-5xl font-black tracking-tight text-stone-800 md:text-6xl">
            Cook smarter in just a few steps.
          </h2>

          <p className="mt-6 text-xl leading-relaxed text-stone-600">
            No complicated setup. Just scan ingredients, discover
            recipes, and start cooking delicious meals instantly.
          </p>
        </motion.div>

        {/* STEPS */}
        <div className="relative mt-24 grid gap-10 lg:grid-cols-3">
          
          {HOW_IT_WORKS_STEPS.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-[2rem] border border-yellow-100 bg-white/80 p-8 shadow-xl shadow-yellow-100/40 backdrop-blur transition-all duration-300 hover:border-yellow-200"
            >
              
              {/* NUMBER */}
              {/* <div className="absolute right-6 top-6 text-7xl font-black text-yellow-100 transition-all duration-300 group-hover:scale-110">
                {item.step}
              </div> */}

              {/* SMALL BADGE */}
              <div className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-300 text-xl font-black text-stone-800 shadow-md">
                {item.step}
              </div>
              <div className="absolute right-6 top-6 opacity-10 transition-all duration-300 group-hover:scale-110">
  
  {index === 0 && (
    <Camera className="h-24 w-24 text-yellow-500" />
  )}

  {index === 1 && (
    <Sparkles className="h-24 w-24 text-amber-500" />
  )}

  {index === 2 && (
    <UtensilsCrossed className="h-24 w-24 text-orange-500" />
  )}
</div>

              {/* CONTENT */}
              <div className="relative z-10 mt-10">
                
                <h3 className="text-3xl font-black text-stone-800">
                  {item.title}
                </h3>

                <p className="mt-5 text-lg leading-relaxed text-stone-600">
                  {item.desc}
                </p>
              </div>

              {/* BOTTOM LINK */}
              <button className="relative z-10 mt-10 inline-flex items-center gap-2 text-sm font-bold text-amber-700 transition-all duration-300 hover:gap-3">
                
                Discover More

                <ArrowRight className="h-4 w-4" />
              </button>

              {/* HOVER GLOW */}
              <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-yellow-200/20 blur-3xl transition-all duration-500 group-hover:scale-150" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;