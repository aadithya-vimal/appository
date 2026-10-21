"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const SwissMinimalismWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#000000] font-sans selection:bg-[#FF0000] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a href="/" className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-black text-white text-xs font-bold uppercase tracking-[0.3em] hover:bg-red-600 transition-all">
          ← APPOSITORY // HELVETICA
        </a>
      )}
      <div className="max-w-4xl mx-auto space-y-10">
        <header className="grid grid-cols-4 gap-px bg-black">
          <div className="col-span-3 p-8 bg-white space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-neutral-400">ZURICH · HAAS'SCHE SCHRIFTGIESSEREI · 1957</span>
            <h1 className="text-6xl sm:text-9xl font-extrabold leading-none tracking-tighter uppercase">Helvetica</h1>
          </div>
          <div className="col-span-1 bg-[#FF0000]" />
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs">
          <p className="text-sm leading-relaxed text-neutral-700">Swiss International Typographic Style. Objective, neutral, mathematical grid systems. No decorative ornament. Total structural clarity through systematic spacing and optical alignment.</p>
          <div className="space-y-3">
            {["Objective neutrality", "Mathematical grids", "Helvetica Neue", "Flush left ragged right", "Systematic spacing"].map(p => (
              <div key={p} className="flex items-center gap-3 border-b border-neutral-100 pb-2">
                <div className="w-2 h-2 bg-black shrink-0" />
                <span className="text-xs font-mono">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
