"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Sun, Eye, Music } from "lucide-react";

interface Retro60sWebsiteProps {
  isStandalone?: boolean;
}

export const Retro60sWebsite: React.FC<Retro60sWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#1A0B2E] text-[#FFE600] font-sans selection:bg-[#FF00AA] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#FF00AA] text-white text-xs font-black uppercase tracking-wider hover:bg-[#FFE600] hover:text-black transition-all shadow-[3px_3px_0px_#00E5FF]"
        >
          ← APPOSITORY // 60S-FILLMORE
        </a>
      )}

      {/* Optical Psychedelic Wave Distortion */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#FF00AA25_15%,transparent_16%),radial-gradient(circle_at_20%_80%,#00E5FF25_20%,transparent_21%)] bg-[size:64px_64px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-[48px] bg-gradient-to-r from-[#FF00AA] to-[#7B2CBF] border-4 border-[#FFE600] shadow-[12px_12px_0px_#00E5FF] space-y-4 text-center">
          <span className="text-xs font-mono font-black uppercase tracking-[0.4em] text-[#FFE600] block drop-shadow-[2px_2px_0px_#000]">
            SAN FRANCISCO HAIGHT-ASHBURY 1967 · FILLMORE AUDITORIUM
          </span>
          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white drop-shadow-[4px_4px_0px_#FF00AA]">
            Psychedelic Revolution
          </h1>
          <p className="text-xs sm:text-sm font-bold text-yellow-100 max-w-xl mx-auto leading-relaxed">
            Wes Wilson and Victor Moscoso concert lithographs: vibrating complementary color collisions, organic hand-lettered letterforms, and mind-expanding liquid light projections.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-3xl bg-[#2A0E47] border-3 border-[#FFE600] space-y-2 shadow-[6px_6px_0px_#FF00AA]">
            <h3 className="font-black text-xl uppercase text-[#FFE600]">Optical Vibration</h3>
            <p className="text-xs text-purple-200 leading-relaxed font-bold">Placing saturated red and green adjacent creating sensory retinal oscillation.</p>
          </div>
          <div className="p-6 rounded-3xl bg-[#2A0E47] border-3 border-[#00E5FF] space-y-2 shadow-[6px_6px_0px_#FFE600]">
            <h3 className="font-black text-xl uppercase text-[#00E5FF]">Liquid Light Show</h3>
            <p className="text-xs text-purple-200 leading-relaxed font-bold">Colored mineral oils and dyes pressed between overhead projector glass plates.</p>
          </div>
          <div className="p-6 rounded-3xl bg-[#2A0E47] border-3 border-[#FF00AA] space-y-2 shadow-[6px_6px_0px_#00E5FF]">
            <h3 className="font-black text-xl uppercase text-[#FF00AA]">Freeform Lettering</h3>
            <p className="text-xs text-purple-200 leading-relaxed font-bold">Typography bent and warped to fill every square millimeter of negative space.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
