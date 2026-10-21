"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Activity, Zap, Droplets, Radio, Shield } from "lucide-react";

export const InfrastructureWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0E131B] text-[#DCE6F1] font-mono selection:bg-[#00B4D8] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#00B4D8] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // INFRASTRUCTURE
        </a>
      )}

      {/* Grid schematic background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00B4D80A_1px,transparent_1px),linear-gradient(to_bottom,#00B4D80A_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#00B4D8]/30 bg-[#141C28] p-8 space-y-4 shadow-xl">
          <div className="flex justify-between items-center text-[10px] text-[#00B4D8] uppercase tracking-widest border-b border-[#00B4D8]/20 pb-3 font-bold">
            <span>METROPOLITAN INFRASTRUCTURE COMMAND // SECTOR WEST</span>
            <span>GRID NODE: 400KV SUPERGRID INTERTIE</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Critical Infrastructure
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Supervisory control and data acquisition (SCADA) telemetry for regional power distribution, potable aqueduct throughput, and seismic bridge dampeners.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { label: "Substation Load", val: "1.42 GW", sub: "49.98 Hz Frequency" },
            { label: "Aqueduct Flow", val: "380 MGD", sub: "Gravity Siphon Active" },
            { label: "Bridge Harmonic", val: "0.04 mm/s²", sub: "Tuned Mass Dampers OK" },
            { label: "Subsea Gas Line", val: "148 BAR", sub: "Acoustic Leak Check: 0" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#141C28] border border-[#00B4D8]/20 space-y-1">
              <span className="text-[10px] text-[#00B4D8] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.val}</div>
              <div className="text-[10px] text-slate-400">{item.sub}</div>
            </div>
          ))}
        </div>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "HVDC Converter Station",
              spec: "±525 kV VSC Bi-pole",
              desc: "Modular multilevel converters transmitting renewable offshore wind power over 240km subsea XLPE cabling.",
            },
            {
              title: "Ozone Contact Chambers",
              spec: "84,000 m³/hr Capacity",
              desc: "Advanced multi-barrier municipal water disinfection eliminating endocrine disruptors and micro-pollutants.",
            },
            {
              title: "Seismic Base Isolation",
              spec: "Lead-Rubber Bearings",
              desc: "Elastomeric elastomeric bearing pods decouples viaduct piers from ground accelerations up to 1.8G.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#141C28] border border-slate-700 space-y-2">
              <div className="text-[10px] text-[#00B4D8] font-bold uppercase">{card.spec}</div>
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-4 flex flex-wrap justify-between text-xs text-slate-400 uppercase tracking-widest">
          <span>SCADA FAILOVER: REDUNDANT HOT-STANDBY SITES</span>
          <span>CYBER ENCLAVE: IEC 62443 COMPLIANT</span>
        </footer>
      </div>
    </div>
  );
};
