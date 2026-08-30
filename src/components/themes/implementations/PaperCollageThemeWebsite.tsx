"use client";

import React, { useState } from "react";
import { Scissors, Stamp, Pin, Bookmark, Paperclip, Check, ArrowRight } from "lucide-react";
import { useViewport } from "../glassmorphism/ViewportContext";

interface PaperCollageThemeWebsiteProps {
  themeName?: string;
  isStandalone?: boolean;
}

export const PaperCollageThemeWebsite: React.FC<PaperCollageThemeWebsiteProps> = ({
  themeName = "Paper & Collage",
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [pinnedItem, setPinnedItem] = useState(1);

  return (
    <div className="relative min-h-screen w-full bg-[#EFE6D5] text-[#332A22] font-mono selection:bg-[#8B4513] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {/* Floating Standalone Return Button */}
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-4 py-1.5 bg-[#FFFDF9] border-2 border-dashed border-[#8B4513] hover:bg-[#8B4513] hover:text-white text-[#8B4513] text-xs font-bold uppercase tracking-wider shadow-md transition-all rotate-[-1deg]"
        >
          [ ← APPOSITORY ]
        </a>
      )}

      {/* Scrapbook Board Container */}
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Top Masthead with Tape Strip simulation */}
        <header className="relative bg-[#FFFDF8] p-6 border-2 border-[#D1C2A5] shadow-[4px_4px_15px_rgba(51,42,34,0.1)] rotate-[-0.5deg]">
          {/* Simulated Washi Tape Strip */}
          <div className="absolute -top-3 left-12 w-28 h-6 bg-[#E2D5B8]/80 backdrop-blur-sm border border-white/60 shadow-sm rotate-[-3deg] pointer-events-none" />
          <div className="absolute -top-3 right-12 w-28 h-6 bg-[#E2D5B8]/80 backdrop-blur-sm border border-white/60 shadow-sm rotate-[2deg] pointer-events-none" />

          <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-dashed border-[#C4B291] pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-[#D97706]/20 border-2 border-[#D97706] flex items-center justify-center text-[#92400E]">
                <Scissors className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#332A22]">
                  {themeName} // ATELIER
                </h1>
                <span className="text-xs text-[#786450] font-bold">
                  ISSUE NO. 12 • HANDMADE PRESS & COLLAGE
                </span>
              </div>
            </div>

            {/* Stamp Badge */}
            <div className="border-2 border-dashed border-[#B91C1C] px-3 py-1 text-[#B91C1C] text-xs font-bold uppercase rotate-[-2deg]">
              AUTHENTIC PHYSICAL
            </div>
          </div>
        </header>

        {/* Hero Collage Section */}
        <section className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-12"}`}>
          {/* Left Typed Letter */}
          <div className={`${isMobileView ? "w-full" : "col-span-8"} relative bg-[#FCF8EE] p-8 border-2 border-[#D6C7AA] shadow-[6px_6px_20px_rgba(51,42,34,0.12)] space-y-6 rotate-[0.5deg]`}>
            {/* Paperclip */}
            <div className="absolute -top-3 right-8 text-[#786450]">
              <Paperclip className="w-6 h-6 rotate-45" />
            </div>

            <span className="text-xs uppercase tracking-widest text-[#B45309] font-bold block">
              DISPATCH FROM THE PRINT ROOM
            </span>

            <h2 className={`${isMobileView ? "text-2xl" : "text-3xl sm:text-4xl"} font-bold tracking-tight text-[#292017]`}>
              Tactile imperfection as a digital counter-revolution.
            </h2>

            <p className="text-xs sm:text-sm text-[#4E4033] leading-relaxed">
              When software sanitizes every surface into glassy perfection, the physical grain of paper restores human intimacy. Torn deckled edges, masking tape, rubber ink stamps, and typewriter monospace tell a story of physical labor.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button className="px-6 py-2.5 bg-[#332A22] hover:bg-[#8B4513] text-[#FFFDF8] text-xs font-bold uppercase tracking-wider shadow transition-colors">
                READ ATELIER ZINE ↗
              </button>
              <button className="px-6 py-2.5 bg-[#EFE6D5] border-2 border-[#332A22] text-[#332A22] text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors">
                ARCHIVE SAMPLES
              </button>
            </div>
          </div>

          {/* Right Collage Postcards */}
          <div className={`${isMobileView ? "w-full" : "col-span-4"} space-y-4`}>
            <div className="bg-[#FFFDF8] p-5 border-2 border-[#D6C7AA] shadow-md rotate-[-1.5deg] space-y-2">
              <div className="flex items-center justify-between text-xs text-[#B45309] font-bold">
                <span>SPECIMEN #01</span>
                <Pin className="w-4 h-4 fill-current text-[#B91C1C]" />
              </div>
              <h4 className="font-bold text-sm">Torn Kraft Edges</h4>
              <p className="text-xs text-[#615243] leading-relaxed">
                Irregular fiber contours celebrate the tactile vulnerability of analog substrates.
              </p>
            </div>

            <div className="bg-[#FAF4E6] p-5 border-2 border-[#D6C7AA] shadow-md rotate-[1.5deg] space-y-2">
              <div className="flex items-center justify-between text-xs text-[#B45309] font-bold">
                <span>SPECIMEN #02</span>
                <Stamp className="w-4 h-4 text-[#8B4513]" />
              </div>
              <h4 className="font-bold text-sm">Ink Stamp Stencils</h4>
              <p className="text-xs text-[#615243] leading-relaxed">
                Hand-pressed rubber dyes with textured ink distribution convey archival authority.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
