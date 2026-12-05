"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const OversizedTypographyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#000] font-sans overflow-x-clip text-left">
      <ThemeNavbar slug="oversized-typography" isStandalone={isStandalone} />
      <div id="hero">
      <div className="p-4 sm:p-10 space-y-0">
        <span className="text-[10px] font-mono text-neutral-300 uppercase tracking-[0.5em]">OVERSIZED TYPOGRAPHY · WHEN TEXT IS THE IMAGE</span>
        <h1 className={`${isMobileView ? "text-4xl break-words" : "text-[clamp(70px,15vw,200px)]"} font-black leading-[0.85] tracking-tighter uppercase text-black mt-4`}>
          BIG.<br />BOLD.<br />HERE.
        </h1>
        <div className="border-t border-neutral-100 mt-8 pt-8 max-w-2xl">
          <p className="text-sm text-neutral-400 leading-relaxed">
            Oversized typography uses type at a scale where individual letterforms become graphic shapes — words functioning simultaneously as text and as visual architecture.
          </p>
        </div>
        <div className={`mt-10 grid gap-0 border border-neutral-100 ${isMobileView ? 'grid-cols-1' : 'grid-cols-3'}`}>
          {["100VW", "0.85 LEADING", "TIGHTER TRACKING"].map(s => (
            <div key={s} className="p-6 border-b sm:border-b-0 sm:border-r border-neutral-100 last:border-0">
              <span className="text-2xl font-black">{s}</span>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="oversized-typography" />
    </div>
  );
};
