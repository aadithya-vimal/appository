"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Plane, Navigation, Activity, Radio, AlertCircle } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CockpitWebsiteProps {
  isStandalone?: boolean;
}

export const CockpitWebsite: React.FC<CockpitWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#030710] text-[#00E5FF] font-mono selection:bg-[#00E5FF] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="aviation-instrument" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">

      <div className="max-w-5xl mx-auto space-y-6">
        <header className="p-5 rounded-xl bg-[#081220] border-2 border-[#00E5FF] shadow-[0_0_30px_rgba(0,229,255,0.25)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Plane className="w-8 h-8 text-[#00E5FF]" />
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-[#00E5FF] text-black text-[10px] font-black uppercase rounded">AUTOPILOT ENGAGED</span>
                <h1 className="text-xl sm:text-2xl font-black uppercase text-white tracking-tight">
                  BOEING 787 PRIMARY FLIGHT DISPLAY (PFD)
                </h1>
              </div>
              <span className="text-xs text-[#00E5FF]/80">CRUISING FL380 · MACH 0.85 · GS 482 KTS</span>
            </div>
          </div>
          <div className="px-4 py-2 bg-black border border-emerald-400 text-emerald-400 rounded font-bold text-xs">
            LNAV / VNAV NOMINAL
          </div>
        </header>

        {/* Primary Flight Instrument Gauges */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          <div className="p-4 rounded-lg bg-[#081220] border border-[#00E5FF]/40 space-y-1">
            <span className="text-[10px] text-neutral-400 font-bold uppercase">INDICATED AIRSPEED</span>
            <div className="text-2xl font-bold text-white">284 KTS</div>
            <span className="text-[10px] text-emerald-400">MACH 0.842</span>
          </div>
          <div className="p-4 rounded-lg bg-[#081220] border border-[#00E5FF]/40 space-y-1">
            <span className="text-[10px] text-neutral-400 font-bold uppercase">BAROMETRIC ALTITUDE</span>
            <div className="text-2xl font-bold text-white">38,000 FT</div>
            <span className="text-[10px] text-emerald-400">STD 29.92 INHG</span>
          </div>
          <div className="p-4 rounded-lg bg-[#081220] border border-[#00E5FF]/40 space-y-1">
            <span className="text-[10px] text-neutral-400 font-bold uppercase">MAGNETIC HEADING</span>
            <div className="text-2xl font-bold text-white">084° MAG</div>
            <span className="text-[10px] text-sky-400">CROSSWIND 12 KTS</span>
          </div>
          <div className="p-4 rounded-lg bg-[#081220] border border-[#00E5FF]/40 space-y-1">
            <span className="text-[10px] text-neutral-400 font-bold uppercase">VERTICAL SPEED</span>
            <div className="text-2xl font-bold text-white">0 FPM</div>
            <span className="text-[10px] text-emerald-400">LEVEL FLIGHT</span>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="aviation-instrument" />
    </div>
  );
};
