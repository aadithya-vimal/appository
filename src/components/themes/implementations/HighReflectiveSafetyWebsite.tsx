"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Shield, Sparkles, AlertTriangle, Sun } from "lucide-react";

export const HighReflectiveSafetyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080B10] text-[#FFFFFF] font-mono selection:bg-[#CCFF00] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#CCFF00] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_25px_#CCFF00]"
        >
          ← APPOSITORY // 3M-SCOTCHLITE
        </a>
      )}

      {/* High-visibility retroreflective flash */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#CCFF00] bg-[#111622] p-8 sm:p-14 space-y-6 shadow-[0_0_40px_rgba(204,255,0,0.3)]">
          <div className="flex justify-between items-center text-xs text-[#CCFF00] uppercase tracking-[0.3em] font-black border-b border-slate-700 pb-3">
            <span>3M SCOTCHLITE RETROREFLECTIVE // MICRO-PRISMATIC OPTICAL CUBES</span>
            <span className="text-white">RETROREFLECTION: 500 CD/LX/M²</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Retroreflective &amp;<br /><span className="text-[#CCFF00] drop-shadow-[0_0_20px_#CCFF00]">High-Vis Lime</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-sans font-light">
            Millions of microscopic corner-cube prisms returning car headlight beams directly back along the exact axis of incidence, turning pitch-black midnight highways into brilliant luminous beacon silhouettes.
          </p>
        </header>

        {/* Photometric Retroreflective Benchmarks */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "500 CD/LX", label: "Retroreflectivity", sub: "ASTM E810 Photometry" },
            { metric: "ANSI 107", label: "Class 3 High-Vis", sub: "Highway Road Safety" },
            { metric: "300 METERS", label: "Night Distance Sight", sub: "Driver Reaction Margin" },
            { metric: "CORNER CUBES", label: "Internal Reflection", sub: "Full 3-Bounce Return" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#111622] border-2 border-slate-700 space-y-1">
              <span className="text-[10px] text-[#CCFF00] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Critical Safety Applications */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              gear: "AIRPORT TARMAC MARSHALLING",
              spec: "High-Visibility Fluorescent Lime",
              desc: "Reflecting aircraft taxi landing lights across rainy flight lines to ensure runway ground crew are visible at 1,000 feet.",
            },
            {
              gear: "INTERSTATE HIGHWAY SIGNAGE",
              spec: "Diamond Grade Type XI Sheeting",
              desc: "Overhead guide signs illuminated brightly by vehicle low-beam headlights without requiring external electric floodlights.",
            },
            {
              gear: "FIREFIGHTER TURNOUT GEAR",
              spec: "Flame-Resistant Retro Trim",
              desc: "Triple-stitched fluorescent yellow and silver bands shining piercingly through thick black structure fire smoke.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#111622] border border-slate-700 space-y-2">
              <span className="text-[10px] text-[#CCFF00] font-bold uppercase">{card.spec}</span>
              <h3 className="text-sm font-bold text-white uppercase">{card.gear}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-700 pt-6 flex flex-wrap justify-between text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
          <span>FEDERAL HIGHWAY ADMINISTRATION (FHWA) MUTCD COMPLIANCE</span>
          <span>WHEN LIGHT HITS RETROREFLECTIVE TAPE, IT BOUNCES STRAIGHT BACK</span>
        </footer>
      </div>
    </div>
  );
};
