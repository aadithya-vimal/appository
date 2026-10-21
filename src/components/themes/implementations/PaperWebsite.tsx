"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Layers, FileText, Scissors, Bookmark } from "lucide-react";

interface PaperWebsiteProps {
  isStandalone?: boolean;
}

export const PaperWebsite: React.FC<PaperWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EAE5D9] text-[#2D2A26] font-serif selection:bg-[#C2B8A3] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#FAF8F5] text-[#2D2A26] text-xs font-sans font-bold uppercase tracking-wider hover:bg-white transition-all shadow-[2px_2px_5px_rgba(0,0,0,0.15)]"
        >
          ← APPOSITORY // PAPER-SHEET
        </a>
      )}

      {/* Fiber Grain Texture Emulation */}
      <div className="absolute inset-0 bg-[radial-gradient(#C2B8A3_15%,transparent_16%)] bg-[size:24px_24px] opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        {/* Layered Paper Sheet */}
        <header className="p-8 sm:p-12 bg-[#FAF8F5] shadow-[0_12px_28px_rgba(45,42,38,0.15)] space-y-4 border border-[#DDD6C8] relative">
          <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#877E6E] font-bold block">
            COTTON VELLUM · 300 GSM ARCHIVAL SHEET
          </span>
          <h1 className="text-4xl sm:text-6xl font-light text-[#1F1C18]">
            Physical Paper Craft
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#5C5549] max-w-xl leading-relaxed">
            Tactile paper layers casting real ambient drop shadows, deckled edge cuts, unbleached cotton fibers, and letterpress ink bite.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-[#FAF8F5] shadow-[0_8px_16px_rgba(45,42,38,0.1)] border border-[#DDD6C8] space-y-2">
            <h3 className="font-serif text-lg text-[#1F1C18]">Fiber Texture</h3>
            <p className="text-xs font-sans text-[#5C5549] leading-relaxed">Organic interlocking wood and cotton fibers producing subtle surface relief.</p>
          </div>
          <div className="p-6 bg-[#FAF8F5] shadow-[0_8px_16px_rgba(45,42,38,0.1)] border border-[#DDD6C8] space-y-2">
            <h3 className="font-serif text-lg text-[#1F1C18]">Physical Shadows</h3>
            <p className="text-xs font-sans text-[#5C5549] leading-relaxed">Soft diffuse shadows reflecting real-world paper sheet elevation.</p>
          </div>
          <div className="p-6 bg-[#FAF8F5] shadow-[0_8px_16px_rgba(45,42,38,0.1)] border border-[#DDD6C8] space-y-2">
            <h3 className="font-serif text-lg text-[#1F1C18]">Ink Absorbency</h3>
            <p className="text-xs font-sans text-[#5C5549] leading-relaxed">Porous cellulose fiber sucking ink inward rather than sitting as a plastic film.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
