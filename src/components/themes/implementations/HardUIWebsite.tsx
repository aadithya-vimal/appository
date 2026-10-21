"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Shield, Power, Gauge, Sliders, Zap } from "lucide-react";

interface HardUIWebsiteProps {
  isStandalone?: boolean;
}

export const HardUIWebsite: React.FC<HardUIWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [active, setActive] = useState(true);

  return (
    <div className="relative min-h-screen w-full bg-[#18191C] text-[#C4C7CF] font-mono selection:bg-[#FF8800] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#2A2B30] text-[#FF8800] border-2 border-t-[#454752] border-l-[#454752] border-b-[#101114] border-r-[#101114] text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-md"
        >
          ← APPOSITORY // HARD-BEVEL
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 rounded-xl bg-[#222429] border-4 border-t-[#3E414A] border-l-[#3E414A] border-b-[#101114] border-r-[#101114] shadow-[inset_0_2px_4px_rgba(255,255,255,0.1),0_12px_24px_rgba(0,0,0,0.6)] space-y-4">
          <div className="flex justify-between items-center text-xs text-[#FF8800]">
            <span>MIL-SPEC RUGGEDIZED AVIONICS</span>
            <span>CHASSIS: CNC MILLED ANODIZED 7075-T6</span>
          </div>
          <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-white drop-shadow-[0_2px_2px_#000]">
            Tactile Hard UI
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Pronounced chisel bevels, physical rivet fasteners, heavy mechanical rocker toggles, and machined metal enclosures built for harsh field operating environments.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-xl bg-[#222429] border-3 border-t-[#3E414A] border-l-[#3E414A] border-b-[#101114] border-r-[#101114] shadow-[inset_0_1px_2px_rgba(255,255,255,0.08)] space-y-2">
            <span className="text-[10px] text-[#FF8800] font-bold uppercase">MECHANISM 01</span>
            <h3 className="font-bold text-white text-base">Chisel Bevels</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Exaggerated light and dark 45-degree chamfers imparting extreme physical relief.</p>
          </div>
          <div className="p-6 rounded-xl bg-[#222429] border-3 border-t-[#3E414A] border-l-[#3E414A] border-b-[#101114] border-r-[#101114] shadow-[inset_0_1px_2px_rgba(255,255,255,0.08)] space-y-2">
            <span className="text-[10px] text-[#FF8800] font-bold uppercase">MECHANISM 02</span>
            <h3 className="font-bold text-white text-base">Torx Rivets</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Recessed T8 security screws anchoring modular faceplates against heavy vibration.</p>
          </div>
          <div className="p-6 rounded-xl bg-[#222429] border-3 border-t-[#3E414A] border-l-[#3E414A] border-b-[#101114] border-r-[#101114] shadow-[inset_0_1px_2px_rgba(255,255,255,0.08)] space-y-2">
            <span className="text-[10px] text-[#FF8800] font-bold uppercase">MECHANISM 03</span>
            <h3 className="font-bold text-white text-base">Haptic Detents</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Physical spring-loaded clicks confirming input actuation through thick tactical gloves.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
