"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Disc, Radio, Sparkles } from "lucide-react";

interface Retro70sWebsiteProps {
  isStandalone?: boolean;
}

export const Retro70sWebsite: React.FC<Retro70sWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#E8D3BA] text-[#3D2612] font-serif selection:bg-[#C85A17] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#C85A17] text-[#FAF0E6] text-xs font-sans font-bold uppercase tracking-wider hover:bg-[#3D2612] transition-all shadow-[3px_3px_0px_#3D2612]"
        >
          ← APPOSITORY // 70S-GROOVE
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-[40px] bg-[#D48C46] border-4 border-[#3D2612] shadow-[8px_8px_0px_#3D2612] space-y-4">
          <span className="text-xs font-sans font-black uppercase tracking-[0.3em] text-[#3D2612] block">
            ANALOG STEREO CONSOLE · HARVEST GOLD & WALNUT
          </span>
          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-[#FAF0E6] drop-shadow-[3px_3px_0px_#3D2612]">
            Seventies Warmth
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#3D2612] font-bold max-w-xl leading-relaxed">
            Harvest gold shag carpeting, deep burnt orange velvet sofas, avocado green kitchen enamel, walnut-cased Marantz receivers, and Cooper Black curves.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-[28px] bg-[#C85A17] text-[#FAF0E6] border-3 border-[#3D2612] space-y-2 shadow-[4px_4px_0px_#3D2612]">
            <h3 className="font-black text-xl uppercase">Burnt Orange</h3>
            <p className="text-xs font-sans text-amber-100">Warm earthy pigment capturing the golden warmth of 1970s kodachrome daylight.</p>
          </div>
          <div className="p-6 rounded-[28px] bg-[#7A8450] text-[#FAF0E6] border-3 border-[#3D2612] space-y-2 shadow-[4px_4px_0px_#3D2612]">
            <h3 className="font-black text-xl uppercase">Avocado Olive</h3>
            <p className="text-xs font-sans text-amber-100">Earthy domestic olive tones defining relaxed suburban kitchen counters.</p>
          </div>
          <div className="p-6 rounded-[28px] bg-[#D9A74A] text-[#3D2612] border-3 border-[#3D2612] space-y-2 shadow-[4px_4px_0px_#3D2612]">
            <h3 className="font-black text-xl uppercase">Harvest Gold</h3>
            <p className="text-xs font-sans text-[#3D2612] font-bold">Luminous amber yellow grounding mid-century living room consoles.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
