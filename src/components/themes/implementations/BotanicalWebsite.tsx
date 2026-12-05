"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Leaf, Flower2, Sprout, Compass } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface BotanicalWebsiteProps {
  isStandalone?: boolean;
}

export const BotanicalWebsite: React.FC<BotanicalWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF7F0] text-[#2D3319] font-serif selection:bg-[#586438] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="botanical" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b border-[#D8D2C2] pb-8 space-y-4 text-center">
          <span className="text-xs font-sans tracking-[0.4em] uppercase text-[#73824D] block">
            ROYAL BOTANIC GARDENS KEW · HERBARIUM COLLECTION
          </span>
          <h1 className="text-4xl sm:text-6xl font-light text-[#1F2410]">
            Flora Britannica
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#586438] max-w-md mx-auto leading-relaxed">
            Dried and pressed plant specimens mounted upon heavy rag paper, verified with Latin binomial nomenclature and copperplate botanical drawings.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-white/80 border border-[#D8D2C2] space-y-2 shadow-xs">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#73824D]">SPECIMEN 142</span>
            <h3 className="font-serif italic text-lg text-[#1F2410]">Digitalis purpurea L.</h3>
            <p className="text-xs font-sans text-[#586438] leading-relaxed">Common Foxglove. Collected June 1842, Sussex hedgerow. Purple campanulate corolla.</p>
          </div>
          <div className="p-6 bg-white/80 border border-[#D8D2C2] space-y-2 shadow-xs">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#73824D]">SPECIMEN 189</span>
            <h3 className="font-serif italic text-lg text-[#1F2410]">Atropa belladonna L.</h3>
            <p className="text-xs font-sans text-[#586438] leading-relaxed">Deadly Nightshade. Collected August 1845, limestone scrub. Lustrous black berry.</p>
          </div>
          <div className="p-6 bg-white/80 border border-[#D8D2C2] space-y-2 shadow-xs">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#73824D]">SPECIMEN 204</span>
            <h3 className="font-serif italic text-lg text-[#1F2410]">Aconitum napellus L.</h3>
            <p className="text-xs font-sans text-[#586438] leading-relaxed">Monkshood. Collected July 1849, damp mountain pasture. Zygomorphic blue perianth.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="botanical" />
    </div>
  );
};
