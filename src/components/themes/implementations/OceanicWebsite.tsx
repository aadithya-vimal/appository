"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Waves, Droplets, Sparkles } from "lucide-react";

export const OceanicWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#020714] text-[#E0F2FE] font-sans selection:bg-[#00F5D4] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#00F5D4] text-black text-[10px] font-mono uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(0,245,212,0.5)]"
        >
          ← APPOSITORY // ABYSS-OCEAN
        </a>
      )}

      {/* Bioluminescent deep water shimmer */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(0,245,212,0.08)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border border-cyan-900/40 rounded-3xl bg-[#061026]/80 p-8 sm:p-14 space-y-6 shadow-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-xs font-mono text-[#00F5D4] uppercase tracking-[0.3em] font-bold border-b border-cyan-900/30 pb-3">
            <span>HADAL ZONE BATHYMETRY // MARIANA TRENCH CHANGER DEEP</span>
            <span>DEPTH: 10,928 METERS</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Abyssal Pelagic
          </h1>

          <p className="text-xs sm:text-sm text-cyan-200/70 max-w-xl leading-relaxed font-light font-mono">
            Bioluminescent photophores, hydrothermal mineral smoker chimneys at 400°C, extreme hydrostatic pressure exceeding 1,000 atmospheres, and marine snow silence.
          </p>
        </header>

        {/* Ocean Depth Zones */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              zone: "BATHYPELAGIC // 1000M - 4000M",
              specimen: "Siphonophore Colossus",
              desc: "Giant colonial organisms up to 40 meters long pulsing gently in pitch black midnight waters with blue bioluminescence.",
            },
            {
              zone: "ABYSSOPELAGIC // 4000M - 6000M",
              specimen: "Dumbo Octopus & Tripod Fish",
              desc: "Perched on elongated fin rays facing into gentle abyssal currents, feeling for swimming copepod vibrations.",
            },
            {
              zone: "HADAL TRENCH // 6000M+",
              specimen: "Black Smoker Hydrothermal Vents",
              desc: "Chemosynthetic sulfur-oxidizing bacteria powering vast ecosystems entirely independent of solar photosynthesis.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#061026] border border-cyan-900/30 space-y-2 hover:border-[#00F5D4]/60 transition-colors"
            >
              <span className="text-[10px] font-mono text-[#00F5D4] uppercase tracking-wider block font-bold">
                {item.zone}
              </span>
              <h3 className="text-base font-bold text-white uppercase">{item.specimen}</h3>
              <p className="text-xs text-cyan-200/60 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-cyan-900/30 pt-6 flex flex-wrap justify-between text-xs font-mono text-cyan-400/50 uppercase tracking-widest">
          <span>SALINITY: 34.8 PSU · TEMPERATURE: 1.2°C</span>
          <span>THE LARGEST HABITABLE VOLUME ON PLANET EARTH</span>
        </footer>
      </div>
    </div>
  );
};
