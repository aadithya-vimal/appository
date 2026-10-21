"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { BookOpen, Sparkles, Flame, Feather } from "lucide-react";

export const MedievalParchmentCodexWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EFE3C3] text-[#241C14] font-serif selection:bg-[#991B1B] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#991B1B] text-white text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#241C14] transition-all shadow-md"
        >
          ← APPOSITORY // MONASTIC-VELLUM
        </a>
      )}

      {/* Scraped calfskin vellum texture */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-4 border-[#241C14] bg-[#F7EED4] p-8 sm:p-14 space-y-6 shadow-[8px_8px_0px_#241C14] relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#991B1B] uppercase tracking-[0.3em] font-black border-b-2 border-[#241C14] pb-3">
            <span>BENEDICTINE SCRIPTORIUM CODEX // CALFSKIN VELLUM &amp; GOLD LEAF</span>
            <span className="text-[#CA8A04]">BURNISHED WITH DOG'S TOOTH</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black tracking-tight text-[#241C14] leading-none">
            Calfskin Vellum &amp;<br /><span className="text-[#991B1B]">Rubric Minium</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed font-sans font-medium">
            Animal pelts stretched across circular wooden herse frames and scraped paper-thin with crescent lunellum knives, inscribed with oak gall ink, and illuminated with beaten Byzantine gold leaf.
          </p>
        </header>

        {/* Monastic Manuscript Scriptorium Arts */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              craft: "TEXTURA QUADRATA CALLIGRAPHY",
              origin: "Goose Feather Quill & Oak Gall",
              desc: "Dense gothic blackletter woven like fabric across ruled lead point guidelines, with vertical strokes mimicking cathedral columns.",
            },
            {
              craft: "BURNISHED 24K GOLD LEAF",
              origin: "Armenian Bole Gesso Base",
              desc: "Gold leaf breathed gently onto moist gesso plaster and burnished with a smooth agate stone until it shines like mirror sunbeams.",
            },
            {
              craft: "LAPIS LAZULI ULTRAMARINE",
              origin: "Badakhshan Afghan Mines",
              desc: "Crushed semi-precious stone mixed with egg white glair to illuminate the virgin's robes with luminous eternal heavenly blue.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#F7EED4] border-2 border-[#241C14] space-y-2 shadow-[4px_4px_0px_#241C14]"
            >
              <span className="text-[10px] font-mono text-[#CA8A04] uppercase tracking-wider block font-bold">
                {item.origin}
              </span>
              <h3 className="text-base font-bold uppercase text-[#241C14]">{item.craft}</h3>
              <p className="text-xs text-neutral-700 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#241C14] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-600 uppercase tracking-widest font-bold">
          <span>IN PRINCIPIO ERAT VERBUM // LINCOLN CATHEDRAL MEDIEVAL LIBRARY</span>
          <span>ANNO DOMINI MCCLXXIV</span>
        </footer>
      </div>
    </div>
  );
};
