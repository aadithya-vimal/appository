"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { AlertCircle, Sparkles, Compass, X, Check } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const BrokenUiShatteredWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080B12] text-[#E2E8F0] font-mono selection:bg-[#EF4444] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="broken-ui" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      {/* Deconstructed shattered UI components */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#EF4444] bg-[#101624] p-8 sm:p-14 space-y-6 shadow-2xl relative rotate-[1deg]">
          <div className="flex justify-between items-center text-xs text-[#EF4444] uppercase tracking-[0.3em] font-black border-b border-red-950 pb-3">
            <span>DECONSTRUCTIVIST UI // Z-INDEX: 9999999 OVERFLOW EXPLOSION</span>
            <span className="text-yellow-400">POSITION: ABSOLUTE ERROR</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Detached Modals &amp;<br /><span className="text-[#EF4444] rotate-[-2deg] inline-block">Shattered UI</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-sans font-light">
            UI components breaking free from the flexbox flow, overlapping tilted dialog windows, misaligned input fields escaping their container cards, and structural interface anarchy.
          </p>
        </header>

        {/* Shattered UI Fragmented Cards */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "DETACHED MODAL DIALOG",
              rot: "rotate-[-3deg] translate-y-2 border-red-500",
              desc: "Close button floating 40 pixels outside the modal frame, title text overflowing the header container.",
            },
            {
              title: "UNBOUNDED FORM INPUT",
              rot: "rotate-[2.5deg] translate-x-1 border-blue-500",
              desc: "Submit button half-submerged beneath the footer grid with cursor offset by 300 pixels.",
            },
            {
              title: "ORPHANED DROPDOWN MENU",
              rot: "rotate-[-1.5deg] -translate-y-3 border-amber-500",
              desc: "Flyout menu stuck at screen coordinates (0, 0) while parent navigation item scrolls away.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-6 bg-[#121A2C] border-2 space-y-2 shadow-xl transition-all ${item.rot}`}
            >
              <span className="text-[10px] text-red-400 uppercase font-bold block">Z-INDEX ANOMALY</span>
              <h3 className="text-sm font-bold text-white uppercase">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="broken-ui" footerNote={"DECONSTRUCTIVIST FRONT-END ARCHITECTURE // CSS BREAKDOWN FLEXBOX / GRID SYSTEM DISCONNECTED"} />
    </div>
  );
};
