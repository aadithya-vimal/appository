"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Cpu, Compass, Shield, Zap } from "lucide-react";

export const SciFiRpgWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#050811] text-[#E0F2FE] font-mono selection:bg-[#00F0FF] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#00F0FF] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(0,240,255,0.6)]"
        >
          ← APPOSITORY // STARFIELD-HUD
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-cyan-800/50 rounded-3xl bg-[#091122]/90 p-8 sm:p-14 space-y-6 shadow-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-xs text-[#00F0FF] uppercase tracking-[0.3em] font-bold border-b border-cyan-900/40 pb-3">
            <span>PLANETARY SURVEY TELEMETRY // JEMISON · ALPHA CENTAURI</span>
            <span className="text-emerald-400">ATMOSPHERE: O2/N2 BREATHABLE (1.0 ATM)</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Grav Drive &amp;<br /><span className="text-[#00F0FF]">Planetary Scan</span>
          </h1>

          <p className="text-xs sm:text-sm text-cyan-200/70 max-w-xl leading-relaxed font-light">
            Planetary biome scan at 100% survey resolution, helium-3 fuel reserves, kinetic deflector shield harmonics, and quantum grav jump coordinates calibrated.
          </p>
        </header>

        {/* Ship Subsystem Power Distribution */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "LASER: 6/6", label: "Particle Beam Turret", sub: "Shield Stripping" },
            { metric: "BALLISTIC: 4/6", label: "Railgun Cannons", sub: "Hull Penetration" },
            { metric: "SHIELDS: 8/8", label: "Deflector Array", sub: "Cap: 1,450 HP" },
            { metric: "GRAV: 3/4", label: "Superluminal Drive", sub: "Range: 28 Light-Years" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#0B152B] border border-cyan-900/40 space-y-1">
              <span className="text-[10px] text-[#00F0FF] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-cyan-300/60">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Survey Data Points */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              site: "PLANET GRAVITY: 0.91G",
              title: "Geological Mineral Deposit",
              desc: "Deep core lithium veins and europium deposits detected via orbital laser spectrometry scan.",
            },
            {
              site: "XENOBIOLOGY FLORA",
              title: "Toxiferous Spore Pods",
              desc: "Four native photosynthetic flora catalogued, yielding metabolic stimulants and adhesive polymers.",
            },
            {
              site: "ABANDONED RESEARCH OUTPOST",
              title: "Crimson Fleet Pirates",
              desc: "Hostile proximity beacon detected at 1.4 kilometers; weapon systems automatically armed to standby.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#0B152B] border border-cyan-900/40 space-y-2">
              <span className="text-[10px] text-amber-400 font-bold uppercase">{card.site}</span>
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-cyan-200/60 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-cyan-900/40 pt-6 flex flex-wrap justify-between text-xs text-cyan-400/50 uppercase tracking-widest font-bold">
          <span>CONSTELLATION FRONTIER STARSHIP LOG // NCC-1701</span>
          <span>QUANTUM LEAP DRIVE: STANDBY</span>
        </footer>
      </div>
    </div>
  );
};
