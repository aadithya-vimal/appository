"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Music, Sparkles, Compass } from "lucide-react";

export const IvoryPianoAtelierWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5EB] text-[#29221B] font-serif selection:bg-[#D4AF37] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#29221B] text-[#FAF5EB] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#D4AF37] hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // STEINWAY-ATELIER
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b-2 border-[#D4AF37] pb-10 space-y-6">
          <div className="flex justify-between items-center text-xs font-sans text-[#D4AF37] uppercase tracking-[0.3em] font-bold">
            <span>CONCERT GRAND PIANO ATELIER // MODEL D 9-FOOT INSTRUMENT</span>
            <span className="text-neutral-500">HAMBURG &amp; NEW YORK · 1853</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-[#29221B] leading-none">
            Antique Ivory &amp;<br /><span className="text-[#8C6D46] font-normal not-italic">Polished Ebony</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-light">
            Eighty-eight keys weighted individually with lead plugs, Bavarian Sitka spruce soundboards vibrating across three registers, hand-voiced virgin wool felt hammers, and warm tactile luster.
          </p>
        </header>

        {/* 88-Key Keyboard Action */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              component: "NATURAL IVORY SURFACES",
              detail: "Microporous Moisture Absorption",
              desc: "Vintage key coverings providing tactile fingertip grip that prevents slipping during fast Chopin Etude arpeggios.",
            },
            {
              component: "DIAPHRAGMATIC SOUNDBOARD",
              detail: "Quartersawn Bavarian Spruce",
              desc: "Tapered from 9mm thickness at the center to 6mm at the perimeter to allow free acoustic resonance of low bass notes.",
            },
            {
              component: "CAST IRON HARP PLATE",
              detail: "20 Tons of String Tension",
              desc: "Poured in gray iron bell molds, supporting the crushing cumulative tension of 230 high-tensile steel piano strings.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border border-[#E3DAC8] space-y-2 shadow-sm hover:border-[#D4AF37] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#D4AF37] uppercase tracking-wider block font-bold">
                {item.detail}
              </span>
              <h3 className="text-xl font-normal italic text-[#29221B]">{item.component}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#E3DAC8] pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest font-bold">
          <span>THE INSTRUMENT OF THE IMMORTALS // 12,116 INDIVIDUAL PARTS</span>
          <span>VOICED BY MASTER TECHNICIAN FRANZ SCHMIDT</span>
        </footer>
      </div>
    </div>
  );
};
