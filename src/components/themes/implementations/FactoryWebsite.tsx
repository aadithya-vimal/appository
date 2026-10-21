"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Activity, Play, Pause, RotateCw, AlertCircle } from "lucide-react";

export const FactoryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [lineRunning, setLineRunning] = useState(true);

  return (
    <div className="relative min-h-screen w-full bg-[#12151A] text-[#DCE2EC] font-mono selection:bg-[#00E676] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#00E676] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // FACTORY
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-10">
        <header className="border-2 border-slate-700 bg-[#1A1F26] p-8 space-y-4 shadow-xl">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-700 pb-3">
            <div className="flex items-center gap-2">
              <span
                className={`w-3 h-3 rounded-full ${
                  lineRunning ? "bg-[#00E676] animate-ping" : "bg-amber-500"
                }`}
              />
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                LINE 04 // AUTOMATED POWERTRAIN CELL
              </span>
            </div>
            <button
              onClick={() => setLineRunning(!lineRunning)}
              className={`px-3 py-1 text-xs font-black uppercase rounded flex items-center gap-1 transition-colors ${
                lineRunning ? "bg-red-600 text-white hover:bg-red-500" : "bg-emerald-600 text-white hover:bg-emerald-500"
              }`}
            >
              {lineRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {lineRunning ? "HALT LINE" : "RESUME FEED"}
            </button>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Manufacturing Line
          </h1>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            Real-time PLC sensory telemetry, robotic 6-axis welding cell cycle rates, vision inspection rejection thresholds, and shift yield analysis.
          </p>
        </header>

        {/* Live production metrics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "14.8 SEC", label: "Takt Time", sub: "Target: 15.0s" },
            { metric: "1,842 PCS", label: "Shift Yield", sub: "99.4% Pass Rate" },
            { metric: "89.2%", label: "OEE Overall", sub: "World Class > 85%" },
            { metric: "0.02 MM", label: "Laser Gage Tol", sub: "Keyence In-Line" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#181D24] border border-slate-700 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-[#00E676]">{item.metric}</div>
              <div className="text-[10px] text-slate-400">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Robotic Workstations */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              station: "STATION 10",
              title: "Pick & Place Gantry",
              robot: "FANUC M-20iD/35",
              status: "NOMINAL",
            },
            {
              station: "STATION 20",
              title: "Laser Seam Welder",
              robot: "KUKA KR CYBERTECH",
              status: "NOMINAL",
            },
            {
              station: "STATION 30",
              title: "3D Profilometer Audit",
              robot: "Cognex In-Sight 3D",
              status: "AUDITING",
            },
          ].map((s, i) => (
            <div key={i} className="p-6 bg-[#181D24] border border-slate-700 space-y-2">
              <div className="flex justify-between text-[10px] font-bold">
                <span className="text-slate-400">{s.station}</span>
                <span className="text-[#00E676]">{s.status}</span>
              </div>
              <h3 className="text-base font-bold text-white uppercase">{s.title}</h3>
              <p className="text-xs text-slate-400 font-sans">{s.robot}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-4 flex flex-wrap justify-between text-xs text-slate-400 uppercase tracking-wider">
          <span>PLC CONTROLLER: SIEMENS S7-1500 PROFINET</span>
          <span>SHIFT SUPERVISOR: STATION LOGGED</span>
        </footer>
      </div>
    </div>
  );
};
