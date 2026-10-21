"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Flame, Sparkles, Paintbrush, Zap } from "lucide-react";

export const GraffitiWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#121214] text-white font-sans selection:bg-[#76FF03] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#76FF03] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_15px_rgba(118,255,3,0.6)]"
        >
          ← APPOSITORY // WILDSTYLE
        </a>
      )}

      {/* Concrete wall spray paint drips */}
      <div className="max-w-4xl mx-auto space-y-10">
        <header className="border-4 border-[#76FF03] rounded-3xl bg-[#1A1A1E] p-8 sm:p-12 space-y-4 shadow-[10px_10px_0px_#FF0055]">
          <div className="flex justify-between items-center text-xs font-mono text-[#76FF03] uppercase tracking-[0.3em] font-black border-b-2 border-neutral-800 pb-3">
            <span>ALL CITY WRITERS // NEW YORK SUBWAY YARD</span>
            <span>FAT CAP AEROSOL · 1982</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase italic tracking-tight bg-gradient-to-r from-[#76FF03] via-[#00F0FF] to-[#FF0055] bg-clip-text text-transparent drop-shadow-[4px_4px_0px_#000]">
            Wildstyle Burner
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-bold">
            Interlocking arrows, 3D extruded drop shadows, dripping fat-cap paint nozzles, Krylon spray cans, and whole-car train burners painted under cover of darkness.
          </p>
        </header>

        {/* Graffiti Writing Anatomy */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              term: "THE TAG // HANDSTYLE",
              cap: "New York Fat Cap",
              desc: "Fast, fluid calligraphic signature sprayed in single continuous marker strokes along subway car doors.",
            },
            {
              term: "THROW-UP // QUICK BUBBLE",
              cap: "Two-Color Fill & Outline",
              desc: "Rapid bubble-letter piece filled in with silver chrome and outlined in black, executed in under 3 minutes.",
            },
            {
              term: "WILDSTYLE MASTERPIECE",
              cap: "Complex Interlocking Lettering",
              desc: "Intricate multi-layered letterforms laced with mechanical arrows, stars, 3D depth bevels, and color blends.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#1A1A1E] border-2 border-neutral-700 space-y-2 shadow-lg hover:border-[#76FF03] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#FF0055] font-black uppercase block">
                {item.cap}
              </span>
              <h3 className="text-lg font-black uppercase italic text-white">{item.term}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-neutral-800 pt-4 flex flex-wrap justify-between text-xs text-neutral-500 uppercase tracking-widest font-black">
          <span>RESPECT THE ARCHITECTURE · CLAIM THE CITY</span>
          <span>AEROSOL LACQUER ON STEEL ROLLING STOCK</span>
        </footer>
      </div>
    </div>
  );
};
