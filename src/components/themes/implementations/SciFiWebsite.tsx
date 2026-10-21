"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Orbit, Sparkles, Radio } from "lucide-react";

export const SciFiWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [warpFactor, setWarpFactor] = useState(6.4);

  return (
    <div className="relative min-h-screen w-full bg-[#000000] text-[#FF9900] font-mono selection:bg-[#FF9900] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#FF9900] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // LCARS-SCIFI
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Curved LCARS Style Header */}
        <div className="flex gap-4">
          <div className="w-16 sm:w-28 bg-[#CC6699] rounded-l-3xl p-3 flex flex-col justify-between text-black font-black text-xs">
            <span>SYS-90</span>
            <span className="rotate-[-90deg] origin-bottom-left uppercase tracking-widest whitespace-nowrap text-[10px]">
              PRIMARY INTERFACE
            </span>
            <span>47-B</span>
          </div>

          <div className="flex-1 space-y-4">
            <div className="h-10 bg-[#FF9900] rounded-tr-2xl flex items-center px-6 text-black font-black text-xs uppercase tracking-widest justify-between">
              <span>EXPLORATORY FLEET DIRECTIVE // DEEP SPACE SECTOR 001</span>
              <span>WARP SCALE: SOL-GRAV</span>
            </div>

            <div className="border-l-8 border-[#FF9900] pl-6 space-y-2">
              <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tighter text-white">
                Stellar Science
              </h1>
              <p className="text-xs sm:text-sm text-[#FF9900]/80 max-w-xl leading-relaxed">
                Matter-antimatter reaction containment geometry, graviton beam deflector arrays, sub-space transponder relays, and planetary bio-signature telemetry.
              </p>
            </div>
          </div>
        </div>

        {/* Warp & Sensor Controls */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: `WARP ${warpFactor}`, label: "Warp Velocity", sub: "Speed of Light × 420" },
            { metric: "100% SHIELDS", label: "Deflector Grid", sub: "Frequency: 248.4 MHz" },
            { metric: "24 TORPEDOES", label: "Quantum Ordnance", sub: "Zero-Point Warheads" },
            { metric: "M-CLASS SCAN", label: "Exoplanet Bio", sub: "Oxygen 21% · Water 68%" },
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#1A1105] border border-[#FF9900]/30 space-y-1">
              <span className="text-[10px] text-[#CC6699] uppercase tracking-wider block font-black">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-[#FF9900]/70">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Tactical LCARS Bars */}
        <div className="grid grid-cols-3 gap-3">
          <div className="h-6 rounded-full bg-[#FF9900]" />
          <div className="h-6 rounded-full bg-[#CC6699]" />
          <div className="h-6 rounded-full bg-[#9999CC]" />
        </div>

        <footer className="border-t border-[#FF9900]/20 pt-4 flex justify-between text-xs text-[#FF9900]/60">
          <span>LCARS COMPUTER PROTOCOL 24.2</span>
          <span>COMMAND ACCESS: GRANTED</span>
        </footer>
      </div>
    </div>
  );
};
