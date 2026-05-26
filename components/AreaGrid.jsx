"use client";

import { motion } from "framer-motion";
import { ChevronRight, Globe2 } from "lucide-react";
import Link from "next/link";

export function getCountryFlag(country) {
  const emojiMap = {
    American: "🗽",
    British: "👑",
    Canadian: "🍁",
    Chinese: "🐉",
    Croatian: "⚽",
    Dutch: "🌷",
    Egyptian: "🐫",
    Filipino: "🌴",
    French: "🥐",
    Greek: "🏛️",
    Indian: "🪷",
    Irish: "☘️",
    Italian: "🍕",
    Jamaican: "🌴",
    Japanese: "🗾",
    Kenyan: "🦒",
    Malaysian: "🌺",
    Mexican: "🌮",
    Moroccan: "🕌",
    Polish: "🦅",
    Portuguese: "🚢",
    Russian: "❄️",
    Spanish: "💃",
    Thai: "🛕",
    Tunisian: "🏜️",
    Turkish: "🧿",
    Ukrainian: "🌻",
    Vietnamese: "🍜",
    Algerian: "🏜️",
    Argentinian: "⚽",
    Australian: "🦘",
    Norwegian: "❄️",
    "Saudi Arabian": "🕋",
    Slovakian: "🏔️",
    Syrian: "🏛️",
    Uruguayan: "⚽",
    Venezuelan: "🌞",
    Brazilian: "⚽",
    Korean: "🎎",
    SouthAfrican: "🦁",
    Pakistani: "🕌",
    Afghan: "🏔️",
    Lebanese: "🌲",
    Ethiopian: "☕",
    German: "🍺",
    Swiss: "🫕",
    Austrian: "🎻",
    Cuban: "💃",
    Peruvian: "🦙",
    Chilean: "🏔️",
    Indonesian: "🌋",
    Singaporean: "🏙️",
    Turkish: "🧿",
    Iranian: "🌹",
    Iraqi: "🏺",
    Nepalese: "⛰️",
    SriLankan: "🦚",
    Mongolian: "🐎",
    Icelandic: "🧊",
    Finnish: "🌲",
    Swedish: "🛶",
    Danish: "🧀",
    Belgian: "🍫",
    Austrian: "🎼",
    Hungarian: "🎻",
    Romanian: "🏰",
    Serbian: "🎺",
    Kenyan: "🦒",
    Nigerian: "🥁",
    Ghanaian: "🥥",
    Moroccan: "🕌",
    Emirati: "🏙️",
  };

  return emojiMap[country] || "🌍";
}

const AreaGrid = ({ areas }) => {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        {/* TOP */}
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-50 px-4 py-2 text-sm font-bold text-yellow-700">
            <Globe2 className="h-4 w-4" />
            Global Flavors
          </div>

          <h2 className="text-5xl font-black tracking-tight text-stone-900 md:text-6xl">
            Travel the world
            <span className="ml-3 text-yellow-400">through food.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-stone-600">
            Explore authentic dishes and cultural flavors from kitchens around
            the globe.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        
          {areas.map((item, index) => (
                      <Link
                key={index}
                href={`/recipes/cuisine/${item.strArea
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
              >
              
            <motion.div
              key={`${item.strArea}-${index}`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.03,
              }}
              className="group cursor-pointer rounded-[1.8rem] border border-stone-100 bg-[#fffdf8] p-5 shadow-sm transition-all duration-300 hover:border-yellow-200 hover:shadow-lg"
            >
              <div className="text-5xl">{getCountryFlag(item.strArea)}</div>

              <div className="mt-5">
                <h3 className="text-lg font-black text-stone-900 transition group-hover:text-yellow-700">
                  {item.strArea}
                </h3>

                {/* <p className="mt-1 text-sm text-stone-500">
                  Traditional recipes & flavors
                </p> */}
              </div>

              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-yellow-700">
                Explore
                <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </motion.div>
           </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AreaGrid;
