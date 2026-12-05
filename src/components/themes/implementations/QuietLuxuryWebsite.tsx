"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Diamond, Sparkles, ArrowRight } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface QuietLuxuryWebsiteProps {
  isStandalone?: boolean;
}

export const QuietLuxuryWebsite: React.FC<QuietLuxuryWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF8F5] text-[#292524] font-serif selection:bg-[#D4AF37] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="quiet-luxury" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b border-[#E7E2DA] pb-8 space-y-4">
          <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#8C7A67] block">
            SAVILE ROW & BIELLA · PRIVATE CLIENT DISPATCH
          </span>
          <h1 className="text-4xl sm:text-6xl font-light text-[#1F1C18]">
            The Unbranded Atelier
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#6B6255] max-w-lg leading-relaxed font-light">
            Luxury that does not shout. Double-faced vicuña cashmere, unlined horn button closures, and hand-rolled silk pocket squares crafted for the discerning few.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-white/70 border border-[#E7E2DA] space-y-2">
            <span className="text-[10px] font-sans text-[#8C7A67] uppercase tracking-widest">TEXTILE I</span>
            <h3 className="font-serif font-normal text-lg">Peruvian Vicuña</h3>
            <p className="text-xs font-sans text-[#6B6255] leading-relaxed">Sheared every three years in Andean communal chaccu ceremonies.</p>
          </div>
          <div className="p-6 bg-white/70 border border-[#E7E2DA] space-y-2">
            <span className="text-[10px] font-sans text-[#8C7A67] uppercase tracking-widest">TEXTILE II</span>
            <h3 className="font-serif font-normal text-lg">Irish Linen Milled 1888</h3>
            <p className="text-xs font-sans text-[#6B6255] leading-relaxed">Woven on slow shuttle looms with natural flax seed irregularities.</p>
          </div>
          <div className="p-6 bg-white/70 border border-[#E7E2DA] space-y-2">
            <span className="text-[10px] font-sans text-[#8C7A67] uppercase tracking-widest">TEXTILE III</span>
            <h3 className="font-serif font-normal text-lg">Hand-Rolled Silk</h3>
            <p className="text-xs font-sans text-[#6B6255] leading-relaxed">Four stitches per centimeter hand-finished in Como workshops.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="quiet-luxury" />
    </div>
  );
};
