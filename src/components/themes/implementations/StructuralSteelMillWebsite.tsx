"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Hammer, Flame, Shield, Compass } from "lucide-react";

export const StructuralSteelMillWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0F1116] text-[#DCE2EE] font-mono selection:bg-[#EA580C] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#EA580C] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // ASTM-A992-BEAMS
        </a>
      )}

      {/* Hot-rolled mill scale steel texture */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-slate-700 bg-[#161A22] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#EA580C] uppercase tracking-[0.3em] font-black border-b border-slate-700 pb-3">
            <span>BETHLEHEM STRUCTURAL ROLLING MILL // WIDE-FLANGE W36×300 BEAMS</span>
            <span className="text-amber-400 flex items-center gap-1">
              <Flame className="w-4 h-4" />
              HOT ROLLING TEMP: 1,220°C
            </span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Wide Flange &amp;<br /><span className="text-[#EA580C]">Hot-Rolled I-Beam</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-sans font-light">
            Continuous casting machines shaping molten iron into 30-ton blooms, breakdown rolling stands squeezing red-hot flanges, showers of incandescent saw sparks, and skyscraper skeletons.
          </p>
        </header>

        {/* Structural Steel Specifications */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "50 KSI", label: "Yield Strength", sub: "ASTM A992 Standard" },
            { metric: "W36 × 300", label: "Beam Section", sub: "300 Lbs Per Linear Foot" },
            { metric: "1,220°C", label: "Rolling Heat", sub: "Austenitic Microstructure" },
            { metric: "MILL SCALE", label: "Surface Oxide", sub: "Fe3O4 Protective Skin" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#161A22] border-2 border-slate-700 space-y-1">
              <span className="text-[10px] text-[#EA580C] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Structural Applications */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              application: "MANHATTAN SKYSCRAPER SUPERCOLUMNS",
              desc: "Heavy built-up box columns formed from thick rolled steel plates capable of supporting 80 vertical floors of dead load.",
            },
            {
              application: "SUSPENSION BRIDGE DECK TRUSSES",
              desc: "Welded Warren and Pratt steel trusses distributing dynamic highway truck loads across aerodynamic airfoil deck sections.",
            },
            {
              application: "SEISMIC MOMENT FRAMES",
              desc: "Reduced beam sections (dogbone cutouts) engineered to yield plastically during major earthquakes, absorbing shock energy.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#161A22] border border-slate-700 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.application}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-700 pt-6 flex flex-wrap justify-between text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
          <span>AMERICAN INSTITUTE OF STEEL CONSTRUCTION (AISC 360-16)</span>
          <span>CERTIFIED NON-DESTRUCTIVE MAGNETIC PARTICLE TESTED</span>
        </footer>
      </div>
    </div>
  );
};
