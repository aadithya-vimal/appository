"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sun, Sparkles, Compass } from "lucide-react";

export const WarmWhiteStudioWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF7F0] text-[#332A24] font-serif selection:bg-[#E2D4BF] selection:text-[#332A24] overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#332A24] text-[#FAF7F0] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#8C7462] transition-all shadow-md"
        >
          ← APPOSITORY // LIMEWASH-AEGEAN
        </a>
      )}

      {/* Chalky lime-wash plaster texture */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-[#E5DAC8] rounded-[36px] bg-white/80 p-8 sm:p-14 space-y-6 shadow-sm">
          <div className="flex justify-between items-center text-xs font-sans text-[#8C7462] uppercase tracking-[0.3em] font-bold">
            <span>AEGEAN ARCHITECTURE // 2700K WARM KELVIN SOLAR ANGLE</span>
            <span className="text-[#A88C78]">HYDRA ISLAND · MORNING LIGHT</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-[#332A24] leading-none">
            Limewash &amp;<br /><span className="text-[#8C7462] not-italic font-normal">Sunlit Stucco</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-light">
            Natural slaked lime and volcanic chalk brushed across curved masonry walls, porous travertine pavers warm beneath bare feet, and shadows rendered in soft ochre tones.
          </p>
        </header>

        {/* Tactile Material Palette */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              material: "SLAKED LIME PLASTER",
              origin: "Breathable Mineral Wall Finish",
              desc: "Absorbs ambient humidity and carbon dioxide, curing over decades into hard crystalline calcium carbonate with subtle organic mottling.",
            },
            {
              material: "HONED TRAVERTINE SLAB",
              origin: "Unfilled Roman Limestone",
              desc: "Soft creamy ivory stone marked by natural geological pits and sedimentary bands, velvety smooth to the touch under morning light.",
            },
            {
              material: "UNBLEACHED LINEN CANOPY",
              origin: "Handwoven Belgian Flax",
              desc: "Filtering Mediterranean noon glare into a soft golden canopy of diffused warmth, billowing gently in coastal breezes.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white border border-[#E5DAC8] space-y-2 shadow-sm hover:border-[#8C7462] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#8C7462] uppercase tracking-wider block font-bold">
                {item.origin}
              </span>
              <h3 className="text-lg font-normal italic text-[#332A24]">{item.material}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#E5DAC8] pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest font-bold">
          <span>VERNACULAR CYCLADIC THERMAL REGULATION PRINCIPLES</span>
          <span>SOLAR COLOR TEMPERATURE: 2700K GOLDEN AMBER</span>
        </footer>
      </div>
    </div>
  );
};
