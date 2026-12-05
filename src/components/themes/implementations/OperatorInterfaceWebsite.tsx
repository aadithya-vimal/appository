"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { AlertOctagon, CheckCircle2, RefreshCw, Power } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const OperatorInterfaceWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [coolant, setCoolant] = useState(true);
  const [eStop, setEStop] = useState(false);

  return (
    <div className="relative min-h-screen w-full bg-[#16181D] text-[#E0E6ED] font-mono selection:bg-[#FF9100] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="operator-interface" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-8">
        {/* HMI Bezel Frame */}
        <div className="border-4 border-slate-700 rounded-2xl bg-[#20242C] p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="flex flex-wrap justify-between items-center gap-4 border-b-2 border-slate-700 pb-4">
            <div className="space-y-1">
              <div className="text-xs font-black uppercase tracking-wider text-slate-400">
                BECKHOFF CP3919-0000 // 19-INCH MULTI-TOUCH HMI
              </div>
              <h1 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
                CNC Operator Station
              </h1>
            </div>

            {/* Big physical style E-STOP */}
            <button
              onClick={() => setEStop(!eStop)}
              className={`px-5 py-3 rounded-xl font-black text-xs uppercase tracking-wider flex items-center gap-2 border-4 transition-all shadow-lg ${
                eStop
                  ? "bg-red-600 text-white border-red-400 animate-bounce"
                  : "bg-red-800 text-white/90 border-red-950 hover:bg-red-700"
              }`}
            >
              <AlertOctagon className="w-5 h-5" />
              {eStop ? "E-STOP TRIPPED!" : "E-STOP READY"}
            </button>
          </div>

          {/* Machine state banner */}
          <div
            className={`p-3 rounded-lg flex items-center justify-between text-xs font-black uppercase tracking-wider ${
              eStop
                ? "bg-red-900/80 text-red-200 border border-red-600"
                : "bg-emerald-950/80 text-emerald-300 border border-emerald-600"
            }`}
          >
            <span>STATUS: {eStop ? "EMERGENCY FEED HOLD ACTIVATED" : "PROGRAM RUNNING // N0428 G01 X142.50 Y-80.00"}</span>
            <span>FEED OVERRIDE: 100%</span>
          </div>

          {/* Large touch-friendly control grid */}
          <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
            {[
              { label: "SPINDLE", val: eStop ? "0 RPM" : "12,000 RPM", status: eStop ? "STOP" : "RUN" },
              { label: "FEED RATE", val: eStop ? "0 MM/MIN" : "2,400 MM/MIN", status: "F2400" },
              { label: "ACTIVE TOOL", val: "T08 ENDMILL", status: "Ø 12.00 MM" },
              { label: "PART COUNT", val: "148 / 200", status: "74% BATCH" },
            ].map((cell, i) => (
              <div key={i} className="p-4 rounded-xl bg-[#181B22] border-2 border-slate-700 space-y-1">
                <span className="text-[10px] text-slate-400 font-black">{cell.label}</span>
                <div className="text-xl font-black text-white">{cell.val}</div>
                <div className="text-[10px] text-amber-400 font-bold">{cell.status}</div>
              </div>
            ))}
          </div>

          {/* Big touch toggle buttons */}
          <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"} pt-2`}>
            <button
              onClick={() => setCoolant(!coolant)}
              className={`p-4 rounded-xl border-2 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${
                coolant ? "bg-cyan-950 border-cyan-500 text-cyan-300" : "bg-[#181B22] border-slate-700 text-slate-400"
              }`}
            >
              HIGH PRESSURE FLOOD COOLANT: {coolant ? "ON" : "OFF"}
            </button>
            <button className="p-4 rounded-xl border-2 border-slate-700 bg-[#181B22] text-slate-300 font-black text-xs uppercase tracking-wider hover:border-slate-500">
              CHIP CONVEYOR: FORWARD
            </button>
            <button className="p-4 rounded-xl border-2 border-slate-700 bg-[#181B22] text-slate-300 font-black text-xs uppercase tracking-wider hover:border-slate-500">
              TOOL CHANGER: HOME POSITION
            </button>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="operator-interface" />
    </div>
  );
};
