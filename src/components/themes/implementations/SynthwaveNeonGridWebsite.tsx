"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Zap, Sparkles, Compass, Radio } from "lucide-react";

export const SynthwaveNeonGridWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#090014] text-[#F3E8FF] font-mono selection:bg-[#FF007F] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#FF007F] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-[#00F0FF] hover:text-black transition-all shadow-[0_0_20px_#FF007F]"
        >
          ← APPOSITORY // SYNTHWAVE-OUTRUN
        </a>
      )}

      {/* Receding wireframe neon grid */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#FF007F] bg-[#120026] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(255,0,127,0.4)] relative">
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.3em] font-black border-b border-pink-900/50 pb-3">
            <span className="text-[#00F0FF]">OUTRUN ARCADE 1986 // INFINITE PERSPECTIVE WIREFRAME</span>
            <span className="text-[#FF007F]">SPEED: 180 MPH // TESTAROSSA</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FF007F] via-white to-[#00F0FF] drop-shadow-[0_0_30px_rgba(255,0,127,0.8)] leading-none">
            Neon Grid &amp;<br />Vector Horizon
          </h1>

          <p className="text-xs sm:text-sm text-pink-200/80 max-w-xl leading-relaxed font-sans font-light">
            Receding laser grid coordinates extending toward a segmented orange sun on the digital horizon, FM synthesis basslines thumping through analog cassette decks, and eternal midnight highways.
          </p>
        </header>

        {/* 4 Vector Horizon Coordinates */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "480 LINES", label: "Perspective Grid", sub: "Receding Vanishing Point" },
            { metric: "128 BPM", label: "Synthwave Pulse", sub: "LinnDrum Gated Snare" },
            { metric: "1984", label: "Digital Era", sub: "Roland Juno-106 Arpeggio" },
            { metric: "INFINITE", label: "Cyber Highway", sub: "Pacific Coast Drive" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#170030] border-2 border-[#00F0FF]/60 space-y-1 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
              <span className="text-[10px] text-[#00F0FF] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-pink-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Synthwave Vector Elements */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              track: "SEGMENTED NEON SUN",
              spec: "Horizontal Dark Line Slits",
              desc: "A gigantic glowing gradient sphere descending below the mountains, bisected by dark scanlines.",
            },
            {
              track: "WIREFRAME POLYGON PEAKS",
              spec: "Low-Poly Neon Terrain",
              desc: "Procedurally generated mountain silhouettes etched in glowing cyan lines against deep space.",
            },
            {
              track: "CHROME RETRO TYPOGRAPHY",
              spec: "Heavy 45° Italic Brush Script",
              desc: "Blinding metallic reflections and laser lens flares blazing across the open digital sky.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#170030] border border-[#FF007F]/40 space-y-2">
              <span className="text-[10px] text-[#00F0FF] font-bold uppercase">{card.spec}</span>
              <h3 className="text-base font-bold text-white uppercase">{card.track}</h3>
              <p className="text-xs text-pink-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-pink-900/50 pt-6 flex flex-wrap justify-between text-xs text-pink-400/60 uppercase tracking-widest font-bold">
          <span>RADICAL 1980S RETROFUTURISM // INSERT COIN TO CONTINUE</span>
          <span>THE NIGHT NEVER ENDS ON THE CYBER HIGHWAY</span>
        </footer>
      </div>
    </div>
  );
};
