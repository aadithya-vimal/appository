"use client";

import React, { useState, useEffect } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { HeartPulse, Activity, Thermometer, ShieldAlert, Check } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ClinicalDashboardWebsiteProps {
  isStandalone?: boolean;
}

export const ClinicalDashboardWebsite: React.FC<ClinicalDashboardWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [pulse, setPulse] = useState(72);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(prev => 70 + Math.floor(Math.random() * 5));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#050C16] text-[#E0F2FE] font-mono selection:bg-[#00E5FF] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="clinical-dashboard" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">

      <div className="max-w-4xl mx-auto space-y-6">
        <header className="p-6 rounded-2xl bg-[#09182B] border-2 border-[#0284C7] space-y-2 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#38BDF8]">
            <span>ICU MULTI-PARAMETER PATIENT MONITOR · BED 04</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              STATUS: STABLE
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black uppercase text-white">
            Critical Care Telemetry
          </h1>
          <p className="text-xs text-sky-200">
            Continuous 12-lead electrocardiography, arterial catheter blood pressure, and capnography.
          </p>
        </header>

        {/* ICU Vitals Grid */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          <div className="p-5 rounded-xl bg-black border border-emerald-500/50 space-y-1">
            <span className="text-[10px] text-emerald-400 uppercase font-bold">HEART RATE</span>
            <div className="text-3xl font-bold text-emerald-400">{pulse} BPM</div>
            <span className="text-[9px] text-neutral-400">SINUS RHYTHM</span>
          </div>
          <div className="p-5 rounded-xl bg-black border border-[#00E5FF]/50 space-y-1">
            <span className="text-[10px] text-[#00E5FF] uppercase font-bold">SpO2 PULSE OX</span>
            <div className="text-3xl font-bold text-[#00E5FF]">99%</div>
            <span className="text-[9px] text-neutral-400">PLETH WAVEFORM</span>
          </div>
          <div className="p-5 rounded-xl bg-black border border-red-500/50 space-y-1">
            <span className="text-[10px] text-red-400 uppercase font-bold">NIBP ART</span>
            <div className="text-3xl font-bold text-red-400">118/78</div>
            <span className="text-[9px] text-neutral-400">MAP: 91 MMHG</span>
          </div>
          <div className="p-5 rounded-xl bg-black border border-amber-500/50 space-y-1">
            <span className="text-[10px] text-amber-400 uppercase font-bold">CORE TEMP</span>
            <div className="text-3xl font-bold text-amber-400">36.8°C</div>
            <span className="text-[9px] text-neutral-400">NORMOTHERMIC</span>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="clinical-dashboard" />
    </div>
  );
};
