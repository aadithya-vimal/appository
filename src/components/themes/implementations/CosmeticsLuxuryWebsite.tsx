"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Droplet, ShieldCheck, Heart } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const CosmeticsLuxuryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#FAF5F3] text-[#2D2423] font-sans selection:bg-[#E8C2B8] selection:text-[#2D2423] overflow-x-clip text-left">
      <ThemeNavbar slug="cosmetics-luxury" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b border-[#E8D9D4] pb-12 text-center space-y-4">
          <span className="text-[10px] uppercase tracking-[0.5em] text-[#9E7368] block font-semibold">
            LABORATOIRE DERMO-CELLULAIRE · SUISSE
          </span>
          <h1 className="text-5xl sm:text-8xl font-serif font-light italic tracking-tight text-[#221918]">
            Élixir Botanique
          </h1>
          <p className="text-xs uppercase tracking-[0.25em] text-[#7A5B52] max-w-md mx-auto leading-relaxed">
            Bio-Identical Cellular Peptides · Cold-Pressed Alpine Edelweiss
          </p>
        </header>

        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              step: "Step 01 // Activate",
              name: "Micro-Essence Infusion",
              vol: "150 ml · €185",
              claim: "99.2% increase in immediate cellular hydration measured via corneometer.",
            },
            {
              step: "Step 02 // Regenerate",
              name: "The Intensive Night Crème",
              vol: "50 ml · €340",
              claim: "Liposomal peptide vector accelerates dermal structural rebuild during circadian REM peak.",
            },
            {
              step: "Step 03 // Shield",
              name: "Mineral UV Veil SPF 50+",
              vol: "60 ml · €120",
              claim: "Non-nano zinc matrix with antioxidant astaxanthin guarding against blue light photo-aging.",
            },
          ].map((item, i) => (
            <div key={i} className="bg-white/70 p-6 rounded-3xl border border-[#E8D9D4] space-y-4 shadow-sm">
              <span className="text-[10px] uppercase tracking-widest text-[#9E7368] font-bold block">
                {item.step}
              </span>
              <h3 className="text-2xl font-serif font-light italic text-[#221918]">{item.name}</h3>
              <div className="text-xs text-[#7A5B52] font-semibold">{item.vol}</div>
              <p className="text-xs text-[#6B5047] leading-relaxed pt-2 border-t border-[#F0E2DE]">
                {item.claim}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-[#E8D9D4] pt-8 flex flex-wrap justify-between items-center text-xs text-[#9E7368] uppercase tracking-widest">
          <span>Clinical Trials: 120 Subjects · 8 Weeks Blind Study</span>
          <span>Dermatologist Approved · Hypoallergenic</span>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="cosmetics-luxury" />
    </div>
  );
};
