"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Disc, Radio, Volume2, Mic } from "lucide-react";

export const RetroClassicWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [tapePlaying, setTapePlaying] = useState(true);

  return (
    <div className="relative min-h-screen w-full bg-[#1E110A] text-[#F3E5D8] font-mono selection:bg-[#E65100] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#E65100] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-amber-600 transition-all shadow-md"
        >
          ← APPOSITORY // ANALOG-RETRO
        </a>
      )}

      {/* Warm horizontal tape stripe */}
      <div className="h-4 w-full bg-gradient-to-r from-[#D84315] via-[#F57C00] via-[#FFB300] to-[#689F38] mb-8 shadow-md" />

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#3D2012] rounded-3xl bg-[#2D160C] p-8 sm:p-12 space-y-6 shadow-[10px_10px_0px_#0A0503]">
          <div className="flex justify-between items-center text-xs text-[#FFA726] uppercase tracking-widest font-black border-b border-[#4A2818] pb-3">
            <span>HI-FI STEREO COMPONENT // DOLBY B NR CASSETTE DECK</span>
            <span>JAPAN MODEL 1978</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-[#FFE0B2]">
            Analog Tape
          </h1>

          <p className="text-xs sm:text-sm text-[#D7CCC8] max-w-xl leading-relaxed">
            Chromium dioxide magnetic cassette bias, glowing mechanical analog needle VU meters, twin-capstan servo transport, and warm harmonic tube saturation.
          </p>

          <div className="flex items-center gap-4 pt-2">
            <button
              onClick={() => setTapePlaying(!tapePlaying)}
              className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-black transition-colors ${
                tapePlaying ? "bg-[#E65100] text-white" : "bg-[#4E2713] text-[#FFE0B2]"
              }`}
            >
              TAPE DECK: {tapePlaying ? "PLAYING [CHROME CrO2]" : "PAUSED"}
            </button>
            <span className="text-xs text-[#FFA726] font-bold">COUNTER: 0428</span>
          </div>
        </header>

        {/* Dual analog VU meters */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
          {["LEFT CHANNEL (dB)", "RIGHT CHANNEL (dB)"].map((channel, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#FFE4C4] text-[#1E110A] border-4 border-[#3D2012] space-y-3 shadow-[6px_6px_0px_#0A0503]"
            >
              <div className="flex justify-between text-xs font-black">
                <span>{channel}</span>
                <span className="text-red-700 font-bold">+3 dB PEAK</span>
              </div>
              <div className="h-16 flex items-end justify-between border-b-2 border-black pb-1">
                {[-20, -10, -7, -5, -3, -1, 0, 1, 2, 3].map((val) => (
                  <div key={val} className="text-center">
                    <div
                      className={`w-1 mx-auto ${
                        val >= 0 ? "bg-red-600 h-8" : "bg-black h-5"
                      }`}
                    />
                    <span className="text-[9px] font-black">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#3D2012] pt-4 flex flex-wrap justify-between text-xs text-[#A1887F] uppercase tracking-widest font-bold">
          <span>FREQUENCY RESPONSE: 20 HZ — 20,000 HZ ±3DB</span>
          <span>WOW &amp; FLUTTER: 0.04% WRMS</span>
        </footer>
      </div>
    </div>
  );
};
