"use client";

import React, { useState } from "react";
import { Droplet, Sun, Wind, Cloud, Sparkles, Compass, Check, ArrowRight } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface FrutigerAeroWebsiteProps {
  isStandalone?: boolean;
}

export const FrutigerAeroWebsite: React.FC<FrutigerAeroWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [aquaLevel, setAquaLevel] = useState(85);

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-[#38BDF8] via-[#7DD3FC] to-[#86EFAC] text-[#0F172A] font-sans selection:bg-[#0284C7] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="frutiger-aero" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">
      {/* Sun Lens Flare and Atmosphere Orbs */}
      <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-gradient-to-br from-yellow-100 via-yellow-200/40 to-transparent blur-2xl pointer-events-none" />
      <div className="absolute top-1/2 -left-20 w-80 h-80 rounded-full bg-gradient-to-tr from-[#38BDF8]/40 to-transparent blur-3xl pointer-events-none" />

      {/* Floating Standalone Return Button */}

      {/* Main Glass Shell Desktop Window */}
      <div className="max-w-5xl mx-auto rounded-3xl bg-white/40 backdrop-blur-xl border-2 border-white/80 shadow-[0_25px_60px_rgba(2,132,199,0.2),inset_0_2px_4px_rgba(255,255,255,0.9)] p-6 sm:p-10 space-y-8 relative overflow-hidden">
        {/* Top Aero Window Chrome */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/60 pb-4">
          <div className="flex items-center gap-3">
            {/* Skeuomorphic Glossy Glass Orb */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-b from-[#38BDF8] via-[#0284C7] to-[#0369A1] border-2 border-white shadow-[0_6px_16px_rgba(2,132,199,0.5),inset_0_2px_4px_rgba(255,255,255,0.9)] flex items-center justify-center text-white relative overflow-hidden">
              <div className="absolute top-1 left-2 w-5 h-2.5 rounded-full bg-white/70 blur-[1px]" />
              <Droplet className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0369A1]">
                AeroOS Horizon
              </h1>
              <span className="text-xs text-[#0284C7] font-semibold flex items-center gap-1">
                <Sun className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                <span>Clean Ecological Computing Suite • 2006</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="px-4 py-1.5 rounded-full bg-gradient-to-b from-white via-white/80 to-[#E0F2FE] border border-white text-xs font-bold text-[#0369A1] shadow-[0_2px_6px_rgba(2,132,199,0.2),inset_0_1px_1px_rgba(255,255,255,0.9)] hover:scale-105 active:scale-95 transition-all">
              Eco-Telemetry ↗
            </button>
          </div>
        </header>

        {/* Hero Section: Glossy Aqua Banner */}
        <section className={`p-6 sm:p-10 rounded-2xl bg-gradient-to-br from-white/70 via-white/40 to-[#BAE6FD]/40 border border-white/90 shadow-[0_10px_30px_rgba(2,132,199,0.15),inset_0_1px_2px_rgba(255,255,255,0.95)] grid gap-8 items-center ${isMobileView ? "grid-cols-1" : "grid-cols-12"}`}>
          <div className={`${isMobileView ? "w-full" : "col-span-8"} space-y-4`}>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#0284C7]/15 border border-[#0284C7]/30 text-xs font-bold text-[#0369A1]">
              <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>Optimistic Human-Nature Harmony</span>
            </div>

            <h2 className={`${isMobileView ? "text-3xl" : "text-4xl sm:text-5xl"} font-extrabold tracking-tight text-[#075985] leading-tight`}>
              Where digital clarity meets living nature.
            </h2>

            <p className="text-sm sm:text-base text-[#0C4A6E] font-medium leading-relaxed max-w-xl">
              Characterized by glossy water surfaces, lush botanical palettes, transparent glass bevels, and atmospheric sunlight. Frutiger Aero envisioned technology as an organic extension of our natural environment.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              {/* Glossy Aqua Gel Action Button */}
              <button className="px-6 py-3 rounded-full bg-gradient-to-b from-[#38BDF8] via-[#0284C7] to-[#0369A1] text-white text-xs font-extrabold tracking-wider uppercase border-2 border-white shadow-[0_8px_20px_rgba(2,132,199,0.4),inset_0_2px_3px_rgba(255,255,255,0.9)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                <span>Engage Aero Horizon</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button className="px-6 py-3 rounded-full bg-gradient-to-b from-white to-[#F0F9FF] text-[#0369A1] text-xs font-bold tracking-wider uppercase border border-white shadow-[0_4px_10px_rgba(2,132,199,0.15)] hover:bg-white transition-all">
                Surface Guidelines
              </button>
            </div>
          </div>

          {/* Interactive Skeuomorphic Droplet Gauge */}
          <div className={`${isMobileView ? "w-full" : "col-span-4"} flex flex-col items-center justify-center p-6 rounded-2xl bg-white/60 border border-white shadow-inner space-y-4`}>
            <div className="relative w-28 h-28 rounded-full bg-gradient-to-b from-[#38BDF8] via-[#0284C7] to-[#15803D] border-4 border-white shadow-[0_8px_25px_rgba(2,132,199,0.4),inset_0_4px_8px_rgba(255,255,255,0.8)] flex items-center justify-center">
              <div className="absolute top-2 left-5 w-12 h-6 rounded-full bg-white/60 blur-[1px]" />
              <span className="text-white font-extrabold text-2xl">{aquaLevel}%</span>
            </div>
            <div className="text-center space-y-1">
              <span className="text-xs font-bold text-[#0369A1] uppercase block">Hydration Resonance</span>
              <span className="text-[11px] text-[#0284C7]">Natural Biosphere Alignment</span>
            </div>
          </div>
        </section>

        {/* 3 Core Design Pillars */}
        <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-5 rounded-2xl bg-white/60 border border-white/80 shadow-[0_4px_12px_rgba(2,132,199,0.08)] space-y-2">
            <div className="w-8 h-8 rounded-full bg-[#38BDF8]/20 text-[#0284C7] flex items-center justify-center font-bold text-xs">
              01
            </div>
            <h3 className="font-bold text-base text-[#075985]">Glossy Gel Surfaces</h3>
            <p className="text-xs text-[#0C4A6E] leading-relaxed">
              Curved dimensional buttons with top specular reflections that invite tactile engagement.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/60 border border-white/80 shadow-[0_4px_12px_rgba(2,132,199,0.08)] space-y-2">
            <div className="w-8 h-8 rounded-full bg-[#22C55E]/20 text-[#16A34A] flex items-center justify-center font-bold text-xs">
              02
            </div>
            <h3 className="font-bold text-base text-[#075985]">Sky & Biosphere Colors</h3>
            <p className="text-xs text-[#0C4A6E] leading-relaxed">
              Cerulean blues, tropical turquoise, and sunlit lime greens evoke clean water and open atmosphere.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/60 border border-white/80 shadow-[0_4px_12px_rgba(2,132,199,0.08)] space-y-2">
            <div className="w-8 h-8 rounded-full bg-[#EAB308]/20 text-[#CA8A04] flex items-center justify-center font-bold text-xs">
              03
            </div>
            <h3 className="font-bold text-base text-[#075985]">Optimistic Transparency</h3>
            <p className="text-xs text-[#0C4A6E] leading-relaxed">
              Windows allow natural background scenery to shine through translucent frosted boundaries.
            </p>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="frutiger-aero" />
    </div>
  );
};
