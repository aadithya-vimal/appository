"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Sun, Wind, Sparkles } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ScandinavianDesignWebsiteProps {
  isStandalone?: boolean;
}

export const ScandinavianDesignWebsite: React.FC<ScandinavianDesignWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EFECE6] text-[#292623] font-sans selection:bg-[#C9C3B6] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="scandinavian" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b border-[#D5CFCE] pb-8 space-y-4 text-center">
          <span className="text-xs font-sans tracking-[0.4em] uppercase text-[#7D766E] block">
            KØBENHAVN · DANISH FURNITURE DESIGN ARCHIVE
          </span>
          <h1 className="text-4xl sm:text-6xl font-light text-[#1C1A18]">
            Form Follows Human
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#615B54] max-w-md mx-auto leading-relaxed">
            Hans Wegner, Finn Juhl, and Arne Jacobsen. Natural teak, woven paper cord seats, continuous sculptural armrests, and democratic domestic utility.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-white/80 border border-[#D5CFCE] rounded-xl space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#7D766E]">MATERIAL</span>
            <h3 className="font-sans font-bold text-lg text-[#1C1A18]">Danish Paper Cord</h3>
            <p className="text-xs font-sans text-[#615B54] leading-relaxed">Three-ply twisted unbleached kraft paper cord hand-woven into enduring seating.</p>
          </div>
          <div className="p-6 bg-white/80 border border-[#D5CFCE] rounded-xl space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#7D766E]">JOINERY</span>
            <h3 className="font-sans font-bold text-lg text-[#1C1A18]">Exposed Mortise</h3>
            <p className="text-xs font-sans text-[#615B54] leading-relaxed">Honest structural joints celebrating craftsmanship rather than concealing construction.</p>
          </div>
          <div className="p-6 bg-white/80 border border-[#D5CFCE] rounded-xl space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#7D766E]">ERGONOMICS</span>
            <h3 className="font-sans font-bold text-lg text-[#1C1A18]">Organic Contour</h3>
            <p className="text-xs font-sans text-[#615B54] leading-relaxed">Solid oak backrests steam-bent to cradle the human spine in relaxed posture.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="scandinavian" />
    </div>
  );
};
