"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Gamepad2, Power, RotateCcw } from "lucide-react";

export const RetroConsoleWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [powerOn, setPowerOn] = useState(true);

  return (
    <div className="relative min-h-screen w-full bg-[#18110B] text-[#EDE0D4] font-mono selection:bg-[#E65100] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#E65100] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // VCS-CONSOLE
        </a>
      )}

      {/* Heavy woodgrain panel console frame */}
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="border-8 border-[#3A1E0E] rounded-3xl bg-[#241409] p-8 space-y-6 shadow-[12px_12px_0px_#0A0503]">
          {/* Brushed Aluminum Faceplate */}
          <div className="bg-[#B0B5B3] text-black p-6 rounded-2xl border-4 border-[#3A1E0E] space-y-4 shadow-md">
            <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest border-b-2 border-black pb-2">
              <span>VIDEO COMPUTER SYSTEM // MODEL CX-2600</span>
              <span className="text-red-700">SUNNYVALE, CALIFORNIA</span>
            </div>

            <div className="flex flex-wrap justify-between items-end gap-4">
              <div>
                <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-black leading-none">
                  Atari VCS 2600
                </h1>
                <p className="text-xs text-neutral-700 max-w-md leading-relaxed mt-2 font-sans font-bold">
                  MOS 6507 microprocessor at 1.19 MHz, Television Interface Adaptor (TIA) graphics chip, and 128 bytes of onboard RAM.
                </p>
              </div>

              {/* Physical Lever Toggles */}
              <div className="flex gap-4">
                <div className="text-center space-y-1">
                  <button
                    onClick={() => setPowerOn(!powerOn)}
                    className={`w-10 h-16 rounded-md border-2 border-black flex flex-col justify-between p-1 transition-all ${
                      powerOn ? "bg-red-600 text-white" : "bg-neutral-800 text-neutral-400"
                    }`}
                  >
                    <span className="text-[8px] font-black">{powerOn ? "ON" : ""}</span>
                    <div className="w-full h-4 bg-silver rounded border border-black" />
                    <span className="text-[8px] font-black">{!powerOn ? "OFF" : ""}</span>
                  </button>
                  <span className="text-[9px] font-black uppercase block">POWER</span>
                </div>

                <div className="text-center space-y-1">
                  <div className="w-10 h-16 rounded-md bg-neutral-800 border-2 border-black flex flex-col justify-between p-1">
                    <span className="text-[8px] font-black text-white">CLR</span>
                    <div className="w-full h-4 bg-neutral-400 rounded border border-black" />
                    <span className="text-[8px] font-black text-neutral-500">B/W</span>
                  </div>
                  <span className="text-[9px] font-black uppercase block">TV TYPE</span>
                </div>
              </div>
            </div>
          </div>

          {/* Cartridge Dust Flap Slot */}
          <div className="h-14 bg-[#110804] border-4 border-[#3A1E0E] rounded-xl flex items-center justify-center text-xs font-bold text-amber-500/80 uppercase tracking-widest shadow-inner">
            [ INSERT 4KB ROM GAME CARTRIDGE HERE ]
          </div>
        </div>

        <footer className="border-t border-amber-900/40 pt-4 flex flex-wrap justify-between text-xs text-[#A89078] uppercase tracking-widest font-bold">
          <span>ATARI, INC. · 1977 ALL RIGHTS RESERVED</span>
          <span>JOYSTICK PORT: DE-9 STANDARD PINOUT</span>
        </footer>
      </div>
    </div>
  );
};
