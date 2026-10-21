"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Flame, ShieldAlert, Activity, Hammer, Zap } from "lucide-react";

export const DarkIndustrialPlantWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0A0D12] text-[#DCE2EE] font-mono selection:bg-[#F97316] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#F97316] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // NIGHT-FOUNDRY
        </a>
      )}

      {/* Heavy industrial gantry texture */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-slate-700 bg-[#121720] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#F97316] uppercase tracking-[0.3em] font-black border-b border-slate-700 pb-3">
            <span>OFFSHORE PETROLEUM PLATFORM // NIGHT SHIFT (02:30 HOURS)</span>
            <span className="flex items-center gap-2 text-amber-400">
              <Flame className="w-4 h-4 animate-pulse" />
              FLARE STACK: 100% COMBUSTION
            </span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Steel Gantry &amp;<br /><span className="text-[#F97316]">Flare Stacks</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-sans font-light">
            North Sea gale winds howling across perforated steel grating catwalks, 50,000-barrel crude oil separation vessels, roaring gas flares illuminating black oceanic waves, and heavy steel fabrication.
          </p>
        </header>

        {/* Heavy Plant Operating Metrics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "14,200 BPD", label: "Crude Extraction", sub: "Wellhead Pressure: 340 BAR" },
            { metric: "1,650°C", label: "Blast Smelter", sub: "Slag Tapping Stage" },
            { metric: "24 KV", label: "Substation Line", sub: "Turbine Generator #3" },
            { metric: "ZERO", label: "Lost-Time Incidents", sub: "482 Consecutive Days" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#121720] border-2 border-slate-700 space-y-1">
              <span className="text-[10px] text-[#F97316] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Industrial Subsystem Audits */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              system: "CRANE WINCH 40-TON",
              desc: "Hydraulic wire rope hoists transferring containerized supply modules from tug tenders to top deck staging bays.",
            },
            {
              system: "EMERGENCY SHUT-IN VALVE",
              desc: "Fail-safe subsurface pneumatic blowout preventer calibrated to sever drill pipes within 1.8 seconds of pressure spike.",
            },
            {
              system: "CATHODIC CORROSION ARRAY",
              desc: "Sacrificial zinc and aluminum anode blocks welded to underwater jacket pilings preventing saltwater galvanic oxidation.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#121720] border border-slate-700 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.system}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-700 pt-6 flex flex-wrap justify-between text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
          <span>HEAVY INDUSTRY OCCUPATIONAL SAFETY STANDARD ISO 45001</span>
          <span>HEARING PROTECTION REQUIRED PAST THIS POINT</span>
        </footer>
      </div>
    </div>
  );
};
