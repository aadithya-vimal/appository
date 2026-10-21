"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Tv, Play, Sparkles, Compass, Sliders } from "lucide-react";

export const VhsTapeGlitchWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#05040A] text-[#EDE9FE] font-mono selection:bg-[#EC4899] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#22C55E] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-[#EC4899] hover:text-white transition-all shadow-md"
        >
          ← APPOSITORY // VCR-TRACKING-1994
        </a>
      )}

      {/* VHS tape tracking glitch container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#22C55E] bg-[#0A0818] p-8 sm:p-14 space-y-6 shadow-[0_0_40px_rgba(34,197,94,0.3)] relative">
          <div className="flex justify-between items-center text-xs text-[#22C55E] uppercase tracking-[0.3em] font-black border-b border-emerald-950 pb-3">
            <span className="flex items-center gap-1.5">
              <Play className="w-4 h-4 fill-emerald-400 text-emerald-400" />
              PLAY ▶ 0:24:19 SP // NTSC 4:3
            </span>
            <span className="text-[#EC4899]">TRACKING ERROR // AUTO-ADJUST</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Head Switching &amp;<br /><span className="text-[#22C55E] drop-shadow-[0_0_20px_#22C55E]">Tracking Jitter</span>
          </h1>

          <p className="text-xs sm:text-sm text-purple-200/80 max-w-xl leading-relaxed font-sans font-light">
            Helical scan magnetic tape dragging across rotating VCR drum heads, horizontal sync tearing lines popping at 60 Hz, composite chroma phase smearing, and static snow bursts.
          </p>
        </header>

        {/* VCR Tape Signal Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "240 LINES", label: "Horizontal Chroma", sub: "Low-Band Heterodyne Color" },
            { metric: "3.58 MHZ", label: "Color Subcarrier", sub: "NTSC Phase Alternation" },
            { metric: "HEAD SWITCH", label: "Bottom Raster Skew", sub: "Dual-Head Hand-Off Glitch" },
            { metric: "DROP-OUT", label: "Magnetic Flaking", sub: "White Oxide Loss Streaks" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#0E0B20] border-2 border-emerald-950 space-y-1">
              <span className="text-[10px] text-[#22C55E] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-sm sm:text-base font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-purple-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* VHS Glitch Artifacts */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              glitch: "TAPE WARP JITTER",
              desc: "Uneven tape tension causing the upper half of the frame to flag and bend violently to the left before horizontal lock recovers.",
            },
            {
              glitch: "CHROMA COLOR BLEED",
              desc: "Red and blue saturation values smearing horizontally two inches past black silhouette edges due to narrow bandwidth.",
            },
            {
              glitch: "STATIC TRACKING BARS",
              desc: "Serrated horizontal bars of white noise rolling vertically through the image when manual tracking knobs are turned.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0E0B20] border border-emerald-950 space-y-2">
              <h3 className="text-sm font-bold text-[#EC4899] uppercase">{card.glitch}</h3>
              <p className="text-xs text-purple-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-emerald-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-emerald-500/50 uppercase tracking-widest font-bold">
          <span>JVC VICTOR COMPANY OF JAPAN VHS FORMAT SPECIFICATION 1976</span>
          <span>PLEASE BE KIND, REWIND BEFORE RETURNING</span>
        </footer>
      </div>
    </div>
  );
};
