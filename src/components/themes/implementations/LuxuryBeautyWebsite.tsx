"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Crown, Sparkles, Award, Shield } from "lucide-react";

export const LuxuryBeautyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#081710] text-[#EDEFEA] font-serif selection:bg-[#E5C158] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#E5C158] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white transition-all shadow-[0_0_20px_rgba(229,193,88,0.5)]"
        >
          ← APPOSITORY // PRESTIGE-BEAUTÉ
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-[#E5C158]/40 rounded-[36px] bg-[#0E2419]/90 p-8 sm:p-14 space-y-6 shadow-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-xs font-sans text-[#E5C158] uppercase tracking-[0.3em] font-bold border-b border-[#E5C158]/30 pb-3">
            <span>PRESTIGE CELLULAR THERAPY // SWISS REJUVENATION CLINIQUE</span>
            <span>24-KARAT GOLD SPATULA INCLUDED</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-light italic tracking-tight text-white leading-none">
            Cellular Miracle &amp;<br /><span className="text-[#E5C158]">Golden Caviar</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Bio-fermented kelp cellular broth, Siberian sturgeon caviar micro-nutrients, colloidal 24-karat gold suspensions, and transformative cellular longevity.
          </p>
        </header>

        {/* Prestige Formulations */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              product: "LA CRÈME EXTRAORDINAIRE",
              elixir: "3-Month Bio-Fermentation",
              desc: "Infused with light-activated sea kelp enzymes that stimulate natural cellular energy synthesis and elastin density.",
            },
            {
              product: "GOLDEN CAVIAR EYE ELIXIR",
              elixir: "Colloidal Gold Micro-Droplets",
              desc: "Targeting microvascular drainage with peptide complexes and suspended pure gold reflecting dark under-eye circles away.",
            },
            {
              product: "NOCTURNE RECOVERY AMBER",
              elixir: "Stem Cell Orchid Extract",
              desc: "Rare black orchid stem cells harvested from Peruvian cloud forests to optimize nocturnal collagen remodeling.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-[#112D1F] border border-[#E5C158]/30 space-y-2 shadow-lg hover:border-[#E5C158] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#E5C158] uppercase tracking-wider block font-bold">
                {item.elixir}
              </span>
              <h3 className="text-xl font-normal italic text-white">{item.product}</h3>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#E5C158]/30 pt-6 flex flex-wrap justify-between text-xs font-sans text-[#E5C158]/70 uppercase tracking-widest font-bold">
          <span>HAND-BLOWN HEAVY FLACON IN OPALINE CRISTAL</span>
          <span>AVAILABLE EXCLUSIVELY AT SELECT HAUTE SALONS</span>
        </footer>
      </div>
    </div>
  );
};
