"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Pickaxe, Flame, ShieldAlert, Cpu } from "lucide-react";

export const FutureIndustrialWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0E1014] text-[#E2E8F0] font-mono selection:bg-[#FF6D00] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#FF6D00] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // ASTEROID-MINE
        </a>
      )}

      {/* Hazard angled warning stripes */}
      <div className="h-3 w-full bg-[repeating-linear-gradient(45deg,#FF6D00,#FF6D00_15px,#0E1014_15px,#0E1014_30px)] mb-6" />

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border-2 border-slate-700 bg-[#161A22] p-6 sm:p-8 space-y-4 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#FF6D00] uppercase tracking-widest font-black border-b border-slate-700 pb-3">
            <span>BELT MINING CONGLOMERATE // ASTEROID PSYCHE-16</span>
            <span className="text-emerald-400">ORE SMELTER: VACUUM-CAST 1400°C</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Future Industrial
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Zero-g electromagnetic ore centrifugal separators, petawatt plasma cutting rigs, asteroid core anchoring harpoons, and automated bulk freighter logistics.
          </p>
        </header>

        {/* Asteroid Mining Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "14.2M TONS", label: "Platinum Group Ore", sub: "Grade: 840 g/t" },
            { metric: "0.02 G", label: "Surface Microgravity", sub: "Pinch Thruster Clamped" },
            { metric: "18,400 KW", label: "Solar Mirror Array", sub: "Concentrated Thermal" },
            { metric: "99.8% PURITY", label: "Vacuum Sintered Nickel", sub: "Zero-Air Bubble Inclusion" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-xl bg-[#161A22] border border-slate-700 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-[#FF6D00]">{item.metric}</div>
              <div className="text-[10px] text-slate-500">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Industrial Subsystems */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Centrifugal Slag Centrifuge",
              desc: "Spinning molten asteroid regolith in zero-gravity to separate heavy rare-earth elements via centrifugal mass segregation.",
            },
            {
              title: "Autonomous Excavator Drones",
              desc: "Quad-legged spider crawlers with diamond rotary core drills anchored securely to microgravity asteroid surfaces.",
            },
            {
              title: "Mass Driver Accelerator",
              desc: "Superconducting magnetic rail launcher propelling 50-ton refined metal ingots on ballistic Earth-return trajectories.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-xl bg-[#161A22] border border-slate-700 space-y-2">
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-700 pt-4 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>OPERATOR HARBOR: CERES STATION LOGISTICS</span>
          <span>SAFETY PROTOCOL: LEVEL 5 HARD VACUUM HAZARD</span>
        </footer>
      </div>
    </div>
  );
};
