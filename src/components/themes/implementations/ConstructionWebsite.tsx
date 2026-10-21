"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { HardHat, ShieldCheck, Truck, Wind, Clock } from "lucide-react";

export const ConstructionWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#1E2024] text-[#E4E7EB] font-mono selection:bg-[#FF6D00] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#FF6D00] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // JOBSITE
        </a>
      )}

      {/* Hi-vis diagonal hazard marker */}
      <div className="h-3 w-full bg-[repeating-linear-gradient(45deg,#FF6D00,#FF6D00_12px,#1E2024_12px,#1E2024_24px)] mb-6" />

      <div className="max-w-4xl mx-auto space-y-10">
        <header className="border-2 border-slate-600 bg-[#282B30] p-8 space-y-4 shadow-xl">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-600 pb-3">
            <span className="text-[10px] text-[#FF6D00] uppercase tracking-widest font-black flex items-center gap-1.5">
              <HardHat className="w-3.5 h-3.5" /> GENERAL CONTRACTOR SITE BOARD · TOWER B
            </span>
            <span className="px-2.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-bold">
              342 DAYS ZERO LOST-TIME INCIDENTS
            </span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            High-Rise Construction
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Core slipform concrete progression, post-tensioned slab tendon tensioning, curtainwall crane rig schedule, and site geotechnical settling sensors.
          </p>
        </header>

        {/* Site telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { label: "Current Level", val: "Level 48 / 64", sub: "Pour Cycle: 4 Days/Floor" },
            { label: "Site Wind Speed", val: "14.2 KNOTS", sub: "Crane Lockout: 35 Knots" },
            { label: "Concrete Temp", val: "24.6°C Core", sub: "Hydration Curing Normal" },
            { label: "Total On-Site", val: "312 TRADES", sub: "Badge In: Biometric Gates" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#24272D] border border-slate-700 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-[#FF6D00]">{item.val}</div>
              <div className="text-[10px] text-slate-400">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Phase progress cards */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              phase: "PHASE 01 // CORE",
              title: "Jump-Form Core System",
              desc: "Hydraulically climbing mast forms holding concrete pump placing boom. 50 MPa high-early-strength self-compacting mix.",
            },
            {
              phase: "PHASE 02 // FAÇADE",
              title: "Unitized Curtainwall",
              desc: "Factory-glazed double-laminated low-E vision glass panels hoisted via floor mini-cranes on custom anchor brackets.",
            },
            {
              phase: "PHASE 03 // MEP",
              title: "Modular Risers",
              desc: "Prefabricated MEP cassettes hoisted through external hoist shafts, connecting fire sprinkler mains and busduct feeds.",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 bg-[#24272D] border border-slate-700 space-y-2">
              <span className="text-[10px] text-[#FF6D00] font-black tracking-wider block">
                {item.phase}
              </span>
              <h3 className="text-base font-bold text-white uppercase">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-700 pt-4 flex flex-wrap justify-between text-xs text-slate-400 uppercase tracking-widest">
          <span>OSHA COMPLIANCE OFFICER: SIGNED ON SITE</span>
          <span>EMERGENCY MUSTER POINT: GATE 3 NORTH</span>
        </footer>
      </div>
    </div>
  );
};
