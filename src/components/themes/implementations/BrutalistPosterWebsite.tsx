"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface BrutalistPosterWebsiteProps {
  isStandalone?: boolean;
}

export const BrutalistPosterWebsite: React.FC<BrutalistPosterWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#111111] text-[#FFFFFF] font-sans selection:bg-[#FFFF00] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="brutalist-typography" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto border-8 border-white p-6 sm:p-12 space-y-8 bg-black shadow-[16px_16px_0px_#FFFF00]">
        <div className="flex justify-between items-start text-xs font-mono font-bold tracking-widest text-[#FFFF00] border-b-4 border-white pb-4">
          <span>KUNSTHALLE BASEL · TYPOGRAFISCHE MONATE</span>
          <span>1964 // AUSSTELLUNG</span>
        </div>

        {/* Monumental 14vw Typography Collision */}
        <div className="space-y-0 leading-none tracking-tighter">
          <div className="text-6xl sm:text-9xl font-black uppercase text-white hover:text-[#FFFF00] transition-colors">
            ORDNUNG
          </div>
          <div className="text-6xl sm:text-9xl font-black uppercase text-white/40 hover:text-white transition-colors">
            UND CHAOS
          </div>
          <div className="text-6xl sm:text-9xl font-black uppercase text-[#FFFF00]">
            IN FORM
          </div>
        </div>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"} border-t-4 border-white pt-6 text-xs font-mono`}>
          <div className="space-y-1">
            <span className="text-[#FFFF00] font-bold">01 / DAS RASTER</span>
            <p className="text-neutral-400">Strict mathematical grid units determining typographic baseline hierarchies.</p>
          </div>
          <div className="space-y-1">
            <span className="text-[#FFFF00] font-bold">02 / DER KONTRAST</span>
            <p className="text-neutral-400">Zero-gradient black and white contrast asserting pure ideological clarity.</p>
          </div>
          <div className="space-y-1">
            <span className="text-[#FFFF00] font-bold">03 / DIE ASYMMETRIE</span>
            <p className="text-neutral-400">Dynamic left-aligned ragged right column blocks pulling the viewer inward.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="brutalist-typography" />
    </div>
  );
};
