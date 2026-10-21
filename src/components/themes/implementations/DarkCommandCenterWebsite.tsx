"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Crosshair, Shield, Radio, Eye, MapPin } from "lucide-react";

export const DarkCommandCenterWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#030508] text-[#E0E7F0] font-mono selection:bg-[#F59E0B] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#F59E0B] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // DARK-COMMAND
        </a>
      )}

      {/* Subtle tactical grid backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(#F59E0B0F_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="border-2 border-amber-950/60 rounded-2xl bg-[#090D14] p-6 sm:p-8 space-y-3 shadow-2xl">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-3">
            <span className="text-xs text-[#F59E0B] font-bold uppercase tracking-widest flex items-center gap-2">
              <Crosshair className="w-4 h-4 text-[#F59E0B]" /> STRATEGIC COMMAND BUNKER // DEFCON 3
            </span>
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
              SATELLITE DOWNLINK: GEO-SYNCHRONOUS 4
            </div>
          </div>

          <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-white">
            Dark Command Center
          </h1>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            Multi-domain situational awareness, electro-optical space situational tracking, ballistic missile early warning radar, and secure tactical datalink integration.
          </p>
        </header>

        {/* Tactical status telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "14 TRACKS", label: "Airborne Targets", sub: "IFF Interrogated" },
            { metric: "0.42 SEC", label: "Phased Array Sweep", sub: "S-Band 360° Radar" },
            { metric: "LINK 16", label: "Datalink Mesh", sub: "Crypto Key: Valid" },
            { metric: "100%", label: "EMP Shielded", sub: "Faraday Cage Enclosure" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-xl bg-[#090D14] border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-[#F59E0B]">{item.metric}</div>
              <div className="text-[10px] text-slate-500">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Operational surveillance quadrants */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              quad: "QUADRANT NORTH",
              title: "Over-The-Horizon Radar",
              desc: "Ionospheric bounce detection monitoring sub-orbital hypersonic glide trajectory anomalies.",
            },
            {
              quad: "QUADRANT EAST",
              title: "Passive Sonar Array",
              desc: "Deep-ocean hydrophone arrays detecting low-frequency cavitation acoustic signatures.",
            },
            {
              quad: "QUADRANT SPACE",
              title: "Space Domain Awareness",
              desc: "Optical telescope tracking orbital debris and uncatalogued rendezvous proximity maneuvers.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-xl bg-[#090D14] border border-slate-800 space-y-2">
              <span className="text-[10px] text-amber-400 font-bold uppercase">{card.quad}</span>
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-4 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>COMMAND WATCH OFFICER: ON STATION</span>
          <span>FACILITY STATUS: CONTINUOUS OPERATIONS (COOP)</span>
        </footer>
      </div>
    </div>
  );
};
