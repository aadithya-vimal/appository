"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { BookOpen, Eye, Feather } from "lucide-react";

export const GraphicNovelWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#050505] text-[#E0E0E0] font-serif selection:bg-[#990000] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-[#990000] text-white text-[10px] font-sans uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // NOIR-NOVEL
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b-2 border-neutral-700 pb-8 space-y-4">
          <div className="flex justify-between items-center text-xs font-sans text-neutral-400 uppercase tracking-[0.4em] font-bold">
            <span>PRESTIGE FORMAT GRAPHIC NOVEL // FRANK MILLER NOIR</span>
            <span className="text-[#990000]">CHAPTER IV: THE RAIN NEVER STOPS</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-white leading-none">
            Sin &amp;<br /><span className="text-[#990000]">Shadow</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-sans font-light">
            Pure chiaroscuro inking, stark silhouette cross-hatching, heavy rain streak diagonals, 9-panel cinematic pacing, and brooding hard-boiled internal monologue.
          </p>
        </header>

        {/* Cinematic Widescreen Noir Panels */}
        <div className="space-y-6">
          {[
            {
              panel: "PANEL I // WIDE ESTABLISHING",
              quote: "The streetlights flickered against the wet asphalt. A cold wind blew off the docks, carrying the stench of old oil and broken promises.",
            },
            {
              panel: "PANEL II // CLOSE-UP ON TRENCH COAT",
              quote: "He pulled his collar up against the sleet. His match sputtered twice before catching, illuminating scarred knuckles and steady eyes.",
            },
            {
              panel: "PANEL III // LOW-ANGLE SILHOUETTE",
              quote: "Justice isn't blind in this city. She just looks the other way when the money is right.",
            },
          ].map((panel, i) => (
            <div
              key={i}
              className="border-2 border-neutral-700 bg-[#0F0F12] p-8 space-y-3 shadow-2xl hover:border-neutral-400 transition-colors"
            >
              <div className="flex justify-between text-xs font-sans text-[#990000] font-black uppercase tracking-widest">
                <span>{panel.panel}</span>
                <span>BRUSH &amp; INDIA INK</span>
              </div>
              <p className="text-sm sm:text-base italic text-neutral-200 leading-relaxed font-serif">
                "{panel.quote}"
              </p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-800 pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-500 uppercase tracking-widest">
          <span>HIGH-GSM MATTE HEAVYWEIGHT STOCK</span>
          <span>EISNER AWARD NOMINEE · 1986</span>
        </footer>
      </div>
    </div>
  );
};
