"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Terminal, Cpu, Play } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const RetroComputingWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#6C8EF8] text-[#A8C0F8] font-mono selection:bg-[#3B5DC9] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="retro-computing" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-3xl mx-auto space-y-6">
        {/* C64 Inner Screen Canvas */}
        <div className="border-8 border-[#6C8EF8] bg-[#3B5DC9] p-6 sm:p-10 shadow-[10px_10px_0px_#1B2E6E] space-y-4 text-sm font-mono text-[#A8C0F8] min-h-[420px]">
          {/* C64 Boot Banner */}
          <div className="text-center space-y-1 select-none pb-4 border-b border-[#6C8EF8]/30">
            <div>**** COMMODORE 64 BASIC V2 ****</div>
            <div>64K RAM SYSTEM &nbsp;38911 BASIC BYTES FREE</div>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <div className="text-white font-bold">READY.</div>
            <div className="text-white">10 POKE 53280,0 : POKE 53281,0 : REM BORDER &amp; SCREEN BLACK</div>
            <div className="text-white">20 FOR I = 1 TO 10</div>
            <div className="text-white">30 PRINT CHR$(205.5 + RND(1)); : REM MAZE GENERATOR</div>
            <div className="text-white">40 NEXT I</div>
            <div className="text-white">50 GOTO 20</div>
            <div className="text-white font-bold pt-2">RUN</div>
            <div className="text-emerald-300">
              /\/\//\\/\//\/\\/\//\/\\/\//\//\\/\/\//\\/\//\/\\
            </div>
            <div className="flex items-center gap-1 text-white font-bold pt-2">
              <span>READY.</span>
              <span className="w-2.5 h-4 bg-[#A8C0F8] inline-block animate-pulse ml-1" />
            </div>
          </div>
        </div>

        {/* Hardware Specifications */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              chip: "MOS 6510 CPU",
              spec: "0.985 MHz (PAL) / 1.023 MHz",
              desc: "8-bit core with integrated 6-bit I/O port controlling tape motor and memory banking.",
            },
            {
              chip: "VIC-II GRAPHICS",
              spec: "320×200 16 Colors",
              desc: "Hardware horizontal/vertical smooth scrolling and 8 hardware multiplexable sprites.",
            },
            {
              chip: "SID 6581 SOUND",
              spec: "3-Voice Polyphonic Synth",
              desc: "Four waveform types, multi-mode resonant analog filter, and ADSR envelope generators.",
            },
          ].map((item, i) => (
            <div key={i} className="p-4 bg-[#3B5DC9] border-2 border-white text-white space-y-1">
              <span className="text-[10px] text-[#A8C0F8] font-bold uppercase block">{item.chip}</span>
              <div className="text-xs font-black">{item.spec}</div>
              <p className="text-[11px] text-[#A8C0F8] leading-relaxed pt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="retro-computing" footerNote={"COMMODORE BUSINESS MACHINES // 1982 PRESS PLAY ON TAPE TO LOAD PROGRAM"} />
    </div>
  );
};
