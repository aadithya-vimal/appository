"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Mail, Sparkles, Feather, Bookmark } from "lucide-react";

export const StationeryDeskAtelierWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5F2] text-[#29221E] font-serif selection:bg-[#E8D4C8] selection:text-[#29221E] overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#1E3A2F] text-white text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#D4AF37] hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // BOND-STREET-STATIONERY
        </a>
      )}

      {/* Desk blotter layout */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b-2 border-[#D4AF37] pb-10 space-y-6">
          <div className="flex justify-between items-center text-xs font-sans text-[#1E3A2F] uppercase tracking-[0.3em] font-bold">
            <span>STATIONERY ATELIER // NEW BOND STREET LONDON · 1887</span>
            <span className="text-[#D4AF37]">WATERMARKED FEATHERWEIGHT PAPER</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-[#29221E] leading-none">
            Gilt Edges &amp;<br /><span className="text-[#1E3A2F] not-italic font-normal">Tissue-Lined Envelopes</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-light">
            Pale blue wafer-thin featherweight paper with hand-gilded edges, silk tissue-lined envelopes protecting personal thoughts, and heavy brass desk paperweights holding order against time.
          </p>
        </header>

        {/* Desktop Stationery Collections */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              item: "SMYTHSON FEATHERWEIGHT PAPER",
              spec: "Pale Blue 50 GSM Bible Paper",
              desc: "Engineered to be astonishingly thin yet completely impervious to fountain pen ink bleed-through, gilded by hand on all three edges.",
            },
            {
              item: "SILK TISSUE-LINED ENVELOPES",
              spec: "Hand-Folded Diamond Flap",
              desc: "Lined with patterned Italian marbled silk paper to provide complete privacy when held up against bright window light.",
            },
            {
              item: "SOLID BRASS DESK TOOLS",
              spec: "Turned Brass Letter Opener",
              desc: "Machined from solid bar stock with heavy reassuring heft to slice cleanly through sealed correspondence folds.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 bg-white border border-[#E5DCD6] space-y-2 shadow-sm hover:border-[#1E3A2F] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#D4AF37] uppercase tracking-wider block font-bold">
                {card.spec}
              </span>
              <h3 className="text-xl font-normal italic text-[#29221E]">{card.item}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#E5DCD6] pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest font-bold">
          <span>BY APPOINTMENT TO THE ROYAL HOUSEHOLDS OF GREAT BRITAIN</span>
          <span>STATIONERY IS THE COURTESY OF CIVILIZATION</span>
        </footer>
      </div>
    </div>
  );
};
