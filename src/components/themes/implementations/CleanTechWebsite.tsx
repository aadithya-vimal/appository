"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Wind, Sun, BatteryCharging, Zap, ArrowDownRight, Leaf } from "lucide-react";

interface CleanTechWebsiteProps {
  isStandalone?: boolean;
}

export const CleanTechWebsite: React.FC<CleanTechWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0A1A14] text-[#E6F4EA] font-sans selection:bg-[#00E5A3] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#00E5A3] text-black text-xs font-mono font-bold uppercase tracking-wider hover:bg-white transition-all shadow-[0_0_15px_#00E5A3]"
        >
          ← APPOSITORY // CLEAN-GRID
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-3xl bg-[#102920] border-2 border-[#00E5A3] shadow-[0_0_35px_rgba(0,229,163,0.2)] space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#00E5A3] font-bold uppercase tracking-widest">
            <Zap className="w-4 h-4 text-[#00E5A3]" />
            <span>DECENTRALIZED RENEWABLE MICROGRID · ZERO-CARBON DISPATCH</span>
          </div>
          <h1 className="text-3xl sm:text-6xl font-extrabold tracking-tight text-white">
            Megawatt Battery Telemetry
          </h1>
          <p className="text-xs sm:text-sm text-emerald-200/80 max-w-xl leading-relaxed">
            Utility-scale lithium iron phosphate (LFP) energy storage mitigating peak demand, frequency regulation, and automated grid arbitrage.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-2xl bg-[#102920] border border-[#00E5A3]/40 space-y-2">
            <span className="text-[10px] text-[#00E5A3] uppercase font-bold">STATE OF CHARGE</span>
            <div className="text-3xl font-bold font-mono text-white">92.4%</div>
            <p className="text-xs text-emerald-200/80">420 MWh stored reserve ready for grid surge.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#102920] border border-[#00E5A3]/40 space-y-2">
            <span className="text-[10px] text-[#00E5A3] uppercase font-bold">GRID FREQUENCY</span>
            <div className="text-3xl font-bold font-mono text-[#00E5A3]">60.00 HZ</div>
            <p className="text-xs text-emerald-200/80">Sub-second synthetic inertia stabilization active.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#102920] border border-[#00E5A3]/40 space-y-2">
            <span className="text-[10px] text-[#00E5A3] uppercase font-bold">CARBON OFFSET</span>
            <div className="text-3xl font-bold font-mono text-white">-1,420 TONS</div>
            <p className="text-xs text-emerald-200/80">Coal peaker plant displacement this quarter.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
