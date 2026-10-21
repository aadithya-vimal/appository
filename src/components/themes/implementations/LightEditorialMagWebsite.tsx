"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { BookOpen, Sparkles, Feather } from "lucide-react";

export const LightEditorialMagWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF7F2] text-[#2B2927] font-serif selection:bg-[#E8E2D5] selection:text-[#2B2927] overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#2B2927] text-[#FAF7F2] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#768772] transition-all shadow-md"
        >
          ← APPOSITORY // KINFOLK-CEREAL
        </a>
      )}

      {/* Generous editorial margins */}
      <div className="max-w-4xl mx-auto space-y-20">
        <header className="border-b border-[#E3DCD0] pb-12 space-y-6 pt-10">
          <div className="flex justify-between items-center text-xs font-sans text-[#768772] uppercase tracking-[0.3em] font-bold">
            <span>VOLUME 38 // THE ARCHITECTURE OF SOLITUDE</span>
            <span className="text-neutral-400">COPENHAGEN &amp; KYOTO</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-[#2B2927] leading-none">
            Ceramic Vessels &amp;<br /><span className="text-[#768772] not-italic font-normal">Morning Linen</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-light">
            An exploration of quiet spaces, hand-thrown stoneware cups holding sencha green tea, morning light drifting across unvarnished white oak tables, and the art of slowing down.
          </p>
        </header>

        {/* Editorial Essays */}
        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              chapter: "ESSAY 01 // KYOTO",
              title: "The Imperfection of Raku",
              desc: "How sixteenth-century tea masters found profound spiritual contentment in chipped clay bowls and asymmetrical glazes.",
            },
            {
              chapter: "ESSAY 02 // BORNHOLM",
              title: "Coastal Granite & Salt Air",
              desc: "A remote Danish ceramicist studio harvesting local clay deposits shaped by Baltic winter storms and pine winds.",
            },
            {
              chapter: "ESSAY 03 // PROVENCE",
              title: "Light Through Olive Groves",
              desc: "The geometric rhythm of ancient olive stone terraces absorbing noon heat and releasing fragrance into the dusk.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border border-[#E3DCD0] space-y-2 shadow-sm hover:border-[#768772] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#768772] uppercase tracking-wider block font-bold">
                {item.chapter}
              </span>
              <h3 className="text-xl font-normal italic text-[#2B2927]">{item.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#E3DCD0] pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest font-bold">
          <span>PRINTED ON UNCOATED MUNKEN LYNX 150 GSM PAPER</span>
          <span>SLOW LIVING &amp; CONTEMPLATIVE DESIGN QUARTERLY</span>
        </footer>
      </div>
    </div>
  );
};
