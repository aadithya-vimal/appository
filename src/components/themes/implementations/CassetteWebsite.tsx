"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Disc, Play, Pause, RotateCw } from "lucide-react";

export const CassetteWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [side, setSide] = useState<"A" | "B">("A");

  return (
    <div className="relative min-h-screen w-full bg-[#1A1614] text-[#E8DEC8] font-mono selection:bg-[#B3541E] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#B3541E] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-amber-600 transition-all shadow-md"
        >
          ← APPOSITORY // C-90-TAPE
        </a>
      )}

      <div className="max-w-3xl mx-auto space-y-8">
        {/* Cassette Shell Enclosure */}
        <div className="border-4 border-[#3D312A] rounded-3xl bg-[#261E1A] p-8 space-y-6 shadow-[10px_10px_0px_#0A0807]">
          {/* Cassette Label Header */}
          <div className="bg-[#EAE2D0] text-[#1A1410] p-6 rounded-2xl border-2 border-black space-y-3">
            <div className="flex justify-between items-center text-xs font-black border-b-2 border-black pb-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#B3541E] text-white flex items-center justify-center font-bold">
                  {side}
                </span>
                <span className="text-sm uppercase">C-90 Compact Cassette</span>
              </div>
              <span className="text-[#B3541E] uppercase font-bold">Type I · Normal Bias (120μs)</span>
            </div>

            <div className="text-xl sm:text-3xl font-black uppercase tracking-tight">
              Summer Mixtape '88
            </div>

            <div className="text-xs text-neutral-600 font-sans italic">
              Side {side}: 45 minutes · Mastered with Dolby B Noise Reduction
            </div>
          </div>

          {/* Tape Spool Viewing Window */}
          <div className="bg-[#120E0C] border-2 border-[#3D312A] rounded-2xl p-6 flex justify-around items-center">
            <div className="w-16 h-16 rounded-full border-4 border-dashed border-[#EAE2D0]/60 flex items-center justify-center animate-spin">
              <div className="w-6 h-6 rounded-full bg-[#261E1A] border-2 border-white" />
            </div>

            <div className="w-32 h-10 border border-neutral-700 bg-neutral-900 rounded flex items-center justify-center text-[10px] text-neutral-400">
              [ ════ TAPE WINDOW ════ ]
            </div>

            <div className="w-16 h-16 rounded-full border-4 border-dashed border-[#EAE2D0]/60 flex items-center justify-center animate-spin">
              <div className="w-6 h-6 rounded-full bg-[#261E1A] border-2 border-white" />
            </div>
          </div>

          <div className="flex justify-between items-center text-xs">
            <button
              onClick={() => setSide(side === "A" ? "B" : "A")}
              className="px-4 py-2 rounded bg-[#3D312A] hover:bg-[#524238] text-white font-bold uppercase transition-colors"
            >
              FLIP TO SIDE {side === "A" ? "B" : "A"}
            </button>
            <span className="text-neutral-400 text-[11px]">TAPE SPEED: 4.76 CM/SEC</span>
          </div>
        </div>

        <footer className="border-t border-neutral-800 pt-4 flex justify-between text-xs text-neutral-500 uppercase tracking-widest">
          <span>COMPACT CASSETTE PATENT: PHILIPS 1963</span>
          <span>RECORDING WRITE PROTECT TABS: INTACT</span>
        </footer>
      </div>
    </div>
  );
};
