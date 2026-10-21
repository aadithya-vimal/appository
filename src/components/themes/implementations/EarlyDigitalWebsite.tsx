"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Activity, Mic, Sliders, Play } from "lucide-react";

export const EarlyDigitalWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#051108] text-[#39FF14] font-mono selection:bg-[#39FF14] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#39FF14] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // FAIRLIGHT-CMI
        </a>
      )}

      {/* Vector phosphor scanlines */}
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border-2 border-[#39FF14]/50 rounded-2xl bg-[#091D0E] p-6 sm:p-8 space-y-4 shadow-[0_0_30px_rgba(57,255,20,0.15)]">
          <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest border-b border-[#39FF14]/30 pb-3">
            <span>FAIRLIGHT COMPUTER MUSICAL INSTRUMENT // SERIES II</span>
            <span className="text-white">LIGHT-PEN CRT WORKSTATION</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white drop-shadow-[2px_2px_0px_#39FF14]">
            Early Digital Sampler
          </h1>

          <p className="text-xs sm:text-sm text-[#39FF14]/80 max-w-xl leading-relaxed">
            First digital audio sampling synthesizer. 8-bit linear PCM conversion at 30.2 kHz, interactive light-pen cathode ray waveform drawing, and Page R visual rhythm sequencer.
          </p>
        </header>

        {/* 3D Waveform Wireframe Visualizer */}
        <div className="border-2 border-[#39FF14]/40 rounded-xl bg-black p-6 space-y-3">
          <div className="flex justify-between items-center text-xs border-b border-[#39FF14]/30 pb-2">
            <span>PAGE D // 3D FAST FOURIER TRANSFORM SPECTRUM</span>
            <span>SAMPLE: ORCH5.SND [1.2 SEC]</span>
          </div>

          {/* Staggered vector wireframe lines */}
          <div className="space-y-1.5 py-4 overflow-hidden">
            {Array.from({ length: 12 }).map((_, idx) => (
              <div key={idx} className="flex items-center gap-1 opacity-80" style={{ paddingLeft: `${idx * 14}px` }}>
                <span className="text-[10px] text-white/50">{idx * 2}00Hz ─</span>
                <div className="h-0.5 bg-[#39FF14] flex-1 rounded" />
                <span className="text-[10px] text-[#39FF14]">▲</span>
              </div>
            ))}
          </div>
        </div>

        {/* CMI Hardware Architecture */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { title: "Dual 6809 CPUs", spec: "1 MHz Parallel Architecture", desc: "One processor managing user display interface and light pen input, while the secondary processor handles voice card memory." },
            { title: "Voice Card Modules", spec: "8 Independent Polyphonic Cards", desc: "Each voice card featuring 16KB of dedicated SRAM and custom analog anti-aliasing reconstruction filters." },
            { title: "Page R Pattern Sequencer", spec: "Visual Step Grid Programming", desc: "The revolutionary visual grid interface that laid the foundation for every modern digital audio workstation (DAW)." },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-xl bg-[#091D0E] border border-[#39FF14]/30 space-y-2">
              <span className="text-[10px] text-white font-bold uppercase">{item.spec}</span>
              <h3 className="text-base font-black text-[#39FF14] uppercase">{item.title}</h3>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#39FF14]/30 pt-4 flex flex-wrap justify-between text-xs text-[#39FF14]/60 uppercase tracking-widest font-black">
          <span>SYDNEY, AUSTRALIA · PETER VOGEL &amp; KIM RYRIE 1979</span>
          <span>ORIGINAL SAMPLE RATE: 30.2 KHZ</span>
        </footer>
      </div>
    </div>
  );
};
