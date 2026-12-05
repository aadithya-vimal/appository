"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Zap, 
  Activity, 
  Sliders, 
  ShieldAlert, 
  Power, 
  RotateCcw, 
  Cpu, 
  Gauge,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ControlPanelProps {
  isStandalone?: boolean;
}

export const IndustrialSubstationScadaControlPanelWebsite: React.FC<ControlPanelProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [breaker1, setBreaker1] = useState(true);
  const [breaker2, setBreaker2] = useState(true);
  const [gridFrequency, setGridFrequency] = useState(59.98);
  const [busVoltage, setBusVoltage] = useState(230.4);
  const [alarmSilenced, setAlarmSilenced] = useState(true);

  const transformers = [
    { id: "XFRM-01", rating: "500 MVA", load: "74%", temp: "68°C", oilLevel: "NORMAL" },
    { id: "XFRM-02", rating: "500 MVA", load: "62%", temp: "61°C", oilLevel: "NORMAL" }
  ];

  return (
    <div className={`relative min-h-screen bg-[#121820] text-slate-200 font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="control-panel" isStandalone={isStandalone} />
      <div id="hero">
      {/* SCADA Top Bar */}
      <header className="border-b-2 border-slate-700 bg-[#1c2430] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 bg-amber-500 text-black font-black flex items-center justify-center rounded">
            ⚡
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wider uppercase text-white">
              SUBSTATION SCADA // 500KV MAIN BUSBAR
            </h1>
            <p className="text-[10px] text-slate-400">IEC 61850 AUTOMATION &amp; TELEMETRY CONTROLLER</p>
          </div>
        </div>

        {/* Master Bus Health */}
        <div className="flex items-center space-x-6 text-xs bg-slate-900 border border-slate-700 px-4 py-1.5 rounded">
          <div>FREQ: <strong className="text-emerald-400">{gridFrequency} Hz</strong></div>
          <span className="text-slate-600">|</span>
          <div>BUS VOLTAGE: <strong className="text-cyan-400">{busVoltage} kV</strong></div>
          <span className="text-slate-600">|</span>
          <div className="flex items-center space-x-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-300 font-bold">GRID SYNC: LOCKED</span>
          </div>
        </div>
      </header>

      {/* Main Single-Line Diagram & Control Board */}
      <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Single-Line Diagram Box */}
        <section className="border-2 border-slate-700 bg-[#18202c] p-6 rounded-xl space-y-6 shadow-xl">
          <div className="flex justify-between items-center border-b border-slate-700 pb-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center space-x-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>500KV INTERTIE SINGLE-LINE BUS TOPOLOGY</span>
            </h2>
            <span className="text-xs text-slate-400">STATUS: ENERGIZED</span>
          </div>

          {/* Interactive Busbar Graphics */}
          <div className="p-6 bg-[#0e141c] border border-slate-800 rounded-lg flex flex-col md:flex-row justify-around items-center gap-6">
            {/* Feeder 1 */}
            <div className="text-center space-y-3">
              <span className="text-xs font-bold text-slate-300">FEEDER BAY 01</span>
              <div className="p-4 bg-slate-900 border border-slate-700 rounded-lg space-y-2">
                <div className={`text-xs font-bold px-3 py-1 rounded ${breaker1 ? "bg-emerald-950 text-emerald-400 border border-emerald-700" : "bg-red-950 text-red-400 border border-red-700"}`}>
                  CB-501: {breaker1 ? "CLOSED (ON)" : "OPEN (TRIPPED)"}
                </div>
                <button
                  onClick={() => setBreaker1(!breaker1)}
                  className={`w-full py-2 rounded text-xs font-bold uppercase flex items-center justify-center space-x-1 transition-all ${
                    breaker1 ? "bg-red-600 hover:bg-red-500 text-white" : "bg-emerald-600 hover:bg-emerald-500 text-white"
                  }`}
                >
                  <Power className="w-3.5 h-3.5" />
                  <span>{breaker1 ? "TRIP BREAKER" : "CLOSE BREAKER"}</span>
                </button>
              </div>
            </div>

            {/* Tie Busbar Graphic Line */}
            <div className="flex flex-col items-center">
              <div className="h-12 w-1 bg-amber-400" />
              <div className="px-4 py-1 bg-amber-500 text-black font-black text-xs rounded">
                MAIN TIE BUS (500 kV)
              </div>
              <div className="h-12 w-1 bg-amber-400" />
            </div>

            {/* Feeder 2 */}
            <div className="text-center space-y-3">
              <span className="text-xs font-bold text-slate-300">FEEDER BAY 02</span>
              <div className="p-4 bg-slate-900 border border-slate-700 rounded-lg space-y-2">
                <div className={`text-xs font-bold px-3 py-1 rounded ${breaker2 ? "bg-emerald-950 text-emerald-400 border border-emerald-700" : "bg-red-950 text-red-400 border border-red-700"}`}>
                  CB-502: {breaker2 ? "CLOSED (ON)" : "OPEN (TRIPPED)"}
                </div>
                <button
                  onClick={() => setBreaker2(!breaker2)}
                  className={`w-full py-2 rounded text-xs font-bold uppercase flex items-center justify-center space-x-1 transition-all ${
                    breaker2 ? "bg-red-600 hover:bg-red-500 text-white" : "bg-emerald-600 hover:bg-emerald-500 text-white"
                  }`}
                >
                  <Power className="w-3.5 h-3.5" />
                  <span>{breaker2 ? "TRIP BREAKER" : "CLOSE BREAKER"}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Transformer Telemetry Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {transformers.map((xfrm) => (
            <div key={xfrm.id} className="border border-slate-700 bg-[#18202c] p-5 rounded-xl space-y-3">
              <div className="flex justify-between items-center border-b border-slate-700 pb-2">
                <span className="text-xs font-bold text-cyan-400">{xfrm.id} ({xfrm.rating})</span>
                <span className="text-[10px] text-emerald-400 font-bold">TELEMETRY OK</span>
              </div>
              <div className={`grid gap-2 text-xs text-center pt-2 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
                <div className="p-2 bg-slate-900 rounded">
                  <div className="text-[9px] text-slate-400">LOAD</div>
                  <div className="text-white font-bold text-sm mt-0.5">{xfrm.load}</div>
                </div>
                <div className="p-2 bg-slate-900 rounded">
                  <div className="text-[9px] text-slate-400">CORE TEMP</div>
                  <div className="text-amber-400 font-bold text-sm mt-0.5">{xfrm.temp}</div>
                </div>
                <div className="p-2 bg-slate-900 rounded">
                  <div className="text-[9px] text-slate-400">OIL LEVEL</div>
                  <div className="text-emerald-400 font-bold text-sm mt-0.5">{xfrm.oilLevel}</div>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="control-panel" footerNote={"© 2026 SUBSTATION AUTOMATION SUITE // HIGH VOLTAGE UTILITY CONTROL"} />
    </div>
  );
};
