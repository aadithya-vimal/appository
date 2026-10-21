"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Zap, Shield, Flame, Award } from "lucide-react";

export const ComicBookWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFF9E6] text-black font-sans selection:bg-[#E60000] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#E60000] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-black transition-all shadow-[3px_3px_0px_#000] border-2 border-black rotate-[-2deg]"
        >
          ← APPOSITORY // COMIC-PULP
        </a>
      )}

      {/* Ben-Day Dots Simulation */}
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Comic Title Banner */}
        <header className="border-4 border-black bg-[#FFE600] p-6 sm:p-10 shadow-[8px_8px_0px_#000] space-y-3 relative overflow-hidden">
          {/* Comics Code Authority Stamp */}
          <div className="absolute top-4 right-4 border-2 border-black bg-white p-2 text-center text-[8px] font-black uppercase leading-tight shadow-sm">
            APPROVED<br />BY THE<br />COMICS<br />CODE<br />AUTHORITY
          </div>

          <div className="text-xs font-black uppercase tracking-[0.2em] text-[#E60000]">
            ISSUE NO. 142 // 12¢ COVER PRICE // ACTION COMICS
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-black drop-shadow-[4px_4px_0px_#E60000]">
            POW! ZAP! BAM!
          </h1>

          <p className="text-xs sm:text-sm text-black max-w-lg leading-relaxed font-bold">
            Ben-Day four-color process dots, hand-lettered dialogue balloons, dramatic panel gutters, and heroic dynamic splash pages!
          </p>
        </header>

        {/* Comic Panels Grid */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {/* Panel 1 */}
          <div className="p-6 bg-white border-4 border-black shadow-[6px_6px_0px_#000] space-y-4 relative">
            <div className="bg-[#FFE600] border-2 border-black px-3 py-1 text-[10px] font-black uppercase">
              MEANWHILE, ACROSS TOWN...
            </div>
            <div className="h-32 bg-[#DDF4FF] border-2 border-black rounded-sm flex items-center justify-center font-black text-2xl text-[#0066CC]">
              [ PANEL 1 ]
            </div>
            <p className="text-xs font-bold leading-relaxed">
              "Great Scott! The seismic readings are off the charts! We have less than ten minutes to evacuate the downtown sector!"
            </p>
          </div>

          {/* Panel 2 */}
          <div className="p-6 bg-white border-4 border-black shadow-[6px_6px_0px_#000] space-y-4 relative">
            <div className="bg-[#FFE600] border-2 border-black px-3 py-1 text-[10px] font-black uppercase">
              SUDDENLY!
            </div>
            <div className="h-32 bg-[#FFDDE6] border-2 border-black rounded-sm flex items-center justify-center font-black text-4xl text-[#E60000] animate-pulse">
              KRAK!
            </div>
            <p className="text-xs font-bold leading-relaxed">
              A blinding streak of crimson lightning fractures the sky, parting the thunderclouds with deafening sonic fury!
            </p>
          </div>

          {/* Panel 3 */}
          <div className="p-6 bg-white border-4 border-black shadow-[6px_6px_0px_#000] space-y-4 relative">
            <div className="bg-[#FFE600] border-2 border-black px-3 py-1 text-[10px] font-black uppercase">
              NEXT ISSUE:
            </div>
            <div className="h-32 bg-[#E6FFDD] border-2 border-black rounded-sm flex items-center justify-center font-black text-2xl text-[#009933]">
              [ FINALE ]
            </div>
            <p className="text-xs font-bold leading-relaxed">
              Will our hero survive the cataclysm? Do not miss the pulse-pounding conclusion on sale next month everywhere!
            </p>
          </div>
        </div>

        <footer className="border-t-4 border-black pt-4 flex flex-wrap justify-between text-xs text-black uppercase tracking-widest font-black">
          <span>PRINTED ON 100% WOOD PULP PAPER</span>
          <span>CONTINUED ON PAGE 24...</span>
        </footer>
      </div>
    </div>
  );
};
