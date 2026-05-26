import Image from "next/image";

import {
  ArrowRight,
  Sparkles,
  Clock3,
  Users,
} from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#fffdf6] via-[#fff8e8] to-[#fff3d6]">

      {/* BACKGROUND GLOWS */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-yellow-200/40 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-amber-200/30 blur-3xl" />

      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-20 px-6 py-16 lg:grid-cols-2 lg:px-8">

        {/* LEFT CONTENT */}
        <div className="max-w-2xl">

          {/* BADGE */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-white/70 px-4 py-2 text-sm font-bold tracking-wide text-amber-700 shadow-sm backdrop-blur">

            <Sparkles className="h-4 w-4 text-yellow-500" />

            <span>AI-Powered Kitchen Assistant</span>
          </div>

          {/* TITLE */}
          <h1 className="text-4xl font-black leading-[0.95] tracking-tight text-stone-800 sm:text-4xl lg:text-6xl">

            Turn simple{" "} 


            <span className="relative italic text-stone-800">
              ingredients

              {/* <span className="absolute bottom-2 left-0 h-2 w-full rounded-full bg-yellow-300" /> */}
            </span>{" "}

            into comforting homemade meals.
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-8 max-w-xl text-xl leading-relaxed text-stone-600">
            Discover recipes using what you already have at home.
            Reduce food waste, save time, and make cooking feel
            effortless every single day.
          </p>

          {/* BUTTONS */}
          <div className="mt-10 flex flex-wrap items-center gap-4">

            <button className="group inline-flex items-center gap-3 rounded-2xl bg-yellow-300 px-8 py-5 text-lg font-bold text-stone-800 shadow-lg shadow-yellow-200 transition-all duration-300 hover:scale-[1.02] hover:bg-yellow-400">

              Start Cooking Free

              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button className="rounded-2xl border border-yellow-200 bg-white/80 px-8 py-5 text-lg font-semibold text-stone-700 shadow-sm backdrop-blur transition-all duration-300 hover:border-yellow-300 hover:bg-yellow-50">
              Explore Recipes
            </button>
          </div>

          {/* STATS */}
          <div className="mt-12 flex flex-wrap items-center gap-8 text-stone-600">

            <div>
              <p className="text-3xl font-black text-stone-800">
                10K+
              </p>

              <p className="mt-1 text-sm">
                AI-generated recipes
              </p>
            </div>

            <div>
              <p className="text-3xl font-black text-stone-800">
                95%
              </p>

              <p className="mt-1 text-sm">
                Less food waste
              </p>
            </div>

            <div>
              <p className="text-3xl font-black text-stone-800">
                4.9★
              </p>

              <p className="mt-1 text-sm">
                Home cook rating
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex justify-center lg:justify-end">

          {/* MAIN CARD */}
          <div className="relative overflow-hidden rounded-[2.5rem] border border-yellow-100 bg-white/80 p-3 shadow-[0_25px_80px_rgba(251,191,36,0.18)] backdrop-blur">

            <div className="relative overflow-hidden rounded-[2rem]">

              <div className="relative h-[650px] w-[480px]">

                <Image
                  src="/images/pasta.png"
                  alt="Chef Mind Recipe Preview"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>

            {/* FLOATING RECIPE CARD */}
            <div className="absolute bottom-8 left-8 right-8 rounded-3xl border border-yellow-100 bg-white/95 p-6 shadow-xl backdrop-blur">

              <div className="flex items-start justify-between gap-4">

                <div>
                  <h3 className="text-xl font-bold text-stone-800">
                    Creamy Herb Pasta Bowl
                  </h3>

                  <div className="mt-2 flex items-center gap-1 text-yellow-500">
                    ★★★★★
                  </div>
                </div>

                <div className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-sm font-bold text-green-700">
                  BEST MATCH
                </div>
              </div>

              <div className="mt-5 flex items-center gap-6 text-stone-500">

                <div className="flex items-center gap-2">
                  <Clock3 className="h-4 w-4" />
                  <span>20 mins</span>
                </div>

                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span>3 servings</span>
                </div>
              </div>
            </div>
          </div>

          {/* FLOATING DECOR */}
          {/* <div className="absolute -left-8 top-16 hidden rounded-3xl bg-white/80 p-4 shadow-lg backdrop-blur lg:block">

            <div className="flex items-center gap-3">

              <div className="rounded-2xl bg-yellow-100 p-3">
                🍳
              </div>

              <div>
                <p className="text-sm font-bold text-stone-800">
                  Smart Pantry Scan
                </p>

                <p className="text-xs text-stone-500">
                  AI ingredient detection
                </p>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;