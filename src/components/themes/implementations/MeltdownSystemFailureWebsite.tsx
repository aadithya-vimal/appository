"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { AlertTriangle, Flame, ShieldAlert, Radio, Volume2 } from "lucide-react";

export const MeltdownSystemFailureWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#120202] text-[#FEE2E2] font-mono selection:bg-[#DC2626] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#DC2626] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-[0_0_25px_#DC2626] animate-pulse"
        >
          ← APPOSITORY // CORE-MELTDOWN-ALARM
        </a>
      )}

      {/* Flashing nuclear SCRAM emergency container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#DC2626] bg-[#200505] p-8 sm:p-14 space-y-6 shadow-[0_0_60px_rgba(220,38,38,0.4)] relative">
          <div className="flex justify-between items-center text-xs text-[#DC2626] uppercase tracking-[0.3em] font-black border-b border-red-900 pb-3">
            <span className="flex items-center gap-1.5 animate-pulse">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              REACTOR SECTOR 4 // EMERGENCY SCRAM TRIP FAILED
            </span>
            <span className="text-amber-400">EVACUATE FACILITY IMMEDIATELY</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Core Meltdown &amp;<br /><span className="text-[#DC2626] drop-shadow-[0_0_25px_#DC2626]">System Failure</span>
          </h1>

          <p className="text-xs sm:text-sm text-red-200/80 max-w-xl leading-relaxed font-sans font-light">
            Loss of coolant accident (LOCA) triggering rapid zirconium steam reactions, thermal runaway inside the containment vessel, automated sirens blaring, and catastrophic critical failure.
          </p>
        </header>

        {/* Reactor Telemetry Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "2,850°C", label: "Core Temperature", sub: "Uranium Oxide Melting" },
            { metric: "18.4 MPA", label: "Vessel Pressure", sub: "Exceeds Rupture Burst Disk" },
            { metric: "0 L/MIN", label: "Emergency Coolant", sub: "Primary Loop Feed Loss" },
            { metric: "LEVEL 7", label: "INES Disaster Scale", sub: "Major Nuclear Accident" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#280707] border-2 border-red-900 space-y-1">
              <span className="text-[10px] text-[#DC2626] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-red-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Critical Alarm Protocols */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              alarm: "CONTAINMENT INTEGRITY BREACH",
              desc: "Primary reactor vessel pressure exceeding design limits with automated boron water flood valves locked.",
            },
            {
              alarm: "RADIATION RELEASE SENSORS",
              desc: "Perimeter gamma ion chambers saturating at maximum scale across all 360-degree sector monitors.",
            },
            {
              alarm: "OFF-SITE POWER BUS TRIP",
              desc: "Emergency diesel generators failing to synchronize to primary emergency switchboards after grid collapse.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#280707] border border-red-900/60 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.alarm}</h3>
              <p className="text-xs text-red-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-red-900 pt-6 flex flex-wrap justify-between text-xs font-mono text-red-500/60 uppercase tracking-widest font-bold">
          <span>INTERNATIONAL ATOMIC ENERGY AGENCY (IAEA) EMERGENCY BROADCAST</span>
          <span>ALL PERSONNEL REPORT TO SECURE FALLOUT SHELTERS</span>
        </footer>
      </div>
    </div>
  );
};
