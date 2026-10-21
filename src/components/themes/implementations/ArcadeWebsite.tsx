"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Gamepad2, Award, Zap } from "lucide-react";

export const ArcadeWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [credits, setCredits] = useState(2);

  return (
    <div className="relative min-h-screen w-full bg-[#08020D] text-[#FFE600] font-mono selection:bg-[#FF0055] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#FF0055] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-[0_0_15px_rgba(255,0,85,0.6)]"
        >
          ← APPOSITORY // ARCADE-1982
        </a>
      )}

      <div className="max-w-3xl mx-auto space-y-8">
        {/* Arcade Marquee Header */}
        <header className="border-4 border-[#FFE600] rounded-2xl bg-[#1D062E] p-8 text-center space-y-4 shadow-[0_0_35px_rgba(255,230,0,0.3)]">
          <div className="text-xs uppercase tracking-[0.4em] text-[#00F0FF] font-black animate-pulse">
            ★ ★ ★ COIN-OPERATED ARCADE CLASSIC ★ ★ ★
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tighter text-[#FFE600] drop-shadow-[4px_4px_0px_#FF0055]">
            Galactic<br />Arcade!
          </h1>

          <div className="pt-2 flex justify-center items-center gap-6">
            <button
              onClick={() => setCredits(credits + 1)}
              className="px-6 py-2 rounded-lg bg-[#FF0055] text-white font-black text-xs uppercase tracking-widest border-2 border-white hover:bg-amber-400 hover:text-black transition-all shadow-lg active:scale-95"
            >
              INSERT COIN (25¢)
            </button>
            <span className="text-sm font-black text-[#00F0FF]">CREDIT: {credits}</span>
          </div>
        </header>

        {/* High Score Table */}
        <div className="border-4 border-[#00F0FF] rounded-2xl bg-[#12031E] p-6 sm:p-8 space-y-4 shadow-xl">
          <div className="text-center text-sm font-black uppercase tracking-widest text-[#FF0055] border-b-2 border-[#00F0FF]/30 pb-3">
            ALL-TIME HALL OF FAME HIGH SCORES
          </div>

          <div className="space-y-2 text-xs sm:text-sm font-bold">
            {[
              { rank: "1ST", name: "AAA", score: "999,950", level: "LVL 48" },
              { rank: "2ND", name: "ACE", score: "842,100", level: "LVL 41" },
              { rank: "3RD", name: "NEO", score: "720,400", level: "LVL 36" },
              { rank: "4TH", name: "MAX", score: "612,050", level: "LVL 30" },
              { rank: "5TH", name: "DEV", score: "480,200", level: "LVL 24" },
            ].map((entry, i) => (
              <div
                key={i}
                className="flex justify-between items-center px-4 py-1.5 rounded bg-black/40 border border-[#FFE600]/20"
              >
                <span className="text-[#FF0055] font-black">{entry.rank}</span>
                <span className="text-white tracking-widest">{entry.name}</span>
                <span className="text-[#FFE600]">{entry.score} PTS</span>
                <span className="text-[#00F0FF] text-xs">{entry.level}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Push 1 Player Button */}
        <div className="text-center pt-2">
          <div className="text-xs font-black uppercase tracking-[0.3em] text-white animate-bounce">
            PUSH 1 OR 2 PLAYER BUTTON
          </div>
        </div>

        <footer className="border-t border-[#FFE600]/30 pt-4 flex flex-wrap justify-between text-xs text-neutral-400 uppercase tracking-widest">
          <span>MIDWAY MANUFACTURING CO. 1982</span>
          <span>CRT RASTER: 240 SCANLINES</span>
        </footer>
      </div>
    </div>
  );
};
