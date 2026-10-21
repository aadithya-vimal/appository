"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Orbit, Compass, Radio, Activity } from "lucide-react";

export const HardSciFiWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0A0C0E] text-[#D0D8E0] font-mono selection:bg-[#F59E0B] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#F59E0B] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // HARD-SCIFI
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-slate-700 bg-[#12161A] p-8 space-y-4 shadow-2xl">
          <div className="flex justify-between items-center text-[10px] text-amber-400 uppercase tracking-widest font-black border-b border-slate-700 pb-3">
            <span>VESSEL: ROCINANTE-CLASS TORCHDRIVE // REPAIR DRYDOCK CALLISTO</span>
            <span>SPECIFIC IMPULSE: 1,280,000 SECONDS</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Newtonian Torchdrive
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Epstein magnetic fusion propulsion drive, constant 0.3G thrust gravity trajectory, reaction mass delta-v conservation budgets, and Whipple bumper meteoroid shielding.
          </p>
        </header>

        {/* Physics telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "148 KM/S", label: "Burn Delta-V Budget", sub: "Reaction Mass: 84t D-3He" },
            { metric: "0.33 G", label: "Thrust Vector Accel", sub: "Shipboard Floor Gravity" },
            { metric: "4.2 KELVIN", label: "Superconducting Coil", sub: "Liquid Helium Cryostat" },
            { metric: "0.14 mSv/h", label: "Radiation Dosimetry", sub: "Water-Jacket Shielded" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#12161A] border border-slate-700 space-y-1">
              <span className="text-[10px] text-amber-400 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Realistic engineering physics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Pellet Injection Gun",
              desc: "Magnetic mass driver firing frozen deuterium-tritium fuel pellets at 80 km/s into petawatt laser ignition focal point.",
            },
            {
              title: "Whipple Micrometeoroid Shield",
              desc: "Five spaced layers of Nextel fabric and Kevlar backing designed to vaporize hypervelocity cosmic dust impacts up to 72 km/s.",
            },
            {
              title: "Radiator Heat Sinks",
              desc: "Deployable pyrolytic graphite thermal radiators dissipating megawatt waste heat from the fusion reaction chamber into the cosmic void.",
            },
          ].map((c, i) => (
            <div key={i} className="p-6 bg-[#12161A] border border-slate-700 space-y-2">
              <h3 className="text-base font-bold text-white uppercase">{c.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-4 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>ORBITAL EQUATION: TSIOLKOVSKY Δv = I_sp · g_0 · ln(m_0 / m_f)</span>
          <span>RELATIVISTIC CORRECTION: γ = 1.00000004</span>
        </footer>
      </div>
    </div>
  );
};
