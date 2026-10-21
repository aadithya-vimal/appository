"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Radio, Star, Music } from "lucide-react";

interface Retro50sWebsiteProps {
  isStandalone?: boolean;
}

export const Retro50sWebsite: React.FC<Retro50sWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#183B3B] text-[#FFF] font-sans selection:bg-[#FF4D6D] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#FF4D6D] text-white text-xs font-black uppercase tracking-wider hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // 50S-DINER
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-[36px] bg-[#4ECDC4] border-6 border-white shadow-[12px_12px_0px_#FF4D6D] space-y-4 text-center">
          <div className="flex justify-center gap-2 text-white mb-2">
            <Star className="w-6 h-6 fill-current animate-pulse" />
            <Star className="w-6 h-6 fill-current animate-pulse" />
            <Star className="w-6 h-6 fill-current animate-pulse" />
          </div>
          <span className="text-xs font-mono font-black uppercase tracking-[0.4em] text-[#183B3B] block">
            ROUTE 66 DINER · JUKEBOX SHAKES & NEON CHROME
          </span>
          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white drop-shadow-[4px_4px_0px_#183B3B]">
            ATOMIC CAFE
          </h1>
          <p className="text-xs sm:text-sm font-bold text-[#183B3B] max-w-xl mx-auto leading-relaxed">
            Curved turquoise formica countertops, mirror-polished aluminum barstool edging, Wurlitzer 1015 bubbling light tubes, and pastel milkshakes.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-3xl bg-[#265353] border-3 border-white space-y-2 shadow-[6px_6px_0px_#FF4D6D]">
            <h3 className="font-black text-xl uppercase text-[#4ECDC4]">Wurlitzer Jukebox</h3>
            <p className="text-xs text-white leading-relaxed">Rotating carousel selector playing 45 RPM 7-inch vinyl singles for a nickel.</p>
          </div>
          <div className="p-6 rounded-3xl bg-[#265353] border-3 border-white space-y-2 shadow-[6px_6px_0px_#FF4D6D]">
            <h3 className="font-black text-xl uppercase text-[#FF4D6D]">Formica Boomerang</h3>
            <p className="text-xs text-white leading-relaxed">Laminated composite surfaces printed with atomic sputnik starburst patterns.</p>
          </div>
          <div className="p-6 rounded-3xl bg-[#265353] border-3 border-white space-y-2 shadow-[6px_6px_0px_#FF4D6D]">
            <h3 className="font-black text-xl uppercase text-[#FFE66D]">Ribbed Chrome Trim</h3>
            <p className="text-xs text-white leading-relaxed">Extruded aluminum molding wrapping table edges with automotive streamline styling.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
