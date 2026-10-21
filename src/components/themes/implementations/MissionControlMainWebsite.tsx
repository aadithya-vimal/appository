"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Rocket, Radio, Compass, Orbit, Clock } from "lucide-react";

export const MissionControlMainWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080E1A] text-[#DEE7F4] font-mono selection:bg-[#FFB300] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#FFB300] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // FLIGHT-OPS
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border-2 border-slate-700 bg-[#0F1A2E] p-6 sm:p-8 space-y-4 shadow-2xl">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-700 pb-3">
            <span className="text-xs text-[#FFB300] font-black uppercase tracking-widest flex items-center gap-2">
              <Rocket className="w-4 h-4" /> NASA FLIGHT OPERATIONS // ARTEMIS V TRANS-LUNAR INJECTION
            </span>
            <div className="flex items-center gap-2 text-xs font-black text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              DEEP SPACE NETWORK (DSN): GOLDSTONE LOCKED
            </div>
          </div>

          <div className="flex flex-wrap justify-between items-end gap-4">
            <div>
              <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-white">
                Mission Control
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 max-w-lg leading-relaxed mt-1">
                Flight Director (FLIGHT), Flight Dynamics (FIDO), and Guidance (GUIDO) real-time state telemetry.
              </p>
            </div>
            <div className="p-3 bg-black/40 border border-slate-700 rounded-xl text-right">
              <div className="text-[10px] text-slate-400 font-bold uppercase">MISSION ELAPSED TIME</div>
              <div className="text-2xl sm:text-3xl font-black text-[#FFB300] mt-0.5">T+ 04:18:22:09</div>
            </div>
          </div>
        </header>

        {/* Flight Trajectory Orbit Metrics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "384,400 KM", label: "Target Apogee", sub: "Lunar Orbit Insertion" },
            { metric: "10,840 M/S", label: "Inertial Velocity", sub: "TLI Burn Complete" },
            { metric: "28.5° INC", label: "Orbital Plane", sub: "Translunar Transfer" },
            { metric: "100.0% RCS", label: "Reaction Control", sub: "Quad Thruster Banks" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#0F1A2E] border border-slate-700 space-y-1">
              <span className="text-[10px] text-[#FFB300] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Flight Controller Consoles */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              console: "FIDO // TRAJECTORY",
              state: "GO FOR TLI",
              desc: "Translunar burn delta-v residual within 0.04 m/s margin; trajectory correction maneuver 1 scheduled at MET 24:00.",
            },
            {
              console: "CAPCOM // CREW COMM",
              state: "UHF CARRIER CLEAN",
              desc: "Voice downlink crystal clear over 70m Goldstone dish; cabin pressure 14.7 psi with 21% O2 / 79% N2 mix.",
            },
            {
              console: "EECOM // LIFE SUPPORT",
              state: "NOMINAL CRYOGENICS",
              desc: "Liquid oxygen and liquid hydrogen fuel cell reactants at balanced supercritical storage pressure.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0F1A2E] border border-slate-700 space-y-2">
              <div className="flex justify-between text-[10px] font-bold">
                <span className="text-slate-400">{card.console}</span>
                <span className="text-emerald-400 font-black">{card.state}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed pt-1">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-4 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>FLIGHT DIRECTOR: FLIGHT ROOM 1 GO</span>
          <span>SPACECRAFT CALLSIGN: ORION FIVE</span>
        </footer>
      </div>
    </div>
  );
};
