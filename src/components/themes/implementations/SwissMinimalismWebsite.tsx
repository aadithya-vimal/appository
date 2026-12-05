"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const SwissMinimalismWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#000000] font-sans selection:bg-[#FF0000] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="swiss-minimalism" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">
      <div className="max-w-4xl mx-auto space-y-10">
        <header className={`grid gap-px bg-black ${isMobileView ? "grid-cols-1" : "grid-cols-4"}`}>
          <div className={`${isMobileView ? "col-span-1 p-5" : "col-span-3 p-8"} bg-white space-y-4 min-w-0`}>
            <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-neutral-400">ZURICH · HAAS'SCHE SCHRIFTGIESSEREI · 1957</span>
            <h1 className="text-6xl sm:text-9xl font-extrabold leading-none tracking-tighter uppercase">Helvetica</h1>
          </div>
          <div className={`${isMobileView ? "h-4 col-span-1" : "col-span-1"} bg-[#FF0000]`} />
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
      <ThemeEcosystemSuite slug="swiss-minimalism" />
    </div>
  );
};
