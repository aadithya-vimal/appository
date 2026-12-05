"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const PosterTypographyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#FAFAF0] text-[#111] font-sans selection:bg-[#111] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="poster-typography" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-[#FAFAF0] border-4 border-black p-8 sm:p-12 space-y-6">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-neutral-400">POSTER TYPOGRAPHY SYSTEM</span>
            <span className="text-[10px] font-mono text-neutral-300">MCMXXVI</span>
          </div>
          <h1 className={`${isMobileView ? "text-4xl break-words" : "text-[clamp(64px,14vw,160px)]"} font-black uppercase leading-none tracking-tighter text-black`}>
            DISPLAY<br />TYPE
          </h1>
          <div className="w-full h-1 bg-black" />
          <div className={`grid gap-4 ${isMobileView ? 'grid-cols-1' : 'grid-cols-3'}`}>
            {[
              { text: "BOLD", style: "font-black text-2xl" },
              { text: "condensed", style: "font-light text-base italic" },
              { text: "EXTENDED LETTERFORMS", style: "font-extrabold text-sm tracking-[0.3em]" }
            ].map(item => (
              <div key={item.text} className={item.style}>{item.text}</div>
            ))}
          </div>
          <div className="border-t border-black pt-4">
            <p className="text-xs text-neutral-500 font-mono leading-relaxed">Poster typography operates at scale where individual letterforms become architectural elements. The relationship between positive stroke and negative counter becomes the primary design decision.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="poster-typography" />
    </div>
  );
};
