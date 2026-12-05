"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Gauge, 
  Compass, 
  Activity, 
  Sliders, 
  Plane, 
  RotateCw, 
  ShieldCheck,
  Radio,
  Layers
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface InstrumentPanelProps {
  isStandalone?: boolean;
}

export const AerospaceAvionicsInstrumentPanelWebsite: React.FC<InstrumentPanelProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [airspeed, setAirspeed] = useState(280);
  const [altitude, setAltitude] = useState(36000);
  const [n1Engine1, setN1Engine1] = useState(88.4);
  const [n1Engine2, setN1Engine2] = useState(88.4);
  const [autopilotEngaged, setAutopilotEngaged] = useState(true);

  return (
    <div className={`relative min-h-screen bg-[#06080d] text-slate-100 font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="instrument-panel" isStandalone={isStandalone} />
      <div id="hero">
      {/* Flight Deck Header */}
      <header className="border-b border-slate-800 bg-[#0d121c] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <Plane className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wider uppercase text-white">
              INTEGRATED FLIGHT DECK (EICAS &amp; PFD)
            </h1>
            <p className="text-[10px] text-slate-400">B787 / A350 DUAL PRIMARY AVIONICS GLASS DISPLAY</p>
          </div>
        </div>

        {/* Autopilot Mode */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setAutopilotEngaged(!autopilotEngaged)}
            className={`px-4 py-1.5 rounded font-bold text-xs uppercase tracking-wider transition-all ${
              autopilotEngaged ? "bg-emerald-500 text-black shadow-lg shadow-emerald-500/20" : "bg-slate-800 text-slate-400 border border-slate-700"
            }`}
          >
            A/P 1: {autopilotEngaged ? "ENGAGED (LNAV/VNAV)" : "OFF"}
          </button>
        </div>
      </header>

      {/* Main Glass Cockpit Displays */}
      <main className="max-w-6xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Primary Flight Display (PFD) */}
        <section className="border-2 border-slate-700 bg-[#0c1018] p-6 rounded-xl space-y-6 shadow-2xl">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3 text-xs text-slate-400">
            <span className="font-bold text-white uppercase">PRIMARY FLIGHT DISPLAY (PFD)</span>
            <span className="text-emerald-400">FD ACTIVE</span>
          </div>

          {/* Artificial Horizon Instrument Graphic */}
          <div className="relative h-64 bg-slate-900 rounded-lg overflow-hidden border border-slate-700 flex items-center justify-center">
            {/* Sky (Blue) and Ground (Brown) Dividers */}
            <div className="absolute inset-0 bg-gradient-to-b from-sky-900 via-sky-800 to-amber-950/90" />

            {/* Zero Pitch Reference Line */}
            <div className="absolute w-full border-t-2 border-white/60" />
            <div className="z-10 w-24 border-t-4 border-amber-400" />
            <div className="z-10 h-6 w-6 border-2 border-amber-400 rounded-full" />

            {/* Airspeed Tape (Left) */}
            <div className="absolute left-2 top-4 bottom-4 w-16 bg-black/80 border border-slate-700 rounded p-1 flex flex-col justify-between text-center text-xs">
              <span className="text-slate-500">{airspeed + 20}</span>
              <div className="bg-magenta-600 font-bold text-white py-1 rounded">
                {airspeed} KT
              </div>
              <span className="text-slate-500">{airspeed - 20}</span>
            </div>

            {/* Altitude Tape (Right) */}
            <div className="absolute right-2 top-4 bottom-4 w-20 bg-black/80 border border-slate-700 rounded p-1 flex flex-col justify-between text-center text-xs">
              <span className="text-slate-500">{altitude + 200}</span>
              <div className="bg-emerald-600 font-bold text-white py-1 rounded">
                {altitude} FT
              </div>
              <span className="text-slate-500">{altitude - 200}</span>
            </div>
          </div>

          {/* Airspeed & Altitude Sliders */}
          <div className={`grid gap-4 text-xs font-mono ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>INDICATED AIRSPEED:</span>
                <span className="text-cyan-400 font-bold">{airspeed} KTS</span>
              </div>
              <input
                type="range"
                min="120"
                max="360"
                value={airspeed}
                onChange={(e) => setAirspeed(Number(e.target.value))}
                className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded cursor-pointer"
              />
            </div>
            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>BAROMETRIC ALTITUDE:</span>
                <span className="text-emerald-400 font-bold">{altitude} FT</span>
              </div>
              <input
                type="range"
                min="0"
                max="45000"
                step="500"
                value={altitude}
                onChange={(e) => setAltitude(Number(e.target.value))}
                className="w-full accent-emerald-400 bg-slate-800 h-1.5 rounded cursor-pointer"
              />
            </div>
          </div>
        </section>

        {/* Right: Engine Indicating & Crew Alerting (EICAS) */}
        <section className="border-2 border-slate-700 bg-[#0c1018] p-6 rounded-xl space-y-6 shadow-2xl">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3 text-xs text-slate-400">
            <span className="font-bold text-white uppercase">EICAS ENGINE TELEMETRY</span>
            <span className="text-cyan-400">GEnx-1B TURBOFANS</span>
          </div>

          {/* Engine N1 Dials Simulation */}
          <div className={`grid gap-4 p-4 bg-slate-900/60 rounded-lg border border-slate-800 text-center ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
            {/* Engine 1 */}
            <div className="space-y-2">
              <span className="text-xs text-slate-400 font-bold">ENGINE 1 (LEFT)</span>
              <div className="p-4 bg-black rounded-lg border border-slate-700">
                <div className="text-[10px] text-slate-500">N1 SPEED</div>
                <div className="text-2xl font-black text-emerald-400">{n1Engine1}%</div>
                <div className="text-[10px] text-slate-400 mt-1">EGT: 642°C</div>
              </div>
            </div>

            {/* Engine 2 */}
            <div className="space-y-2">
              <span className="text-xs text-slate-400 font-bold">ENGINE 2 (RIGHT)</span>
              <div className="p-4 bg-black rounded-lg border border-slate-700">
                <div className="text-[10px] text-slate-500">N1 SPEED</div>
                <div className="text-2xl font-black text-emerald-400">{n1Engine2}%</div>
                <div className="text-[10px] text-slate-400 mt-1">EGT: 645°C</div>
              </div>
            </div>
          </div>

          {/* Fuel & Hydraulic Quantities */}
          <div className={`grid gap-2 text-xs text-center font-mono ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            <div className="p-2.5 bg-slate-900 rounded border border-slate-800">
              <div className="text-[9px] text-slate-400">TOTAL FUEL</div>
              <div className="text-white font-bold mt-0.5">48,200 KG</div>
            </div>
            <div className="p-2.5 bg-slate-900 rounded border border-slate-800">
              <div className="text-[9px] text-slate-400">HYD PRESSURE</div>
              <div className="text-cyan-400 font-bold mt-0.5">3,000 PSI</div>
            </div>
            <div className="p-2.5 bg-slate-900 rounded border border-slate-800">
              <div className="text-[9px] text-slate-400">CABIN ALT</div>
              <div className="text-emerald-400 font-bold mt-0.5">5,800 FT</div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="instrument-panel" footerNote={"© 2026 COMMERCIAL AVIONICS ARCHITECTURE // ARINC 661 AVIONICS STANDARD"} />
    </div>
  );
};
