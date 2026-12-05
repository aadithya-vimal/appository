"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  ShieldAlert, 
  Radio, 
  AlertTriangle, 
  Users, 
  Truck, 
  Flame, 
  Wind, 
  PhoneCall, 
  CheckCircle,
  MapPin
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CommandCenterProps {
  isStandalone?: boolean;
}

export const GlobalEmergencyOperationsCommandCenterWebsite: React.FC<CommandCenterProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [threatLevel, setThreatLevel] = useState<"ALPHA" | "BRAVO" | "CHARLIE">("BRAVO");
  const [activeIncident, setActiveIncident] = useState(0);

  const incidents = [
    {
      id: "INC-881",
      name: "Category 4 Cyclone Boreas",
      location: "Gulf Coast Sector 4",
      severity: "CRITICAL",
      unitsDispatched: 142,
      evacuationRate: "88% Complied",
      desc: "Sustained winds 140 mph with storm surge telemetry reaching +14ft. Emergency shelters at 94% capacity.",
      status: "ACTIVE RESPONSE"
    },
    {
      id: "INC-882",
      name: "Cascade Ridge Wildfire Outbreak",
      location: "Northern Forestry District",
      severity: "ELEVATED",
      unitsDispatched: 64,
      evacuationRate: "100% Contained",
      desc: "Aerial retardant drops ongoing across 4,200 acres. Zero civilian casualties reported.",
      status: "CONTAINED"
    }
  ];

  return (
    <div className={`relative min-h-screen bg-[#110e0e] text-red-100 font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="command-center" isStandalone={isStandalone} />
      <div id="hero">
      {/* Command Center Masthead */}
      <header className="border-b-2 border-red-700/60 bg-[#1c1212] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 bg-red-600 text-white font-black flex items-center justify-center rounded animate-pulse">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-black tracking-widest uppercase text-white">
              NATIONAL EMERGENCY COMMAND CENTER (EOC)
            </h1>
            <p className="text-[10px] text-red-400">MULTI-AGENCY CRISIS TELEMETRY &amp; DISPATCH DIRECTORY</p>
          </div>
        </div>

        {/* Threat Level Indicator */}
        <div className="flex items-center space-x-2">
          <span className="text-[10px] text-red-400 font-bold uppercase">THREAT LEVEL:</span>
          {(["ALPHA", "BRAVO", "CHARLIE"] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setThreatLevel(lvl)}
              className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                threatLevel === lvl
                  ? "bg-red-600 text-white shadow-[0_0_12px_rgba(239,68,68,0.5)]"
                  : "bg-red-950/40 text-red-400 border border-red-900"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </header>

      {/* Main Crisis Dashboard */}
      <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Active Incident Showcase */}
        <section className="border-2 border-red-700/50 bg-[#1e1313] p-6 rounded-xl space-y-6 shadow-2xl">
          <div className="flex justify-between items-start border-b border-red-800/60 pb-4">
            <div>
              <span className="text-xs font-bold text-red-400 bg-red-950 px-2 py-0.5 rounded border border-red-800">
                INCIDENT PRIORITY 01 // {incidents[activeIncident].id}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">
                {incidents[activeIncident].name}
              </h2>
              <div className="flex items-center space-x-2 text-xs text-red-300 mt-1">
                <MapPin className="w-3.5 h-3.5 text-red-400" />
                <span>{incidents[activeIncident].location}</span>
              </div>
            </div>

            <div className="text-right">
              <span className="px-3 py-1 bg-red-600 text-white font-bold text-xs rounded uppercase">
                {incidents[activeIncident].status}
              </span>
            </div>
          </div>

          <p className="text-sm text-red-200 leading-relaxed font-sans">
            {incidents[activeIncident].desc}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
            <div className="p-3 bg-red-950/60 border border-red-800 rounded">
              <span className="text-[10px] text-red-400">UNITS DEPLOYED</span>
              <div className="text-xl font-bold text-white mt-0.5">{incidents[activeIncident].unitsDispatched}</div>
            </div>
            <div className="p-3 bg-red-950/60 border border-red-800 rounded">
              <span className="text-[10px] text-red-400">EVACUATION RATE</span>
              <div className="text-xl font-bold text-emerald-400 mt-0.5">{incidents[activeIncident].evacuationRate}</div>
            </div>
            <div className="p-3 bg-red-950/60 border border-red-800 rounded">
              <span className="text-[10px] text-red-400">SEVERITY LEVEL</span>
              <div className="text-xl font-bold text-red-400 mt-0.5">{incidents[activeIncident].severity}</div>
            </div>
            <div className="p-3 bg-red-950/60 border border-red-800 rounded">
              <span className="text-[10px] text-red-400">COMMS FREQUENCY</span>
              <div className="text-xl font-bold text-cyan-400 mt-0.5">154.280 MHz</div>
            </div>
          </div>
        </section>

        {/* Multi-Incident Switcher */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {incidents.map((inc, idx) => (
            <div
              key={inc.id}
              onClick={() => setActiveIncident(idx)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                activeIncident === idx
                  ? "bg-[#251616] border-red-500 shadow-lg"
                  : "bg-[#180f0f] border-red-900/60 hover:border-red-700"
              }`}
            >
              <div className="flex justify-between items-center text-xs text-red-400 mb-1">
                <span>{inc.id}</span>
                <span className="text-white font-bold">{inc.severity}</span>
              </div>
              <h4 className="text-base font-bold text-white">{inc.name}</h4>
              <p className="text-xs text-red-300 mt-1">{inc.location}</p>
            </div>
          ))}
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="command-center" footerNote={"© 2026 GLOBAL EMERGENCY OPERATIONS CENTER // INTEGRATED PUBLIC ALERT & WARNING"} />
    </div>
  );
};
