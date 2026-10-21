"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Flower2, Compass, Droplets } from "lucide-react";

export const WatercolorBotanicalWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF7F2] text-[#2C241E] font-serif selection:bg-[#FCE7F3] selection:text-[#9D174D] overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#15803D] text-white text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#E11D48] transition-all shadow-md"
        >
          ← APPOSITORY // REDOUTÉ-WATERCOLOR
        </a>
      )}

      {/* Heavy cold-press cotton paper texture */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b-2 border-[#15803D] pb-10 space-y-6">
          <div className="flex justify-between items-center text-xs font-sans text-[#15803D] uppercase tracking-[0.3em] font-bold">
            <span>BOTANICAL ILLUSTRATION ATELIER // ARCHES 300 GSM COLD PRESS</span>
            <span className="text-[#E11D48]">WET-ON-WET GRANULATING WASH</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-[#2C241E] leading-none">
            Rose Petals &amp;<br /><span className="text-[#15803D] not-italic font-normal">Granulating Blooms</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-light">
            Translucent layers of French Ultramarine and Quinacridone Rose blooming together on damp cotton fibers, fine Kolinsky sable brushstrokes detailing botanical stamens, and permanent pigment vibrancy.
          </p>
        </header>

        {/* Botanical Pigment Studies */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              specimen: "ROSA CENTIFOLIA // CABBAGE ROSE",
              pigment: "Quinacridone Rose & Cobalt Violet",
              desc: "Fifty delicate translucent petal glazes overlapping to build chromatic depth, letting paper radiance shine through from beneath.",
            },
            {
              specimen: "EUCALYPTUS GLOBULUS // BLUE GUM",
              pigment: "Viridian Green & Raw Sienna",
              desc: "Granulating sediment settling into microscopic paper dimples, mimicking the natural dusty silver bloom of dry leaves.",
            },
            {
              specimen: "PASSIFLORA CAERULEA // PASSIONFLOWER",
              pigment: "French Ultramarine & Aureolin",
              desc: "Razor-thin filament tendrils curled across the page with a size 0 pointed rigger brush and liquid gum arabic glaze.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border border-[#E0D7C6] space-y-2 shadow-sm hover:border-[#15803D] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#E11D48] uppercase tracking-wider block font-bold">
                {item.pigment}
              </span>
              <h3 className="text-lg font-normal italic text-[#2C241E]">{item.specimen}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#E0D7C6] pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest font-bold">
          <span>ROYAL BOTANIC GARDENS KEW ARCHIVAL HERBARIUM</span>
          <span>DANIEL SMITH EXTRA-FINE WATERCOLOR MEDIUM</span>
        </footer>
      </div>
    </div>
  );
};
