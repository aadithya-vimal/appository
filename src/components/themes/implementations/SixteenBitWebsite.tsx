"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Zap, Gamepad2, Layers } from "lucide-react";

export const SixteenBitWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#120824] text-[#E0E7FF] font-mono selection:bg-[#FF0055] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-gradient-to-r from-[#0055FF] to-[#FF0055] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:opacity-90 transition-all shadow-md"
        >
          ← APPOSITORY // 16-BIT
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border-4 border-[#5E2B97] rounded-2xl bg-[#1E0E38] p-6 sm:p-8 space-y-4 shadow-[8px_8px_0px_#000]">
          <div className="flex justify-between items-center text-xs font-black text-[#00F0FF] border-b border-[#5E2B97] pb-3">
            <span>MOTOROLA 68000 &amp; RICOH 5A22 // 16-BIT ERA</span>
            <span className="text-[#FF0055]">MODE 7 MATRIX TRANSFORM: ACTIVE</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white drop-shadow-[4px_4px_0px_#FF0055]">
            16-Bit Processing
          </h1>

          <p className="text-xs sm:text-sm text-purple-200 max-w-xl leading-relaxed">
            Hardware affine transformation matrix rotation and scaling (Mode 7), 128 simultaneous hardware sprites, and 8-channel stereo sample DSP playback.
          </p>
        </header>

        {/* 16-Bit Hardware Capabilities Grid */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "32,768 COLORS", label: "Master Palette", sub: "256 on Screen" },
            { metric: "128 SPRITES", label: "Object Engine", sub: "Up to 64×64 Pixels" },
            { metric: "MODE 7 3D", label: "Affine Perspective", sub: "F-Zero Horizon" },
            { metric: "32 KHZ ADPCM", label: "Sampled Audio", sub: "Sony SPC700 8-Ch" },
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#1E0E38] border-2 border-[#5E2B97] space-y-1">
              <span className="text-[10px] text-[#00F0FF] uppercase tracking-wider block font-black">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-purple-300">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Feature comparison cards */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Mode 7 Matrix Scaling",
              desc: "Hardware matrix multipliers rotating and stretching a 128×128 tile background map into continuous 3D racing track horizons.",
            },
            {
              title: "Parallax Multi-Scroller",
              desc: "Up to four independent background layers scrolling at staggered speeds to produce lifelike layered visual depth.",
            },
            {
              title: "FM Synthesis Bass",
              desc: "Yamaha 6-operator frequency modulation generating the aggressive, metallic bass slaps signature to Genesis cartridges.",
            },
          ].map((c, i) => (
            <div key={i} className="p-6 rounded-xl bg-[#1A0C30] border-2 border-[#5E2B97] space-y-2">
              <h3 className="text-base font-black text-white uppercase">{c.title}</h3>
              <p className="text-xs text-purple-200 leading-relaxed font-sans">{c.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#5E2B97] pt-4 flex flex-wrap justify-between text-xs text-purple-400 uppercase tracking-widest font-black">
          <span>SUPER NINTENDO &amp; SEGA GENESIS // 1991</span>
          <span>BLAST PROCESSING CAPABILITY CERTIFIED</span>
        </footer>
      </div>
    </div>
  );
};
