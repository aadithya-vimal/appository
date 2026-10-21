"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Box, Layers, Maximize2 } from "lucide-react";

export const BlueprintArchitectureWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#08307A] text-[#E0EBFF] font-mono selection:bg-white selection:text-[#08307A] overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-white text-[#08307A] text-[10px] uppercase tracking-[0.2em] font-black hover:bg-cyan-300 transition-all shadow-md border-2 border-[#08307A]"
        >
          ← APPOSITORY // DIAZOTYPE-BLUEPRINT
        </a>
      )}

      {/* Blueprint fine grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-white p-8 sm:p-14 space-y-6 shadow-2xl bg-[#08307A]/90">
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.3em] font-bold border-b-2 border-white pb-3">
            <span>ARCHITECTURAL WORKING DRAWINGS // DIAZOTYPE CYANOTYPE SHEET</span>
            <span>SHEET A-104 // SCALE: 1/4" = 1'-0"</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Cyanotype Blueprint
          </h1>

          <p className="text-xs sm:text-sm text-blue-100 max-w-xl leading-relaxed">
            Ferric ammonium citrate chemical emulsion, drafted dimension strings with arrow ticks, building section cut symbols, structural column centerline callouts, and architectural stamp blocks.
          </p>
        </header>

        {/* Dimensioned Floor Plan Grid */}
        <div className="border-2 border-white p-6 space-y-4 bg-[#08307A]">
          <div className="flex justify-between items-center text-xs font-bold uppercase border-b border-white/40 pb-2">
            <span>TRANSVERSE SECTION CUT // LOOKING NORTH ELEVATION</span>
            <span>DIMENSION STRING: |← 24'-8" →|← 16'-0" →|</span>
          </div>

          <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"} py-2`}>
            {[
              { mark: "SECTION 01-A", label: "Foundation Footing", note: "Poured reinforced concrete spread footing resting on undisturbed bedrock." },
              { mark: "SECTION 02-B", label: "Floor Joist Spans", note: "2×10 Douglas fir floor joists spaced 16 inches on-center with cross-bridging." },
              { mark: "SECTION 03-C", label: "Roof Truss Ridge", note: "Engineered timber scissor trusses with 5/8-inch plywood roof decking." },
            ].map((sec, i) => (
              <div key={i} className="p-4 border border-dashed border-white space-y-2">
                <span className="text-xs font-black text-cyan-300 block">{sec.mark}</span>
                <div className="text-sm font-bold text-white uppercase">{sec.label}</div>
                <p className="text-xs text-blue-100 leading-relaxed">{sec.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Official Architectural Title Block in bottom right */}
        <div className="border-2 border-white p-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-bold uppercase bg-[#08307A]">
          <div className="border-r border-white/40 pr-2">
            <span className="text-[10px] text-blue-300 block">PROJECT:</span>
            <span>CIVIC CIVIC LIBRARY</span>
          </div>
          <div className="border-r border-white/40 pr-2">
            <span className="text-[10px] text-blue-300 block">DRAWN BY:</span>
            <span>R. J. ARCHITECT</span>
          </div>
          <div className="border-r border-white/40 pr-2">
            <span className="text-[10px] text-blue-300 block">DATE:</span>
            <span>OCTOBER 14, 1964</span>
          </div>
          <div>
            <span className="text-[10px] text-blue-300 block">SHEET NUMBER:</span>
            <span className="text-base text-cyan-300 font-black">A-104</span>
          </div>
        </div>

        <footer className="border-t-2 border-white pt-4 flex flex-wrap justify-between text-xs text-blue-200 uppercase tracking-widest font-bold">
          <span>DO NOT SCALE DRAWINGS // USE FIGURED DIMENSIONS ONLY</span>
          <span>FIELD VERIFY ALL CONDITIONS PRIOR TO CONSTRUCTION</span>
        </footer>
      </div>
    </div>
  );
};
