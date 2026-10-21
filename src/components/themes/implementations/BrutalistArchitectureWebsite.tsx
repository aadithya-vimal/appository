"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Box, Layers, Shield, Compass } from "lucide-react";

export const BrutalistArchitectureWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#1C1E22] text-[#E4E6EA] font-mono selection:bg-[#E5E7EB] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#787C82] text-white text-[10px] uppercase tracking-[0.25em] font-black hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // BÉTON-BRUT
        </a>
      )}

      {/* Board-formed concrete ridges */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#3E4249] bg-[#272B31] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#9DA3AD] uppercase tracking-[0.3em] font-black border-b-2 border-[#3E4249] pb-3">
            <span>BÉTON BRUT MONUMENTALISM // BARBICAN ESTATE &amp; BOSTON CITY HALL</span>
            <span>CAST CONCRETE 1968</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Board-Formed<br /><span className="text-[#9DA3AD]">Concrete</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed">
            Rough timber grain permanently impressed into poured liquid cement, bush-hammered ribbed corduroy facades, monumental cantilevered overhangs, and unadorned structural honesty.
          </p>
        </header>

        {/* Brutalist Monumentalism Studies */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              site: "THE BARBICAN ESTATE",
              element: "Pick-Hammered Granite Bushing",
              desc: "Three 42-story residential towers clad in hand-tooled aggregate concrete, forming an elevated pedestrian utopia above London traffic.",
            },
            {
              site: "YALE ART & ARCHITECTURE",
              element: "Corduroy Ribbed Finish",
              desc: "Paul Rudolph's masterwork featuring 37 staggered floor levels interlinked by monumental corrugated concrete towers.",
            },
            {
              site: "HABITAT 67 MONTREAL",
              element: "Prefabricated Concrete Modules",
              desc: "Moshe Safdie's 354 interconnected modular precast box units creating private rooftop terraces and dramatic cantilevers.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#272B31] border-2 border-[#3E4249] space-y-2 hover:border-[#9DA3AD] transition-colors"
            >
              <span className="text-[10px] text-[#9DA3AD] font-bold uppercase block">
                {item.element}
              </span>
              <h3 className="text-base font-black uppercase text-white">{item.site}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#3E4249] pt-6 flex flex-wrap justify-between text-xs text-neutral-500 uppercase tracking-widest font-black">
          <span>MATERIAL HONESTY: UNPLASTERED, UNPAINTED STONE</span>
          <span>THE HEROIC PERIOD OF PUBLIC INFRASTRUCTURE</span>
        </footer>
      </div>
    </div>
  );
};
