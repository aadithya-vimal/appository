"use client";

import React, { useState } from "react";
import { useViewport } from "../glassmorphism/ViewportContext";
import { Zap, Radio, Play, Flame } from "lucide-react";

export const RetroFuturism2Website: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0E001A] text-[#F3E8FF] font-sans selection:bg-[#FF007F] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#FF007F] to-[#7928CA] text-white text-[10px] font-mono uppercase tracking-[0.2em] font-black hover:opacity-90 transition-all shadow-[0_0_20px_rgba(255,0,127,0.5)]"
        >
          ← APPOSITORY // SYNTH-GRID
        </a>
      )}

      {/* Outrun neon horizon grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,0,127,0.15)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#FF007F]/40 rounded-3xl bg-gradient-to-b from-[#1E0038]/90 to-[#0A0014]/90 p-8 sm:p-12 space-y-4 shadow-[0_0_40px_rgba(255,0,127,0.2)]">
          <div className="flex justify-between items-center text-xs font-mono text-[#00F0FF] uppercase tracking-[0.3em] font-black border-b border-[#FF007F]/20 pb-3">
            <span>SYNTHWAVE GRID // HIGHWAY 101 AT DUSK</span>
            <span>NEON HORIZON 1984</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase italic tracking-tight bg-gradient-to-r from-[#FF007F] via-[#FF8800] to-[#00F0FF] bg-clip-text text-transparent">
            Neon Horizon
          </h1>

          <p className="text-xs sm:text-sm text-purple-200/80 max-w-xl leading-relaxed font-mono">
            Laser grid perspective horizon, chrome reflective typography, analog Roland Juno-106 chorus pads, and 120 BPM driving basslines.
          </p>
        </header>

        {/* Synthwave Features */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Vector Sun Horizon",
              sub: "Segmented Neon Sphere",
              desc: "Horizontal striped solar disc sinking behind violet wireframe mountain silhouettes.",
            },
            {
              title: "FM Synthesis Arp",
              sub: "Yamaha DX7 Bassline",
              desc: "Crisp 16th-note arpeggiated synth bassline synchronized to vintage Oberheim DMX drum machines.",
            },
            {
              title: "Chrome Monogram",
              sub: "Dual Metallic Sheen",
              desc: "Razor-sharp serif display type treated with diagonal light flares and deep horizon reflections.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#1A0030] border border-[#FF007F]/30 space-y-2 hover:border-[#00F0FF] transition-colors shadow-lg"
            >
              <span className="text-[10px] font-mono text-[#00F0FF] uppercase tracking-wider block font-bold">
                {item.sub}
              </span>
              <h3 className="text-lg font-black uppercase italic text-white">{item.title}</h3>
              <p className="text-xs text-purple-200/60 leading-relaxed font-mono">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#FF007F]/20 pt-4 flex flex-wrap justify-between text-xs font-mono text-purple-400/50 uppercase tracking-widest font-bold">
          <span>DRIVE INTO THE NIGHT</span>
          <span>CASSETTE TAPE PLAYBACK: DOLBY STEREO</span>
        </footer>
      </div>
    </div>
  );
};
