"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { CloudRain, Eye, Shield, Terminal, Zap } from "lucide-react";

interface CyberNoirWebsiteProps {
  isStandalone?: boolean;
}

export const CyberNoirWebsite: React.FC<CyberNoirWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#05060A] text-[#E2E8F0] font-mono selection:bg-[#00F0FF] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-black text-[#00F0FF] border border-[#00F0FF] text-xs font-bold uppercase tracking-wider hover:bg-[#00F0FF] hover:text-black transition-all shadow-[0_0_12px_#00F0FF]"
        >
          ← APPOSITORY // SECTOR-04
        </a>
      )}

      {/* Rain Slicked Reflection Texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:100%_8px] pointer-events-none opacity-40" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-2xl bg-[#090C14] border-2 border-[#FFB000] shadow-[0_0_35px_rgba(255,176,0,0.25)] space-y-4">
          <div className="flex justify-between items-center text-xs text-[#FFB000] border-b border-[#FFB000]/40 pb-2">
            <span>LOS ANGELES 2049 · SECTOR 4 POLICE PRECINCT</span>
            <span>PRECIPITATION: ACID RAIN 94%</span>
          </div>
          <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-white drop-shadow-[2px_2px_0px_#FFB000]">
            Tears in the Rain
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Neon amber noodle bar reflections glistening upon oil-slicked asphalt, synthetic replicants hiding in subterranean basements, and analog revolver holsters.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-xl bg-[#090C14] border border-[#00F0FF]/40 space-y-2">
            <span className="text-[10px] text-[#00F0FF] font-bold uppercase">OPTICAL SENSOR</span>
            <h3 className="font-bold text-white text-base">Voight-Kampff Test</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Pupillary capillary dilation and involuntary blush response monitoring.</p>
          </div>
          <div className="p-6 rounded-xl bg-[#090C14] border border-[#FFB000]/40 space-y-2">
            <span className="text-[10px] text-[#FFB000] font-bold uppercase">ATMOSPHERE</span>
            <h3 className="font-bold text-white text-base">Perpetual Downpour</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Sulfuric acid rain running down foggy apartment windows overlooking megastructures.</p>
          </div>
          <div className="p-6 rounded-xl bg-[#090C14] border border-[#FF0055]/40 space-y-2">
            <span className="text-[10px] text-[#FF0055] font-bold uppercase">SPINNER AVIONICS</span>
            <h3 className="font-bold text-white text-base">Vertical Takeoff</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Turbine hovering through dense smog between colossal advertising billboards.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
