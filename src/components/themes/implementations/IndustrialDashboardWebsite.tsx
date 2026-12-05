"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Activity, BarChart2, TrendingUp, AlertTriangle, Cpu } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const IndustrialDashboardWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0B0F19] text-[#E2E8F0] font-sans selection:bg-[#38BDF8] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="industrial-dashboard" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border border-slate-800 rounded-2xl bg-[#111827] p-6 sm:p-8 space-y-3">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-3">
            <span className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider font-bold">
              IIOT TELEMETRY HUB // PLANT FACILITY 08
            </span>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              1,420 ACTIVE MQTT SENSORS
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Industrial Operations Hub
          </h1>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            Predictive motor bearing vibration frequency, steam boiler thermal efficiency curves, automated valve manifold states, and compressed air CFM leaks.
          </p>
        </header>

        {/* Live Sparkline Style Metric Cards */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "184.2 PSI", label: "Header Steam", delta: "+2.1% Normal", ok: true },
            { metric: "1.24 mm/s", label: "Turbine RMS Vib", delta: "ISO Class A", ok: true },
            { metric: "94.8% Eff", label: "Economizer Heat", delta: "+0.4% Peak", ok: true },
            { metric: "482 CFM", label: "Air Consumption", delta: "Warning Trend", ok: false },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-5 rounded-xl border space-y-1.5 ${
                item.ok ? "bg-[#111827] border-slate-800" : "bg-amber-950/20 border-amber-500/40"
              }`}
            >
              <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div
                className={`text-[10px] font-mono font-bold ${
                  item.ok ? "text-emerald-400" : "text-amber-400"
                }`}
              >
                {item.delta}
              </div>
            </div>
          ))}
        </div>

        {/* High-density status table */}
        <div className="border border-slate-800 rounded-xl bg-[#111827] p-6 space-y-4">
          <div className="flex justify-between items-center text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
            <span>EQUIPMENT ASSET</span>
            <span>TAG ID</span>
            <span>OPERATING STATE</span>
            <span>LAST TELEMETRY</span>
          </div>

          {[
            { asset: "Primary Chiller Compressor", tag: "CH-01A", state: "RUNNING (100%)", time: "1.2s ago" },
            { asset: "Cooling Tower Fan VFD", tag: "CTF-03", state: "MODULATING 42Hz", time: "0.8s ago" },
            { asset: "Deaerator Feed Pump", tag: "BFP-02", state: "STANDBY READY", time: "3.4s ago" },
            { asset: "Air Separator Valve", tag: "XV-408", state: "CLOSED INTERLOCK", time: "12s ago" },
          ].map((row, i) => (
            <div
              key={i}
              className="flex justify-between items-center text-xs border-b border-slate-800/60 pb-2 font-mono"
            >
              <span className="font-bold text-white">{row.asset}</span>
              <span className="text-slate-400">{row.tag}</span>
              <span className="text-emerald-400 font-bold">{row.state}</span>
              <span className="text-slate-500 text-[11px]">{row.time}</span>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="industrial-dashboard" />
    </div>
  );
};
