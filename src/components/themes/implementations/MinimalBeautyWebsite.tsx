"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Check, Sparkles } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const MinimalBeautyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#111827] font-sans selection:bg-black selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="minimal-beauty" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      <div className="max-w-3xl mx-auto space-y-16">
        <header className="space-y-6 pt-10 border-b border-neutral-200 pb-12">
          <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400 uppercase tracking-[0.4em]">
            <span>NORDIC SKIP-CARE // FORMULATION DICTIONARY</span>
            <span>INGREDIENT COUNT: &lt; 8 PER FORMULA</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-light tracking-tight text-black leading-none">
            Only What<br />Your Skin Needs
          </h1>

          <p className="text-xs sm:text-sm text-neutral-500 max-w-md leading-relaxed font-mono">
            Stripping away the 10-step marketing routine. Pure bio-compatible lipids, soothing centella asiatica, and barrier protection without fragrance, essential oils, or dyes.
          </p>
        </header>

        {/* Minimal 3-Step Essentials */}
        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              num: "01 // CLEANSE",
              name: "Matcha Hemp Hydrating Cleanser",
              inci: "Camellia Sinensis Leaf Water, Hemp Seed Oil, Coco-Glucoside",
              desc: "Non-stripping jelly cleanser maintaining natural skin pH at 5.5 without foaming sulfates.",
            },
            {
              num: "02 // REPAIR",
              name: "Great Barrier Relief Serum",
              inci: "Tamanu Oil (10%), Ceramide NP, Rosehip Fruit Extract",
              desc: "Soothing conditioning serum restoring damaged acid mantles caused by over-exfoliation.",
            },
            {
              num: "03 // PROTECT",
              name: "Beet The Sun SPF 50+ PA++++",
              inci: "Zinc Oxide (18%), Red Beet Extract, Allantoin",
              desc: "Invisible daily broad-spectrum mineral shield protecting against UVA/UVB and blue light.",
            },
          ].map((item, i) => (
            <div key={i} className="space-y-3">
              <span className="text-[10px] font-mono text-neutral-400 block font-bold">{item.num}</span>
              <h3 className="text-base font-bold uppercase text-black">{item.name}</h3>
              <div className="text-[11px] font-mono text-neutral-400 leading-tight">{item.inci}</div>
              <p className="text-xs text-neutral-600 leading-relaxed font-light pt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="minimal-beauty" footerNote={"TRANSPARENT INCI DECLARATION · NO HIDDEN FRAGRANCES RECYCLABLE MONO-MATERIAL ALUMINUM TUBES"} />
    </div>
  );
};
