"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Coffee, Flame, Droplets, Thermometer, Sparkles } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CoffeeWebsiteProps {
  isStandalone?: boolean;
}

export const CoffeeWebsite: React.FC<CoffeeWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#1A1412] text-[#F3ECE4] font-serif selection:bg-[#B27044] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="coffee" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b border-[#382C27] pb-8 space-y-4 text-center">
          <span className="text-xs font-sans tracking-[0.4em] uppercase text-[#B27044] font-bold block">
            THIRD-WAVE MICRO-ROASTERY · SINGLE ORIGIN ARCHIVE
          </span>
          <h1 className="text-4xl sm:text-6xl font-light text-[#FAF5F0]">
            The Cupping Lab
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#A8988D] max-w-md mx-auto leading-relaxed">
            Direct-trade anaerobic honey lots, Loring smart air roasters, 93.5°C brew temperature profiling, and clean stone fruit clarity.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-[#251D1A] border border-[#382C27] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#B27044] font-bold">LOT 42 · ETHIOPIA</span>
            <h3 className="font-serif text-xl text-white">Yirgacheffe Gedeb</h3>
            <p className="text-xs font-sans text-[#A8988D] leading-relaxed">2,100 MASL washed heirloom lot with jasmine blossom, bergamot, and white peach notes.</p>
          </div>
          <div className="p-6 bg-[#251D1A] border border-[#382C27] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#B27044] font-bold">LOT 18 · PANAMA</span>
            <h3 className="font-serif text-xl text-white">Boquete Gesha</h3>
            <p className="text-xs font-sans text-[#A8988D] leading-relaxed">Natural anaerobic carbonic maceration bursting with elderflower, lemongrass, and guava syrup.</p>
          </div>
          <div className="p-6 bg-[#251D1A] border border-[#382C27] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#B27044] font-bold">LOT 29 · COLOMBIA</span>
            <h3 className="font-serif text-xl text-white">Huila Pink Bourbon</h3>
            <p className="text-xs font-sans text-[#A8988D] leading-relaxed">Fully washed rare cultivar featuring crisp malic green apple acidity and floral honey sweetness.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="coffee" />
    </div>
  );
};
