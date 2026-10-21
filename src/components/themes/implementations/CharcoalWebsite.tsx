"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Edit3, Compass } from "lucide-react";

export const CharcoalWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#1A1A1C] text-[#EDEAE4] font-serif selection:bg-[#48484A] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#48484A] text-white text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // WILLOW-CHARCOAL
        </a>
      )}

      {/* Textured paper grain & carbon smudges */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-neutral-700 bg-[#222226] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs font-sans text-neutral-400 uppercase tracking-[0.3em] font-bold border-b border-neutral-700 pb-3">
            <span>FINE ARTS DRAWING ATELIER // WILLOW VINE &amp; COMPRESSED CARBON</span>
            <span className="text-neutral-400">ARCHES 300 GSM COLD PRESS</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-white leading-none">
            Willow Vine &amp;<br /><span className="text-neutral-400 not-italic font-normal">Kneaded Rubber</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Burnt willow twigs carbonized in airtight kilns, velvety deep black shading softened by blending stumps, kneaded erasers pulling out brilliant highlights, and aerosol fixative locks.
          </p>
        </header>

        {/* Charcoal Drawing Techniques */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              tool: "WILLOW VINE CHARCOAL",
              grade: "Natural Uncompressed Twigs",
              desc: "Extremely soft, light, and velvety sticks allowing rapid gestural life drawing sketches that can be wiped away with a single thumb swipe.",
            },
            {
              tool: "COMPRESSED CHARCOAL 6B",
              grade: "Soot Mixed with Gum Binder",
              desc: "Deep, intense, unyielding pitch black tones that bond deeply into heavy paper fibers for profound dramatic chiaroscuro contrast.",
            },
            {
              tool: "TORTILLON BLENDING STUMP",
              grade: "Tightly Rolled Felt Paper",
              desc: "Softening razor pencil marks into smooth photographic gradations of shadow across the curves of anatomical cheekbones.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#222226] border border-neutral-700 space-y-2 hover:border-white transition-colors"
            >
              <span className="text-[10px] font-sans text-neutral-400 uppercase tracking-wider block font-bold">
                {item.grade}
              </span>
              <h3 className="text-lg font-normal italic text-white">{item.tool}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-700 pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-500 uppercase tracking-widest font-bold">
          <span>ATELIER DES BEAUX-ARTS LIFE DRAWING SESSION</span>
          <span>MATTE WORKABLE FIXATIVE APPLIED // NON-YELLOWING</span>
        </footer>
      </div>
    </div>
  );
};
