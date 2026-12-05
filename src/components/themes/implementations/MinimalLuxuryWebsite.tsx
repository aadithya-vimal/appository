"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const MinimalLuxuryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#FBFBF9] text-[#191919] font-sans selection:bg-[#191919] selection:text-[#FBFBF9] overflow-x-clip text-left">
      <ThemeNavbar slug="minimal-luxury" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-16">

      <div className="max-w-3xl mx-auto space-y-20">
        <header className="space-y-6 pt-6">
          <span className="text-[10px] uppercase tracking-[0.5em] text-neutral-400 block font-medium">
            ATELIER SÉRIE 04
          </span>
          <h1 className="text-5xl sm:text-8xl font-extralight tracking-tight text-[#191919]">
            The Silence<br />of Matter
          </h1>
          <p className="text-sm font-light text-neutral-500 max-w-md leading-relaxed">
            Luxury without ornament. The weight of unbleached double-faced cashmere, the precision of a blind hem, and the luxury of unhurried time.
          </p>
        </header>

        <div className={`grid gap-12 border-t border-neutral-200 pt-10 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              index: "01",
              material: "Vicuña Fibre",
              origin: "Peruvian Altiplano",
              notes: "Shaved once every three years from wild populations under state conservation protocols.",
            },
            {
              index: "02",
              material: "Roman Travertine",
              origin: "Tivoli Quarry",
              notes: "Honed with water and natural beeswax; pores left unsealed to record ambient patina.",
            },
            {
              index: "03",
              material: "Habotai Silk",
              origin: "Gunma Pref.",
              notes: "Woven on wooden shuttle looms producing only 12 meters per working day.",
            },
          ].map((item) => (
            <div key={item.index} className="space-y-3">
              <span className="text-[10px] font-mono text-neutral-400">{item.index}</span>
              <h3 className="text-lg font-light text-[#191919]">{item.material}</h3>
              <div className="text-xs text-neutral-400 font-serif italic">{item.origin}</div>
              <p className="text-xs text-neutral-500 font-light leading-relaxed">{item.notes}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-neutral-200 pt-8 flex justify-between text-[11px] font-light text-neutral-400 tracking-wider">
          <span>CATALOGUE PRIVÉ</span>
          <span>DISPONIBLE SUR DEMANDE</span>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="minimal-luxury" />
    </div>
  );
};
