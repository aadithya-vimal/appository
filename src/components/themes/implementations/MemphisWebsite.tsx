"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Triangle, Circle, Square } from "lucide-react";

interface MemphisWebsiteProps {
  isStandalone?: boolean;
}

export const MemphisWebsite: React.FC<MemphisWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFD1DC] text-[#222222] font-sans selection:bg-[#40E0D0] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#40E0D0] border-3 border-black text-black font-black text-xs uppercase tracking-wider hover:bg-white transition-all shadow-[3px_3px_0px_#000]"
        >
          ← APPOSITORY // MEMPHIS-MILANO
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 bg-[#FFF8DC] border-6 border-black shadow-[12px_12px_0px_#000] space-y-3 relative overflow-hidden">
          {/* Asymmetric Memphis Squiggles */}
          <div className="text-xs font-black uppercase tracking-widest text-[#FF1493] block">
            MEMPHIS GROUP MILANO 1981 · ETTORE SOTTSASS
          </div>
          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-[#111]">
            RADICAL POSTMODERN JOY
          </h1>
          <p className="text-xs sm:text-sm font-bold text-[#444] max-w-xl leading-relaxed">
            Rejection of sterile modernist austerity. Plastic laminate veneers, carnival colors, asymmetric zig-zags, and whimsical totemic geometry.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-[#40E0D0] border-4 border-black shadow-[6px_6px_0px_#000] space-y-2">
            <h3 className="font-black text-xl uppercase text-black">Bacterio Print</h3>
            <p className="text-xs font-bold text-neutral-800 leading-snug">Black-and-white amoebic squiggle pattern printed on plastic laminates.</p>
          </div>
          <div className="p-6 bg-[#FFB6C1] border-4 border-black shadow-[6px_6px_0px_#000] space-y-2">
            <h3 className="font-black text-xl uppercase text-black">Pastel Clash</h3>
            <p className="text-xs font-bold text-neutral-800 leading-snug">Carnival mint, soft strawberry coral, and canary yellow colliding cheerfully.</p>
          </div>
          <div className="p-6 bg-[#FFFF99] border-4 border-black shadow-[6px_6px_0px_#000] space-y-2">
            <h3 className="font-black text-xl uppercase text-black">Carlton Bookshelf</h3>
            <p className="text-xs font-bold text-neutral-800 leading-snug">Totemic anthropomorphic tree bookshelf defying orthogonal balance.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
