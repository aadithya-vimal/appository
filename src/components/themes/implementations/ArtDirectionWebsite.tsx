"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ArtDirectionWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#0F0F0F] text-white font-sans selection:bg-white selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="art-direction" isStandalone={isStandalone} />
      <div id="hero">
      <div className="min-h-screen flex flex-col">
        {/* Massive typographic hero */}
        <div className="flex-1 flex items-center px-8 sm:px-16 py-20">
          <div className="space-y-2">
            <span className="text-xs font-mono text-white/30 uppercase tracking-[0.5em]">ART DIRECTION · VISUAL AUTHORITY</span>
            <h1 className={`${isMobileView ? "text-4xl break-words" : "text-[clamp(60px,10vw,120px)]"} font-black uppercase leading-none tracking-tighter text-white`}>
              The<br /><span className="text-white/20">Visual</span><br />Idea
            </h1>
          </div>
        </div>
        <div className={`border-t border-white/10 grid ${isMobileView ? 'grid-cols-2' : 'grid-cols-4'}`}>
          {["CAMPAIGN", "IDENTITY", "EDITORIAL", "DIRECTION"].map(label => (
            <div key={label} className="p-6 border-r border-white/10 last:border-0">
              <span className="text-xs font-mono text-white/40 uppercase tracking-widest block">{label}</span>
              <span className="text-xs text-white/20 mt-2 block">2026</span>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="art-direction" />
    </div>
  );
};
