"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sun, Wind, Compass, Sparkles } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ScandinavianMinimalismWebsiteProps {
  isStandalone?: boolean;
}

export const ScandinavianMinimalismWebsite: React.FC<ScandinavianMinimalismWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F5F3EF] text-[#2C2926] font-sans selection:bg-[#D5CFC5] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="scandinavian-minimalism" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b border-[#DDD7CD] pb-8 space-y-4 text-center">
          <span className="text-xs font-sans tracking-[0.4em] uppercase text-[#857E74] block">
            COPENHAGEN & STOCKHOLM · NORDIC ORGANIC MINIMALISM
          </span>
          <h1 className="text-4xl sm:text-6xl font-light text-[#1F1C1A]">
            Warm Nordic Simplicity
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#6B645B] max-w-md mx-auto leading-relaxed">
            Pale ash timber, muted chalk white, generous natural light, and quiet ergonomic seating designed for cozy domestic hygge.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-white/70 border border-[#DDD7CD] rounded-2xl space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#857E74]">ELEMENT I</span>
            <h3 className="font-sans font-bold text-lg text-[#1F1C1A]">Soap-Finished Ash</h3>
            <p className="text-xs font-sans text-[#6B645B] leading-relaxed">Unsealed light blonde timber treated only with natural vegetable soap.</p>
          </div>
          <div className="p-6 bg-white/70 border border-[#DDD7CD] rounded-2xl space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#857E74]">ELEMENT II</span>
            <h3 className="font-sans font-bold text-lg text-[#1F1C1A]">Daylight Optimization</h3>
            <p className="text-xs font-sans text-[#6B645B] leading-relaxed">Maximized reflective chalk surfaces welcoming sparse Nordic winter sunlight.</p>
          </div>
          <div className="p-6 bg-white/70 border border-[#DDD7CD] rounded-2xl space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#857E74]">ELEMENT III</span>
            <h3 className="font-sans font-bold text-lg text-[#1F1C1A]">Tactile Wool</h3>
            <p className="text-xs font-sans text-[#6B645B] leading-relaxed">Coarse un-dyed Gotland sheep wool throws providing insulating textural warmth.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="scandinavian-minimalism" />
    </div>
  );
};
