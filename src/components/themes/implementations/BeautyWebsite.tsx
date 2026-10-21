"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Droplets, Heart, Sun } from "lucide-react";

export const BeautyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FDFBF7] text-[#2D2625] font-serif selection:bg-[#E8C5C8] selection:text-[#2D2625] overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#E8C5C8] text-[#2D2625] text-[10px] font-sans uppercase tracking-[0.2em] font-bold hover:bg-[#2D2625] hover:text-white transition-all shadow-sm"
        >
          ← APPOSITORY // BOTANICAL-GLOW
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-[#EADBCE] rounded-3xl bg-white/90 p-8 sm:p-14 space-y-6 text-center shadow-sm">
          <div className="flex justify-center items-center gap-2 text-xs font-sans text-[#A87B7F] uppercase tracking-[0.3em] font-bold">
            <Sparkles className="w-4 h-4 text-[#D89B9E]" />
            <span>CLEAN BOTANICAL SKINCARE // 100% ORGANIC ACTIVE ELIXIRS</span>
            <Sparkles className="w-4 h-4 text-[#D89B9E]" />
          </div>

          <h1 className="text-5xl sm:text-8xl font-light italic tracking-tight text-[#2D2625] leading-none">
            Dewy Radiant<br /><span className="font-normal text-[#D89B9E] not-italic">Luminescence</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed font-sans font-light">
            Cold-pressed Chilean rosehip seed oil, plant-derived squalane, multi-molecular hyaluronic acid serum, and restorative barrier restoration for healthy, luminous skin.
          </p>
        </header>

        {/* Botanical Skincare Rituals */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              step: "STEP 01 // NOURISH",
              title: "Rosehip Seed Facial Oil",
              actives: "Trans-Retinoic Acid & Linoleic Omegas",
              desc: "Deep amber cold-pressed virgin seed oil delivering high-potency pro-vitamin A to restore environmental UV stress.",
            },
            {
              step: "STEP 02 // HYDRATE",
              title: "Marine Hyaluronic Mist",
              actives: "Triple Molecular Weight + Kelp",
              desc: "Micro-fine mist penetrating multiple epidermal layers to bind 1,000 times its weight in pure cellular moisture.",
            },
            {
              step: "STEP 03 // SEAL",
              title: "Ceramide Barrier Balm",
              actives: "Ceramides NP, AP, EOP + Phytosterols",
              desc: "Whipped cloud-like emulsion mimicking natural stratum corneum lipid bilayers to lock in long-lasting hydration.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white border border-[#EADBCE] space-y-2 shadow-sm hover:border-[#D89B9E] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#A87B7F] uppercase tracking-wider block font-bold">
                {item.step}
              </span>
              <h3 className="text-xl font-normal text-[#2D2625]">{item.title}</h3>
              <div className="text-[11px] font-sans text-[#D89B9E] font-medium">{item.actives}</div>
              <p className="text-xs text-neutral-500 leading-relaxed font-sans font-light pt-1">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#EADBCE] pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest font-bold">
          <span>CRUELTY-FREE · LEAPING BUNNY CERTIFIED · ZERO SYNTHETIC FRAGRANCE</span>
          <span>PACKAGED IN INFINITELY RECYCLABLE AMBER GLASS</span>
        </footer>
      </div>
    </div>
  );
};
