"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Gamepad2, Sparkles, Compass, Tv, Zap } from "lucide-react";

export const ArcadeCrtScanlinesWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#05040B] text-[#EDE9FE] font-mono selection:bg-[#EC4899] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#EC4899] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-[#06B6D4] hover:text-black transition-all shadow-[0_0_20px_#EC4899]"
        >
          ← APPOSITORY // 240P-ARCADE-SCANLINE
        </a>
      )}

      {/* 240p CRT scanline container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#EC4899] bg-[#0C081E] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(236,72,153,0.35)] relative">
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.3em] font-black border-b border-pink-950 pb-3">
            <span className="text-[#06B6D4]">CAPCOM CPS2 // 15KHZ 240P RGB ARCADE MONITOR</span>
            <span className="text-[#EC4899]">INSERT COIN // 1 CREDIT</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            240p Raster &amp;<br /><span className="text-[#EC4899] drop-shadow-[0_0_20px_#EC4899]">CRT Scanlines</span>
          </h1>

          <p className="text-xs sm:text-sm text-pink-200/80 max-w-xl leading-relaxed font-sans font-light">
            Skipping alternating odd/even interlaced fields to draw 240 progressive scanlines separated by velvety black gaps, giving retro sprite pixels crisp, sharp, luminous definition.
          </p>
        </header>

        {/* 15kHz Scanline Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "15.734 KHZ", label: "Horizontal Sync", sub: "Standard Resolution CRT" },
            { metric: "60 FPS", label: "Progressive Refresh", sub: "Zero Motion Interlacing" },
            { metric: "RGBS CSYNC", label: "Clean RGB Output", sub: "Bypasses Composite Decoders" },
            { metric: "SHADOW MASK", label: "Aperture Grille", sub: "Crisp Phosphor Triads" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#120B2C] border-2 border-pink-950 space-y-1">
              <span className="text-[10px] text-[#06B6D4] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-sm sm:text-base font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-pink-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Arcade CRT Advantages */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "ZERO INPUT LAG",
              desc: "Instantaneous instantaneous electron beam deflection delivering immediate frame rendering without frame buffer delays.",
            },
            {
              title: "OPTICAL BLENDING MASK",
              desc: "The microscopic black gaps between scanlines naturally smooth stepped pixel stairs while preserving crisp edges.",
            },
            {
              title: "NEO GEO COLOR VIBRANCY",
              desc: "Direct RGB video signals illuminating phosphors at maximum saturation, making 16-bit sprites leap off the glass screen.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#120B2C] border border-pink-900/40 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-pink-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-pink-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-pink-400/50 uppercase tracking-widest font-bold">
          <span>NANAO MS9 29-INCH ARCADE CHASSIS SPECIFICATION // JAPAN</span>
          <span>THE AUTHENTIC VISUAL EXPERIENCE OF 90S ARCADE GAMING</span>
        </footer>
      </div>
    </div>
  );
};
