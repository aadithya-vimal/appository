"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { BookOpen, Calendar, Printer, Share2, ZoomIn } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const NewspaperWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [edition, setEdition] = useState<"morning" | "evening">("morning");
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");

  return (
    <div className="relative min-h-screen w-full bg-[#F4EFE6] text-[#1A1815] font-serif selection:bg-[#2C2621] selection:text-[#F4EFE6] overflow-x-clip text-left">
      <ThemeNavbar slug="newspaper" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">
      {/* Aged Paper Grain Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#E8E0D2_20%,transparent_20%)] bg-[size:4px_4px] pointer-events-none opacity-60" />

      {/* Floating Standalone Return Button */}

      {/* Main Broadsheet Newspaper Sheet */}
      <div className="max-w-5xl mx-auto bg-[#F9F7F1] border-2 border-[#1A1815] p-6 sm:p-10 shadow-[0_15px_35px_rgba(0,0,0,0.15)] relative z-10 space-y-6">
        {/* Masthead Header Section */}
        <header className="border-b-4 border-double border-[#1A1815] pb-4 text-center space-y-2">
          <div className="flex items-center justify-between text-xs font-sans font-bold uppercase tracking-widest text-[#595248] border-b border-[#1A1815] pb-1">
            <span>VOL. CXLII · NO. 48,201</span>
            <span>LONDON & NEW YORK</span>
            <span>TWO PENCE NET</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight font-serif text-[#1A1815] py-2">
            The Daily Chronicle
          </h1>

          <div className="flex items-center justify-between text-xs font-sans italic border-t border-[#1A1815] pt-1">
            <span>SATURDAY, AUGUST 29, 2026</span>
            <span className="font-bold uppercase tracking-wider not-italic">THE VOICE OF GLOBAL COMMERCE & LETTERS</span>
            <span>WEATHER: OVERCAST, 64°F</span>
          </div>
        </header>

        {/* Lead Headline Banner */}
        <section className="border-b border-[#1A1815] pb-6 space-y-3">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-center uppercase leading-tight">
            TRANSATLANTIC TELEGRAPH CABLE ESTABLISHES INSTANTANEOUS COMMUNICATION
          </h2>
          <p className="text-sm font-sans font-semibold text-center uppercase tracking-widest text-[#595248]">
            Submarine Electric Cable Links Continents · Markets React With Unprecedented Velocity
          </p>
        </section>

        {/* 3-Column Broadsheet Pica Layout with Vertical Rules */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"} text-justify leading-relaxed`}>
          {/* Column 1 */}
          <div className="space-y-4 pr-0 sm:pr-4 border-b sm:border-b-0 sm:border-r border-[#1A1815]/60 pb-6 sm:pb-0">
            <h3 className="font-sans font-bold text-xs uppercase tracking-widest border-b border-[#1A1815] pb-1">
              THE MARVEL OF THE AGE
            </h3>
            <p className="text-xs sm:text-sm">
              <span className="float-left text-5xl font-serif font-black leading-none pr-2 pt-1">Y</span>
              ESTERDAY afternoon at four of the clock, the steam frigate Niagara dropped the final fathom of copper core cable onto the continental shelf. A signal dispatched from Valentia Bay, Ireland, arrived in Trinity Bay, Newfoundland, in a fraction of a single second.
            </p>
            <p className="text-xs sm:text-sm">
              Her Majesty Queen Victoria transmitted a message of ninety-eight words of fraternal greeting to President Buchanan, requiring sixty-seven minutes to transmit with galvanic battery cells.
            </p>
          </div>

          {/* Column 2 */}
          <div className="space-y-4 pr-0 sm:pr-4 border-b sm:border-b-0 sm:border-r border-[#1A1815]/60 pb-6 sm:pb-0">
            <h3 className="font-sans font-bold text-xs uppercase tracking-widest border-b border-[#1A1815] pb-1">
              COMMERCIAL RAMIFICATIONS
            </h3>
            <p className="text-xs sm:text-sm">
              The Liverpool cotton exchange and London grain depots experienced immediate fluctuations upon confirmation of the cable's continuity. Merchants who previously waited three weeks for packet steamship dispatches now calculate arbitrage within the hour.
            </p>
            <blockquote className="my-3 pl-3 border-l-2 border-[#1A1815] italic font-serif text-xs text-[#332E27]">
              "Time and distance, those ancient tyrants of human enterprise, have suffered their mortal defeat at the bottom of the Atlantic."
            </blockquote>
          </div>

          {/* Column 3: Classified Notices */}
          <div className="space-y-4">
            <h3 className="font-sans font-bold text-xs uppercase tracking-widest border-b border-[#1A1815] pb-1">
              NOTICES & AUCTION SALES
            </h3>
            <div className="p-3 bg-[#EFE9DC] border border-[#1A1815]/40 space-y-2 text-xs">
              <span className="font-sans font-bold text-[10px] uppercase block text-red-900">ROYAL MAIL STEAM PACKET CO.</span>
              <p className="text-[11px] leading-snug">
                The iron screw steamer PERSIA departs Southampton next Tuesday for New York. First-cabin berths available upon application at Leadenhall Street.
              </p>
            </div>
            <div className="p-3 bg-[#EFE9DC] border border-[#1A1815]/40 space-y-2 text-xs">
              <span className="font-sans font-bold text-[10px] uppercase block text-slate-800">PUBLIC AUCTION OF MAHOGANY</span>
              <p className="text-[11px] leading-snug">
                Messrs. Christie & Manson will sell by auction at their rooms in King Street, eighty logs of prime Honduras timber suitable for cabinet manufacture.
              </p>
            </div>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="newspaper" />
    </div>
  );
};
