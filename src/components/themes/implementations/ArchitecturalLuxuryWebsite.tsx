"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Maximize2, Layers } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ArchitecturalLuxuryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#EAE8E3] text-[#1E1D1A] font-mono selection:bg-[#1E1D1A] selection:text-[#EAE8E3] overflow-x-clip text-left">
      <ThemeNavbar slug="architectural-luxury" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b-2 border-[#1E1D1A] pb-10 space-y-4">
          <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.5em] text-[#696660]">
            <span>STUDIO ZUMTHOR &amp; PAWSON</span>
            <span>PROJECT REF: VILLA-CH-09</span>
          </div>
          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-[#1E1D1A] leading-none">
            Monolith &amp;<br />Cantilever
          </h1>
          <p className="text-xs text-[#524F48] max-w-lg leading-relaxed pt-2">
            Board-marked exposed concrete, frameless structural thermal glass, and blackened steel reveals. An architecture of absolute spatial distillation.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              spec: "SECTION A-A",
              title: "The 18m Free Cantilever",
              detail: "Post-tensioned concrete box girder projecting unsupported over the Lake Lucerne fjord precipice.",
            },
            {
              spec: "SURFACE DETAIL",
              title: "Fair-Faced Board Finish",
              detail: "Oregon pine rough-sawn formwork imparting natural grain texture into self-consolidating grey cement.",
            },
            {
              spec: "THERMAL ENVELOPE",
              title: "Triple Argon Glazing",
              detail: "Motorized 4.2m high sliding panels recessed flush with stone slab floor for continuous indoor-outdoor datum.",
            },
          ].map((item, i) => (
            <div key={i} className="border-t-2 border-[#1E1D1A] pt-4 space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-[#8A867E] block font-bold">
                {item.spec}
              </span>
              <h3 className="text-lg font-bold uppercase tracking-tight text-[#1E1D1A]">{item.title}</h3>
              <p className="text-xs text-[#524F48] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-[#1E1D1A] pt-6 flex flex-wrap justify-between items-center text-xs text-[#696660] uppercase tracking-widest">
          <span>Total Floor Area: 1,420 m²</span>
          <span>Orientation: 18° South-Southwest</span>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="architectural-luxury" />
    </div>
  );
};
