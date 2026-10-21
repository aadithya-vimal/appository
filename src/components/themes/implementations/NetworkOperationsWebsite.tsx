"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Globe, Radio, ShieldCheck, Activity, Server } from "lucide-react";

export const NetworkOperationsWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#050811] text-[#E0E8F5] font-mono selection:bg-[#00F5FF] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#00F5FF] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // NOC-COMMAND
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border border-slate-800 rounded-2xl bg-[#0B1020] p-6 sm:p-8 space-y-3 shadow-xl">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-3">
            <span className="text-xs text-[#00F5FF] font-bold uppercase tracking-widest flex items-center gap-2">
              <Globe className="w-4 h-4" /> GLOBAL TIER-1 BACKBONE NOC // AS-8920
            </span>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              BGP SESSIONS: 842 ACTIVE · ZERO FLAPS
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
            Network Operations Center
          </h1>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            Coherent DWDM optical wavelength transport, automated BGP route reflection peering, multi-terabit edge DDoS scrubbing, and transatlantic subsea cable latency graphs.
          </p>
        </header>

        {/* Global Backbone KPIs */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "142.8 Tbps", label: "Peak Aggregate Load", sub: "Global Transit Edge" },
            { metric: "62.4 ms", label: "Transatlantic RTT", sub: "London ⇄ New York" },
            { metric: "0.0001%", label: "Optical Bit Error", sub: "Forward Error Corrected" },
            { metric: "4.8 Tbps", label: "DDoS Scrub Capacity", sub: "Inline Anycast Nodes" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-xl bg-[#0B1020] border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-[#00F5FF]">{item.metric}</div>
              <div className="text-[10px] text-slate-400">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Subsea cable route monitoring */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              cable: "CABLE SYSTEM ALPHA",
              route: "Bude (UK) ⇄ Halifax (CA)",
              latency: "61.2 ms",
              status: "OPTIMAL",
              desc: "16 fiber pairs with optical erbium-doped fiber amplifiers (EDFA) spaced every 65 km.",
            },
            {
              cable: "CABLE SYSTEM BETA",
              route: "Marseille (FR) ⇄ Mumbai (IN)",
              latency: "94.8 ms",
              status: "OPTIMAL",
              desc: "Submarine branch through Suez trench; dual optical ROADM add-drop wavelength multiplexing.",
            },
            {
              cable: "CABLE SYSTEM GAMMA",
              route: "Tokyo (JP) ⇄ Los Angeles (US)",
              latency: "108.4 ms",
              status: "RE-ROUTED",
              desc: "Seismic sensor alert near Kuril Trench; traffic shifted to southern Pacific transponder.",
            },
          ].map((cable, i) => (
            <div key={i} className="p-6 rounded-xl bg-[#0B1020] border border-slate-800 space-y-2">
              <div className="flex justify-between text-[10px] font-bold">
                <span className="text-slate-400">{cable.cable}</span>
                <span
                  className={cable.status === "OPTIMAL" ? "text-emerald-400" : "text-amber-400"}
                >
                  {cable.status}
                </span>
              </div>
              <h3 className="text-base font-bold text-white uppercase">{cable.route}</h3>
              <div className="text-xs text-[#00F5FF] font-bold">RTT: {cable.latency}</div>
              <p className="text-xs text-slate-400 leading-relaxed pt-1">{cable.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-4 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>ROUTING POLICY: RPKI ROA VALIDATED</span>
          <span>NOC DUTY ENGINEER: LOGGED ON WATCH</span>
        </footer>
      </div>
    </div>
  );
};
