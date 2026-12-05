"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Gauge, Activity, AlertTriangle, Cpu, Sliders, Zap, RefreshCw, Power } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const IndustrialSCADAMachineTelemetryInterfaceWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [turbineSpeed, setTurbineSpeed] = useState(3600);
  const [hydraulicsPressure, setHydraulicsPressure] = useState(240);

  return (
    <div className={`relative min-h-screen bg-[#121417] text-[#E0E2E5] font-mono selection:bg-[#F59E0B] selection:text-black ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="machine-interface" isStandalone={isStandalone} />
      <div id="hero">
      {/* SCADA Industrial Bar */}
      <header className="border-b-2 border-[#2A2E35] bg-[#1A1D23] px-6 py-4 flex flex-wrap gap-2 justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#F59E0B] flex items-center justify-center text-black font-black">
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-widest uppercase">SCADA &bull; TURBINE CONTROL SYSTEM</h1>
            <p className="text-[10px] text-[#F59E0B]">PLC MODBUS TCP/IP &bull; SIL-3 CERTIFIED</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-3 py-1 rounded">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> TELEMETRY ONLINE
        </div>
      </header>

      {/* Main Gauges Grid */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#1A1D23] border-2 border-[#2A2E35] p-5 rounded-lg space-y-3">
            <span className="text-xs text-slate-400 block uppercase">Main Gas Turbine RPM</span>
            <div className="text-4xl font-black text-white">{turbineSpeed} RPM</div>
            <div className="flex justify-between items-center text-xs text-slate-400 pt-2 border-t border-[#2A2E35]">
              <span>Nominal: 3,600 RPM</span>
              <span className="text-emerald-400 font-bold">STABLE 60.0 Hz</span>
            </div>
          </div>

          <div className="bg-[#1A1D23] border-2 border-[#2A2E35] p-5 rounded-lg space-y-3">
            <span className="text-xs text-slate-400 block uppercase">Hydraulic Line Pressure</span>
            <div className="text-4xl font-black text-[#F59E0B]">{hydraulicsPressure} BAR</div>
            <div className="flex justify-between items-center text-xs text-slate-400 pt-2 border-t border-[#2A2E35]">
              <span>Safe Range: 180-260</span>
              <span className="text-emerald-400 font-bold">NORMAL</span>
            </div>
          </div>

          <div className="bg-[#1A1D23] border-2 border-[#2A2E35] p-5 rounded-lg space-y-3">
            <span className="text-xs text-slate-400 block uppercase">Bearing Core Temperature</span>
            <div className="text-4xl font-black text-white">74.2 °C</div>
            <div className="flex justify-between items-center text-xs text-slate-400 pt-2 border-t border-[#2A2E35]">
              <span>Trip Limit: 110 °C</span>
              <span className="text-emerald-400 font-bold">COOLING OK</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="machine-interface" footerNote={"© 2026 Industrial Automation Telemetry Systems · IEC 61131-3 Standard"} />
    </div>
  );
};

export default IndustrialSCADAMachineTelemetryInterfaceWebsite;
