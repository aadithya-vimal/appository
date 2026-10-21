"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Gauge, Shield, AlertTriangle, Disc, Flame } from "lucide-react";

export const MachineryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [throttle, setThrottle] = useState(72);

  return (
    <div className="relative min-h-screen w-full bg-[#111111] text-[#E0E0E0] font-mono selection:bg-[#FFB300] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#FFB300] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // MACHINERY
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#FFB300] bg-[#1C1C1C] p-8 space-y-4 shadow-[8px_8px_0px_#000]">
          <div className="flex justify-between items-center text-[10px] text-[#FFB300] uppercase tracking-widest border-b border-neutral-800 pb-3 font-black">
            <span>HEAVY EQUIPMENT TELEMATICS // UNIT CAT-988K</span>
            <span>POWERPLANT: CAT C18 ACERT DIESEL (588 HP)</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Heavy Machinery
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed">
            Electro-hydraulic flow distribution, high-pressure common rail fuel injection, planetary power-shift transmission, and structural frame fatigue monitoring.
          </p>

          <div className="pt-2 flex items-center gap-4">
            <span className="text-xs font-bold uppercase text-white">ENGINE LOAD: {throttle}%</span>
            <input
              type="range"
              min="20"
              max="100"
              value={throttle}
              onChange={(e) => setThrottle(Number(e.target.value))}
              className="w-48 accent-[#FFB300]"
            />
          </div>
        </header>

        {/* Heavy machine gauges */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            {
              val: `${Math.round(1800 * (throttle / 100))} RPM`,
              label: "Engine Speed",
              sub: "Redline: 2,200",
            },
            {
              val: `${Math.round(3500 * (throttle / 100))} PSI`,
              label: "Hydraulic Main",
              sub: "Relief: 4,000 PSI",
            },
            {
              val: `${Math.round(84 + throttle * 0.15)}°C`,
              label: "Coolant Temp",
              sub: "Thermostat: 88°C",
            },
            { val: "8,420 HRS", label: "Service Hours", sub: "Next Lube: 250h" },
          ].map((g, i) => (
            <div key={i} className="p-5 bg-[#1C1C1C] border-2 border-neutral-800 space-y-1">
              <span className="text-[10px] text-[#FFB300] uppercase tracking-wider block font-bold">
                {g.label}
              </span>
              <div className="text-2xl font-black text-white">{g.val}</div>
              <div className="text-[10px] text-neutral-400">{g.sub}</div>
            </div>
          ))}
        </div>

        {/* Structural Subsystems */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Box-Section Boom",
              desc: "Four-plate robotically welded boom with cast steel pivot points dissipating severe torsional shockloads.",
            },
            {
              title: "Differential Steer",
              desc: "Dual variable displacement hydraulic pump-motor circuits providing continuous counter-rotating crawler agility.",
            },
            {
              title: "Fluid Analysis S-O-S",
              desc: "Spectrometric oil sampling monitoring wear metals (iron, copper, chromium) in planetary final drives.",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 bg-[#181818] border border-neutral-800 space-y-2">
              <h3 className="text-base font-bold text-white uppercase">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-800 pt-4 flex flex-wrap justify-between text-xs text-neutral-500 uppercase tracking-widest font-bold">
          <span>CAN-BUS PROTOCOL: SAE J1939</span>
          <span>EMISSIONS: EPA TIER 4 FINAL / EU STAGE V</span>
        </footer>
      </div>
    </div>
  );
};
