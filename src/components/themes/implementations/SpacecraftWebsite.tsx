"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Rocket, Orbit, Fuel, Gauge, AlertCircle } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const SpacecraftWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [rcsActive, setRcsActive] = useState<boolean>(false);
  const [propellant, setPropellant] = useState<number>(84);
  const [deltaV, setDeltaV] = useState<number>(3420);
  const [pitch, setPitch] = useState<number>(14);

  const handleRcsBurn = () => {
    setRcsActive(true);
    setPropellant((p) => Math.max(0, p - 2));
    setDeltaV((d) => d + 45);
    setPitch((deg) => (deg >= 45 ? 5 : deg + 8));
    setTimeout(() => setRcsActive(false), 800);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#02040A] text-[#E0F2FE] font-mono selection:bg-[#00F0FF] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="spacecraft" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">
      {/* Floating Standalone Return Button */}

      {/* Main Orbital Flight Deck Container */}
      <div className="max-w-5xl mx-auto space-y-6 relative z-10">
        {/* Top Avionics Header */}
        <header className="p-4 sm:p-6 rounded-lg bg-[#060D18] border border-[#00F0FF]/40 shadow-[0_0_20px_rgba(0,240,255,0.15)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF] flex items-center justify-center text-[#00F0FF] shadow-[0_0_10px_#00F0FF]">
              <Rocket className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black uppercase tracking-widest text-white drop-shadow-[0_0_6px_#00F0FF]">
                  ORION VII FLIGHT AVIONICS
                </h1>
                <span className="px-2 py-0.5 bg-[#00F0FF]/20 border border-[#00F0FF] text-[#00F0FF] text-[10px] font-bold uppercase rounded">
                  STAGE II ORBITAL
                </span>
              </div>
              <span className="text-xs text-sky-400">
                APOAPSIS: 412.4 KM · PERIAPSIS: 186.2 KM · INCLINATION: 51.6°
              </span>
            </div>
          </div>

          <button
            onClick={handleRcsBurn}
            disabled={rcsActive || propellant <= 0}
            className={`px-4 py-2 rounded text-xs font-black uppercase tracking-wider border shadow-md transition-all ${
              rcsActive
                ? "bg-amber-400 text-black border-amber-300 animate-pulse"
                : "bg-[#00F0FF] text-black border-[#00F0FF] hover:bg-cyan-300"
            }`}
          >
            {rcsActive ? "RCS THRUST FIRING..." : "FIRE RCS ATTITUDE BURN"}
          </button>
        </header>

        {/* Primary Flight Display (Attitude Horizon Indicator & Telemetry) */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-12"}`}>
          {/* Artificial Horizon Pitch Director (7 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-7"} p-6 rounded-lg bg-[#060D18] border border-[#00F0FF]/40 flex flex-col items-center justify-center relative min-h-[320px] overflow-hidden`}>
            <div className="w-64 h-64 rounded-full border-2 border-[#00F0FF]/60 relative flex items-center justify-center overflow-hidden shadow-[inset_0_0_20px_rgba(0,240,255,0.2)]">
              {/* Pitch Ladder Simulation */}
              <div
                style={{ transform: `rotate(${pitch}deg)` }}
                className="w-full h-full relative transition-transform duration-500"
              >
                {/* Sky (Upper Half) */}
                <div className="w-full h-1/2 bg-sky-900/60 border-b-2 border-[#00F0FF]" />
                {/* Ground (Lower Half) */}
                <div className="w-full h-1/2 bg-amber-950/60" />

                {/* Pitch Degree Lines */}
                <div className="absolute inset-x-8 top-1/4 border-b border-white/60 text-[10px] text-white flex justify-between">
                  <span>+20°</span>
                  <span>+20°</span>
                </div>
                <div className="absolute inset-x-8 bottom-1/4 border-t border-white/60 text-[10px] text-white flex justify-between">
                  <span>-20°</span>
                  <span>-20°</span>
                </div>
              </div>

              {/* Fixed Flight Director Crosshair */}
              <div className="absolute w-12 h-1 bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
              <div className="absolute w-1 h-12 bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
              <div className="absolute w-4 h-4 rounded-full border border-[#00F0FF]" />
            </div>

            <div className="mt-4 flex items-center justify-between w-full text-xs text-sky-400 border-t border-[#00F0FF]/20 pt-2">
              <span>PITCH: +{pitch}°</span>
              <span className="text-white font-bold">ROLL: 0.0°</span>
              <span>YAW: 180° PROGRADE</span>
            </div>
          </div>

          {/* Propulsion & Consumables Telemetry (5 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-5"} space-y-4`}>
            <div className="p-4 rounded-lg bg-[#060D18] border border-[#00F0FF]/40 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-white uppercase">HYDRAZINE PROPELLANT (RCS)</span>
                <span className="text-[#00F0FF] font-bold">{propellant}%</span>
              </div>
              <div className="w-full bg-black h-3 border border-[#00F0FF]/40 rounded-xs overflow-hidden">
                <div
                  style={{ width: `${propellant}%` }}
                  className="h-full bg-gradient-to-r from-sky-500 to-[#00F0FF] transition-all duration-300"
                />
              </div>
              <span className="text-[10px] text-sky-400 block">Mass: 1,420 KG remaining</span>
            </div>

            <div className="p-4 rounded-lg bg-[#060D18] border border-[#00F0FF]/40 space-y-1">
              <span className="text-[10px] text-sky-400 font-bold uppercase">MISSION DELTA-V BUDGET</span>
              <div className="text-2xl font-black text-white">{deltaV.toLocaleString()} M/S</div>
              <p className="text-xs text-sky-400">Sufficient for Lunar Transfer Injection (TLI).</p>
            </div>

            <div className="p-4 rounded-lg bg-[#060D18] border border-[#00F0FF]/40 space-y-1">
              <span className="text-[10px] text-sky-400 font-bold uppercase">CABIN PRESSURIZATION</span>
              <div className="text-2xl font-black text-emerald-400">14.7 PSI · 21% O2</div>
              <p className="text-xs text-sky-400">Environmental Control & Life Support Nominal.</p>
            </div>
          </div>
        </section>

        {/* 3 Flight Systems Status Cards */}
        <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-4 rounded-lg bg-[#060D18] border border-[#00F0FF]/30 space-y-1">
            <span className="text-[10px] text-[#00F0FF] font-bold uppercase">SUBSYSTEM 01</span>
            <div className="text-white font-bold text-sm">Solar Array Deployment</div>
            <p className="text-xs text-sky-400">Both photovoltaic wings locked at 100% solar incidence angle.</p>
          </div>

          <div className="p-4 rounded-lg bg-[#060D18] border border-[#00F0FF]/30 space-y-1">
            <span className="text-[10px] text-[#00F0FF] font-bold uppercase">SUBSYSTEM 02</span>
            <div className="text-white font-bold text-sm">Star Tracker Navigation</div>
            <p className="text-xs text-sky-400">Optical celestial reference locked on Alpha Centauri.</p>
          </div>

          <div className="p-4 rounded-lg bg-[#060D18] border border-[#00F0FF]/30 space-y-1">
            <span className="text-[10px] text-[#00F0FF] font-bold uppercase">SUBSYSTEM 03</span>
            <div className="text-white font-bold text-sm">Thermal Radiator Loops</div>
            <p className="text-xs text-sky-400">Freon coolant circulating at -15°C rejecting avionics heat.</p>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="spacecraft" />
    </div>
  );
};
