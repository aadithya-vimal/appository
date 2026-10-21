"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Shield, Sparkles, Navigation, Disc } from "lucide-react";

export const StarshipWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#08040F] text-[#EDE4F8] font-mono selection:bg-[#A855F7] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#A855F7] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-violet-600 transition-all shadow-[0_0_20px_rgba(168,85,247,0.5)]"
        >
          ← APPOSITORY // STARSHIP
        </a>
      )}

      {/* Deep space nebula subtle violet haze */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(168,85,247,0.1)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border border-purple-900/50 rounded-3xl bg-[#110A1F]/90 p-8 sm:p-12 space-y-4 shadow-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-[10px] text-purple-400 uppercase tracking-widest font-black border-b border-purple-900/30 pb-3">
            <span>DREADNOUGHT CLASS // SS VOYAGER PROXIMA</span>
            <span>HYPERDRIVE CHARGE: 100% READY</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Interstellar Starship
          </h1>

          <p className="text-xs sm:text-sm text-purple-200/70 max-w-xl leading-relaxed font-light">
            Alcubierre metric space-folding warp coils, antimatter plasma power generation, gravimetric tractor arrays, and bridge combat situational tactical displays.
          </p>
        </header>

        {/* Tactical bridge telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "4.24 LY", label: "Distance Traveled", sub: "Proxima Centauri Sector" },
            { metric: "0.9998 C", label: "Relativistic Velocity", sub: "Sub-light Ion Thrusters" },
            { metric: "100% SHIELDS", label: "Polarized Hull Plating", sub: "Phase Conjugated" },
            { metric: "4,200 CREW", label: "Complement Total", sub: "Cryostasis & Active Watch" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#110A1F] border border-purple-900/30 space-y-1">
              <span className="text-[10px] text-purple-400 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-purple-300/60">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Core propulsion & systems */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Alcubierre Warp Rings",
              desc: "Dual toroidal field coils contracting space-time ahead of the vessel and expanding it behind to achieve superluminal apparent velocity.",
            },
            {
              title: "Antimatter Reaction Core",
              desc: "Positron-antiproton magnetic trap chamber releasing pure gamma photons directed through magnetic nozzles for sub-light boost.",
            },
            {
              title: "Artificial Graviton Deck",
              desc: "Sub-floor synthetic graviton plates maintaining uniform 1.0G perpendicular acceleration throughout all primary crew corridors.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#110A1F] border border-purple-900/30 space-y-2">
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-purple-200/60 leading-relaxed font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-purple-900/30 pt-4 flex flex-wrap justify-between text-xs text-purple-400/60 uppercase tracking-widest font-bold">
          <span>FLAGSHIP OF THE EXPLORATION FLEET</span>
          <span>CURRENT VECTOR: GALACTIC CORE 240° AZIMUTH</span>
        </footer>
      </div>
    </div>
  );
};
