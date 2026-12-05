"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Gauge, AlertOctagon, Wrench, ShieldAlert, Cpu, Power } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const IndustrialWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [eStopActive, setEStopActive] = useState<boolean>(false);
  const [psiPressure, setPsiPressure] = useState<number>(3450);
  const [pumpTemp, setPumpTemp] = useState<number>(68);

  const handleEStop = () => {
    if (!eStopActive) {
      setEStopActive(true);
      setPsiPressure(0);
      setPumpTemp(24);
    } else {
      setEStopActive(false);
      setPsiPressure(3450);
      setPumpTemp(68);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#1C2024] text-[#E0E2E5] font-mono selection:bg-[#F59E0B] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="industrial" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">
      {/* Floating Standalone Return Button */}

      {/* Main Heavy Machinery HMI Control Panel */}
      <div className="max-w-5xl mx-auto space-y-6 relative z-10">
        {/* Yellow & Black Industrial Hazard Warning Header Strip */}
        <div className="h-4 w-full bg-[repeating-linear-gradient(45deg,#F59E0B,#F59E0B_16px,#111_16px,#111_32px)] border-2 border-black" />

        <header className="p-6 rounded-lg bg-[#282E33] border-4 border-[#3E454D] shadow-[0_15px_30px_rgba(0,0,0,0.7)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded bg-[#F59E0B] text-black font-black flex items-center justify-center border-2 border-black shadow-md">
              <Wrench className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black uppercase tracking-wider text-white">
                  HYDRAULIC EXTRUSION PRESS NO. 4
                </h1>
                <span className={`px-2 py-0.5 text-[10px] font-black uppercase rounded ${
                  eStopActive ? "bg-red-600 text-white animate-pulse" : "bg-emerald-500 text-black"
                }`}>
                  {eStopActive ? "EMERGENCY SHUTDOWN" : "LINE OPERATIONAL"}
                </span>
              </div>
              <span className="text-xs text-slate-400 font-bold block">
                FACILITY: VOLKSRATH FORGE 02 · HEAVY PRESS AUTOMATION · 4000-TON CLASS
              </span>
            </div>
          </div>

          {/* Emergency Stop Button (E-STOP) */}
          <button
            onClick={handleEStop}
            className={`px-5 py-3 rounded-lg font-black text-xs uppercase tracking-widest border-4 border-black flex items-center gap-2 shadow-[0_6px_0px_#000] active:translate-y-1 active:shadow-none transition-all ${
              eStopActive
                ? "bg-emerald-500 text-black hover:bg-emerald-400"
                : "bg-red-600 text-white hover:bg-red-500 animate-pulse"
            }`}
          >
            <AlertOctagon className="w-5 h-5" />
            <span>{eStopActive ? "RESET HYDRAULIC FEED" : "EMERGENCY STOP (E-STOP)"}</span>
          </button>
        </header>

        {/* Industrial Pressure Dial & Telemetry Gauges */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-12"}`}>
          {/* Main Hydraulic Pressure Vessel (7 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-7"} p-6 sm:p-8 rounded-lg bg-[#282E33] border-4 border-[#3E454D] shadow-lg space-y-6`}>
            <div className="flex justify-between items-center border-b-2 border-[#3E454D] pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                MANIFOLD HYDRAULIC PRESSURE
              </span>
              <span className="text-xs font-bold text-slate-400">PUMP MOTOR 3-PHASE</span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-4xl sm:text-6xl font-black text-white">
                  {psiPressure} <span className="text-xl text-[#F59E0B]">PSI</span>
                </div>
                <span className="text-xs text-slate-400">Operating Limit: 4,000 PSI Peak</span>
              </div>

              {/* Gauge Silhouette */}
              <div className="w-28 h-28 rounded-full border-4 border-[#3E454D] bg-[#1C2024] flex flex-col items-center justify-center shadow-inner relative">
                <Gauge className={`w-12 h-12 ${psiPressure > 0 ? "text-[#F59E0B]" : "text-slate-600"}`} />
                <span className="text-[10px] font-black text-white mt-1">
                  {psiPressure > 0 ? "NORMAL" : "ZERO"}
                </span>
              </div>
            </div>

            <div className="w-full bg-black h-4 border border-[#3E454D] rounded-xs overflow-hidden">
              <div
                style={{ width: `${(psiPressure / 4000) * 100}%` }}
                className={`h-full transition-all duration-500 ${
                  psiPressure > 3500 ? "bg-red-500" : "bg-emerald-500"
                }`}
              />
            </div>
          </div>

          {/* Secondary Telemetry Indicators (5 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-5"} space-y-4`}>
            <div className="p-4 rounded-lg bg-[#282E33] border-2 border-[#3E454D] flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase">BEARING TEMPERATURE</span>
                <div className="text-2xl font-black text-white mt-0.5">{pumpTemp}°C</div>
              </div>
              <span className="text-xs font-bold text-emerald-400">NOMINAL</span>
            </div>

            <div className="p-4 rounded-lg bg-[#282E33] border-2 border-[#3E454D] flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase">STROKE VELOCITY</span>
                <div className="text-2xl font-black text-white mt-0.5">{eStopActive ? "0.0" : "18.4"} CM/S</div>
              </div>
              <span className="text-xs font-bold text-cyan-400">RAM #1</span>
            </div>

            <div className="p-4 rounded-lg bg-[#282E33] border-2 border-[#3E454D] flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase">ACCUMULATOR CHARGE</span>
                <div className="text-2xl font-black text-white mt-0.5">{eStopActive ? "0" : "98"}%</div>
              </div>
              <span className="text-xs font-bold text-[#F59E0B]">NITROGEN</span>
            </div>
          </div>
        </section>

        {/* 3 Industrial Safety Protocol Cards */}
        <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-5 rounded-lg bg-[#282E33] border border-[#3E454D] space-y-2">
            <span className="text-[10px] font-bold text-[#F59E0B] uppercase">OSHA STANDARD 1910</span>
            <h4 className="font-bold text-sm text-white">Lockout / Tagout</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Mechanical isolation valves and physical padlock lockout before any maintenance technician ingress.
            </p>
          </div>

          <div className="p-5 rounded-lg bg-[#282E33] border border-[#3E454D] space-y-2">
            <span className="text-[10px] font-bold text-[#F59E0B] uppercase">FAILSAFE SYSTEM</span>
            <h4 className="font-bold text-sm text-white">Dual Light Curtains</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Infrared optical beams trigger instant millisecond hydraulic dump if operator hand crosses shear line.
            </p>
          </div>

          <div className="p-5 rounded-lg bg-[#282E33] border border-[#3E454D] space-y-2">
            <span className="text-[10px] font-bold text-[#F59E0B] uppercase">LUBRICATION MATRIX</span>
            <h4 className="font-bold text-sm text-white">Automatic Grease Injection</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Continuous pressurized delivery of lithium-complex lubricant to bronze guide bushings every 120 cycles.
            </p>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="industrial" />
    </div>
  );
};
