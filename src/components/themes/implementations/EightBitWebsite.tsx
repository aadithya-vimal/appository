"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Gamepad2, Trophy, Volume2 } from "lucide-react";

export const EightBitWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#000000] text-[#FCFCFC] font-mono selection:bg-[#D82800] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3 py-1 bg-[#D82800] text-white text-[10px] uppercase font-black border-2 border-white shadow-[2px_2px_0px_#000]"
        >
          ← APPOSITORY // NES-8BIT
        </a>
      )}

      <div className="max-w-3xl mx-auto space-y-6">
        {/* NES Style Title Banner */}
        <header className="border-4 border-[#FCFCFC] bg-[#0000A8] p-6 sm:p-8 space-y-4 shadow-[8px_8px_0px_#D82800]">
          <div className="flex justify-between items-center text-xs font-black text-[#FCB000]">
            <span>SCORE: 042800</span>
            <span>WORLD 1-1</span>
            <span>TIME: 368</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white drop-shadow-[4px_4px_0px_#000]">
            8-Bit Famicom
          </h1>

          <p className="text-xs sm:text-sm text-[#FCFCFC] max-w-lg leading-relaxed">
            Ricoh 2A03 8-bit microprocessor running at 1.79 MHz. 256×240 pixel frame buffer with 4 simultaneous background color palettes and 64 hardware sprite slots.
          </p>
        </header>

        {/* Chiptune Audio Synth Channels */}
        <div className="border-4 border-[#FCFCFC] bg-[#181818] p-6 space-y-4 shadow-[6px_6px_0px_#000]">
          <div className="text-xs font-black uppercase text-[#FCB000] border-b-2 border-[#FCFCFC]/30 pb-2">
            2A03 AUDIO CHIPSET SYNTHESIZER CHANNELS
          </div>

          <div className={`grid gap-3 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
            {[
              { ch: "PULSE 1", wave: "Variable Duty 12.5% / 50%", role: "Lead melody & arpeggio flourishes" },
              { ch: "PULSE 2", wave: "Hardware Pitch Sweep", role: "Harmonic counterpoint & power chord rhythm" },
              { ch: "TRIANGLE", wave: "Linear 16-Step Stepped", role: "Unattenuated punchy walking bassline" },
              { ch: "NOISE", wave: "15-Bit / 93-Bit Pseudo-Random", role: "Snare drums, high-hats & explosion FX" },
            ].map((c, i) => (
              <div key={i} className="p-4 bg-[#0000A8] border-2 border-white space-y-1">
                <span className="text-xs font-black text-[#FCB000]">{c.ch}</span>
                <div className="text-xs font-bold text-white">{c.wave}</div>
                <p className="text-[11px] text-[#FCFCFC]/80 pt-1">{c.role}</p>
              </div>
            ))}
          </div>
        </div>

        <footer className="border-t-4 border-[#FCFCFC] pt-4 flex flex-wrap justify-between text-xs text-neutral-400 uppercase tracking-widest font-black">
          <span>NINTENDO ENTERTAINMENT SYSTEM 1985</span>
          <span>PRESS START BUTTON TO CONTINUE</span>
        </footer>
      </div>
    </div>
  );
};
