"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Diamond, Crown, Sparkles, Shield } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MonochromeLuxuryWebsiteProps {
  isStandalone?: boolean;
}

export const MonochromeLuxuryWebsite: React.FC<MonochromeLuxuryWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0A0A0A] text-[#FFFFFF] font-serif selection:bg-[#FFFFFF] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="monochrome-luxury" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b border-white/20 pb-8 space-y-4 text-center">
          <span className="text-xs font-sans tracking-[0.5em] uppercase text-neutral-400 block">
            PLACE VENDÔME · HIGH JEWELRY ATELIER
          </span>
          <h1 className="text-4xl sm:text-7xl font-light tracking-tight text-white uppercase">
            Nocturne Diamond
          </h1>
          <p className="text-xs sm:text-sm font-sans text-neutral-400 max-w-md mx-auto leading-relaxed">
            D-flawless brilliant-cut diamonds set in mirror-polished platinum, presented upon black velvet light-absorbing pedestals.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-[#141414] border border-white/10 space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-neutral-400">CARAT 01</span>
            <h3 className="font-serif text-xl text-white">Type IIa Diamond</h3>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed">Chemically pure carbon crystal with no measurable nitrogen impurities.</p>
          </div>
          <div className="p-6 bg-[#141414] border border-white/10 space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#FFF]">MOUNTING</span>
            <h3 className="font-serif text-xl text-white">950 Platinum</h3>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed">Cold-forged hypoallergenic noble metal holding gemstones securely forever.</p>
          </div>
          <div className="p-6 bg-[#141414] border border-white/10 space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-neutral-400">CUT</span>
            <h3 className="font-serif text-xl text-white">Tolkowsky Ideal</h3>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed">Mathematical fifty-seven facet proportions generating total internal light reflection.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="monochrome-luxury" />
    </div>
  );
};
