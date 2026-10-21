"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Sun, Moon, Clock, Compass } from "lucide-react";

export const PhosphorGlowWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#030805] text-[#DCFCE7] font-mono selection:bg-[#22C55E] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#22C55E] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#22C55E]"
        >
          ← APPOSITORY // SUPER-LUMINOVA-X1
        </a>
      )}

      {/* Phosphorescent strontium aluminate glow */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#22C55E] rounded-3xl bg-[#08140D] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(34,197,94,0.3)] relative">
          <div className="flex justify-between items-center text-xs text-[#22C55E] uppercase tracking-[0.3em] font-black border-b border-emerald-950 pb-3">
            <span>SWISS SUPER-LUMINOVA GRADE X1 // STRONTIUM ALUMINATE PHOSPHOR</span>
            <span className="text-white flex items-center gap-1">
              <Moon className="w-4 h-4 text-emerald-400" />
              AFTERGLOW DURATION: 10+ HOURS
            </span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#86EFAC] via-[#22C55E] to-[#4ADE80] drop-shadow-[0_0_30px_rgba(34,197,94,0.6)] leading-none">
            Strontium Glow &amp;<br />Nocturnal Diver
          </h1>

          <p className="text-xs sm:text-sm text-emerald-200/80 max-w-xl leading-relaxed font-sans font-light">
            Non-radioactive photoluminescent pigments trapping photons under sunlight, storing energy in crystalline lattice traps, and slowly releasing an ethereal mint green afterglow in deep abyssal darkness.
          </p>
        </header>

        {/* Photoluminescence Benchmarks */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "SRAL2O4:EU", label: "Chemical Crystal", sub: "Strontium Aluminate Matrix" },
            { metric: "100% SAFE", label: "Zero Radiation", sub: "Non-Toxic Photonic Traps" },
            { metric: "10 MIN CHARGE", label: "Daylight Saturation", sub: "Full Energy Storage" },
            { metric: "ISO 6425", label: "Diver Standard", sub: "Legible at 300M Depth" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#09170E] border border-emerald-900/60 space-y-1">
              <span className="text-[10px] text-[#22C55E] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-emerald-400/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Deep Diver Phosphor Applications */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              item: "MARIANA TRENCH DIVE DIAL",
              desc: "Oversized hour markers and sword hands coated in thick Grade X1 green luminous compound for immediate legibility in the twilight zone.",
            },
            {
              item: "AIRCRAFT COCKPIT EMERGENCY GAUGES",
              desc: "Photoluminescent instrument bezels that remain brightly visible during sudden total electrical bus failures at 40,000 feet.",
            },
            {
              item: "SUBTERRANEAN SPELEOLOGY COMPASS",
              desc: "Durable silicone-filled compass capsules glowing in limestone caves without requiring batteries or electrical connections.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#09170E] border border-emerald-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.item}</h3>
              <p className="text-xs text-emerald-300/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-emerald-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-emerald-500/50 uppercase tracking-widest font-bold">
          <span>RC-TRITEC SWISS PHOTOLUMINESCENCE LABORATORY APPLIED</span>
          <span>THE LIGHT THAT SURVIVES IN THE DARK</span>
        </footer>
      </div>
    </div>
  );
};
