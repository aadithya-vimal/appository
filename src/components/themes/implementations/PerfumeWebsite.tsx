"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Sparkles, Droplet, Clock } from "lucide-react";

export const PerfumeWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#141210] text-[#EAE4DC] font-serif selection:bg-[#D4A373] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#D4A373] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // HAUTE-PARFUMERIE
        </a>
      )}

      {/* Amber glowing flacon glass */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-[#3D352E] rounded-[36px] bg-[#1C1815]/90 p-8 sm:p-14 space-y-6 shadow-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-xs font-mono text-[#D4A373] uppercase tracking-[0.3em] font-bold border-b border-[#3D352E]/60 pb-3">
            <span>GRASSE ATELIER // EXTRAIT DE PARFUM 28% CONCENTRATION</span>
            <span>NOSE: JEAN-CLAUDE ELLENA</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-light italic tracking-tight text-white leading-none">
            Orris Root &amp;<br /><span className="text-[#D4A373]">Smoked Vetiver</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Italian Calabrian bergamot, three-year cellar-aged Florentine iris pallida butter, Haitian vetiver roots washed in rain, and mystical ambergris sillage.
          </p>
        </header>

        {/* Olfactory Note Pyramid */}
        <div className="border border-[#3D352E] rounded-3xl bg-[#1C1815] p-8 space-y-6">
          <div className="text-xs font-mono text-[#D4A373] uppercase tracking-widest font-bold border-b border-[#3D352E] pb-3">
            THE OLFACTORY PYRAMID // VOLATILITY CHRONOLOGY
          </div>

          <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {[
              {
                tier: "TOP NOTES // 0 TO 30 MINS",
                notes: "Calabrian Bergamot & Pink Pepper",
                desc: "Bright sparkling citrus explosion with effervescent spicy facets cutting through the cool morning air.",
              },
              {
                tier: "HEART NOTES // 30 MINS TO 4 HOURS",
                notes: "Florentine Orris & Night Jasmine",
                desc: "Powdery aristocratic violet-like suede notes blended with lush narcotic nocturnal white petals.",
              },
              {
                tier: "BASE NOTES // 4 HOURS TO 24 HOURS",
                notes: "Smoked Vetiver, Oud & Ambergris",
                desc: "Deep earthy roots, mineral salt sea breeze, and rich resinous oud anchoring the skin sillage for days.",
              },
            ].map((item, i) => (
              <div key={i} className="p-5 rounded-2xl bg-[#141210] border border-[#3D352E] space-y-2">
                <span className="text-[10px] font-mono text-[#D4A373] uppercase tracking-wider block font-bold">
                  {item.tier}
                </span>
                <h3 className="text-lg font-normal text-white">{item.notes}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <footer className="border-t border-[#3D352E] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>HAND-FILLED &amp; LABELED AT 18 RUE DE SÉVIGNÉ PARIS</span>
          <span>MACERATION TIME: 90 DAYS IN STAINLESS STEEL VATS</span>
        </footer>
      </div>
    </div>
  );
};
