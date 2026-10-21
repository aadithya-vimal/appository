"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Edit3, Sparkles, Box, Compass } from "lucide-react";

export const DoodleNotebookWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAFBFF] text-[#1E3A8A] font-mono selection:bg-[#DBEAFE] selection:text-[#1E3A8A] overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#1D4ED8] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-black transition-all shadow-md rotate-[-2deg]"
        >
          ← APPOSITORY // BIC-BLUE-MARGINS
        </a>
      )}

      {/* Ruled notebook paper with red margin line */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#93C5FD] rounded-2xl bg-white p-8 sm:p-14 space-y-6 shadow-md relative">
          <div className="flex justify-between items-center text-xs text-[#EF4444] uppercase tracking-[0.3em] font-black border-b border-[#BFDBFE] pb-3">
            <span>COLLEGE RULED SPIRAL NOTEBOOK // BIC CRISTAL 1.0MM BLUE PEN</span>
            <span className="text-[#1D4ED8]">PERIOD 4: CHEMISTRY CLASS</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-[#1D4ED8] leading-none">
            3D Cubes &amp;<br /><span className="text-[#3B82F6]">Margin Doodles</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-medium">
            Shaded isometric perspective cubes, the immortal universal 'Cool S' graffiti symbol, looping tornado swirls, and subconscious creativity wandering through high school lecture notes.
          </p>
        </header>

        {/* Notebook Margin Masterpieces */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              doodle: "THE UNIVERSAL 'COOL S'",
              style: "14 Parallel Stitches Joined",
              desc: "The geometric phenomenon drawn by millions of students across generations on desk corners and binder covers.",
            },
            {
              doodle: "ISOMETRIC FLOATING CUBES",
              style: "Cross-Hatched Shadow Faces",
              desc: "Stairways leading nowhere, Escher-inspired impossible geometric bridges cascading down the left red margin line.",
            },
            {
              doodle: "SPIRALING TORNADO FUNNELS",
              style: "High-Pressure Ballpoint Loops",
              desc: "Aggressive circular ink whirlpools pressing so hard into the paper that they leave deep indentations on the next three pages.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-xl bg-white border-2 border-[#BFDBFE] space-y-2 shadow-sm">
              <span className="text-[10px] text-[#EF4444] font-black uppercase block">{card.style}</span>
              <h3 className="text-base font-black text-[#1D4ED8] uppercase">{card.doodle}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#BFDBFE] pt-6 flex flex-wrap justify-between text-xs text-[#60A5FA] uppercase tracking-widest font-bold">
          <span>SPONTANEOUS MIND-WANDERING IS THE CRADLE OF INVENTION</span>
          <span>BELL RINGS IN 5 MINUTES</span>
        </footer>
      </div>
    </div>
  );
};
