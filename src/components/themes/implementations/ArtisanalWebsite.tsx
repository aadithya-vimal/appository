"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Utensils, Award } from "lucide-react";

export const ArtisanalWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF6EC] text-[#2B231D] font-serif selection:bg-[#BC6C25] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#BC6C25] text-white text-[10px] font-sans uppercase tracking-[0.2em] font-bold hover:bg-[#2B231D] transition-all shadow-md"
        >
          ← APPOSITORY // ARTISANAL-CRAFT
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#D4C3A3] rounded-3xl bg-white p-8 sm:p-14 space-y-4 shadow-sm">
          <div className="flex justify-between items-center text-xs font-mono text-[#BC6C25] uppercase tracking-widest font-bold border-b border-[#E8DCC4] pb-3">
            <span>SLOW FOOD PROVENCE // SMALL-BATCH PRODUCERS GUILD</span>
            <span>BATCH NO. 084 // HARVEST 2024</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-normal tracking-tight text-[#2B231D]">
            Sourdough &amp; Heritage Grains
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans">
            Stone-milled Einkorn flour, 36-hour wild lactobacillus sourdough fermentation, bean-to-bar single-origin Madagascar cacao roasting, and barrel-aged raw apple ciders.
          </p>
        </header>

        {/* Artisanal Culinary Offerings */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              product: "ANCIENT GRAIN BOULE",
              ferment: "36-Hour Cold Proof",
              desc: "100% stone-milled organic heritage Red Fife wheat baked at 250°C in a wood-fired brick deck oven.",
            },
            {
              product: "BEAN-TO-BAR 74% CACAO",
              ferment: "Sambirano Valley Origin",
              desc: "Unroasted heirloom criollo beans stone-ground in granite melangeurs for 72 continuous hours.",
            },
            {
              product: "PET-NAT WILD CIDER",
              ferment: "Native Wild Yeast",
              desc: "Heritage Russet and Kingston Black heirloom apples fermented spontaneously inside unlined glass carboys.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border border-[#D4C3A3] space-y-2 shadow-sm hover:border-[#BC6C25] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#BC6C25] uppercase tracking-wider block font-bold">
                {item.ferment}
              </span>
              <h3 className="text-lg font-normal text-[#2B231D]">{item.product}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#D4C3A3] pt-4 flex flex-wrap justify-between text-xs font-mono text-[#8C7A60] uppercase tracking-widest font-bold">
          <span>ZERO PRESERVATIVES · ZERO CHEMICAL ADDITIVES</span>
          <span>RESPECT FOR THE RAW INGREDIENT &amp; THE LAND</span>
        </footer>
      </div>
    </div>
  );
};
