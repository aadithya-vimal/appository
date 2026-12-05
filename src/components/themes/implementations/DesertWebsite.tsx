"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sun, Wind, Compass, Sparkles } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const DesertWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F4EADB] text-[#3D2C1E] font-serif selection:bg-[#C86432] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="desert" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      {/* Sun-rippled sand dunes */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-[#E0D0BE] rounded-3xl bg-white/70 p-8 sm:p-14 space-y-6 shadow-sm backdrop-blur-sm">
          <div className="flex justify-between items-center text-xs font-sans text-[#A8582C] uppercase tracking-[0.3em] font-bold border-b border-[#EADAC8] pb-3">
            <span>SONORAN BIOSPHERE RESERVE // ARID HIGHLANDS</span>
            <span>ANNUAL RAINFALL: 76 MM</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-normal italic tracking-tight text-[#3D2C1E] leading-none">
            Wind &amp;<br /><span className="text-[#C86432]">Sand Dunes</span>
          </h1>

          <p className="text-xs sm:text-sm text-[#6E5540] max-w-xl leading-relaxed font-sans font-light">
            Wind-carved sandstone slot canyons, century-old saguaro giants standing against infinite horizons, warm sun-baked quartz dust, and silent crystal starlit nights.
          </p>
        </header>

        {/* Desert Ecology Features */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              biome: "CARNEGIEA GIGANTEA",
              title: "Saguaro Cactus Ribs",
              desc: "Accordion-like pleated flesh expanding to store up to 200 gallons of rare rainwater in a single summer deluge.",
            },
            {
              biome: "NAVAJO SANDSTONE",
              title: "Cross-Bedded Canyons",
              desc: "Petrified Jurassic sand dunes showing sweeping diagonal laminations preserved in deep burnt-orange iron oxides.",
            },
            {
              biome: "XERISCAPE FLORA",
              title: "Ocotillo & Creosote",
              desc: "Waxy drought-deciduous leaves releasing that iconic, intoxicating petrichor scent after desert thunderstorms.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white border border-[#E0D0BE] space-y-2 shadow-sm hover:border-[#C86432] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#A8582C] uppercase tracking-wider block font-bold">
                {item.biome}
              </span>
              <h3 className="text-xl font-normal italic text-[#3D2C1E]">{item.title}</h3>
              <p className="text-xs text-[#6E5540] leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="desert" footerNote={"HIGH DESERT CLIMATE: 42°C DAY · 4°C NIGHT THE BEAUTY OF RIGOROUS ADAPTATION"} />
    </div>
  );
};
