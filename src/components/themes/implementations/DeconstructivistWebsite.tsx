"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Layers, Maximize2, Sparkles, Compass } from "lucide-react";

export const DeconstructivistWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#121417] text-[#E8ECF0] font-mono selection:bg-[#F59E0B] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#F59E0B] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md rotate-[-2deg]"
        >
          ← APPOSITORY // DECONSTRUCT
        </a>
      )}

      {/* Fractured intersecting diagonal planes */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-white bg-[#1A1F26] p-8 sm:p-12 space-y-6 shadow-2xl relative rotate-[-1deg] overflow-hidden">
          <div className="flex justify-between items-center text-xs text-[#F59E0B] uppercase tracking-[0.3em] font-black border-b border-slate-700 pb-3">
            <span>MoMA DECONSTRUCTIVIST ARCHITECTURE 1988 // CURATED BY PHILIP JOHNSON</span>
            <span>AXIS: UNSTABLE</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tighter text-white leading-none">
            Fracture<br /><span className="text-[#F59E0B]">&amp; Dislocation</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Exploded volumes, non-Euclidean skewed axes, intersecting warped titanium planes, subversion of gravity, and dismantling of right-angle structural orthodoxy.
          </p>
        </header>

        {/* Fractured Architectural Projects */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              project: "WEXNER CENTER",
              architect: "Peter Eisenman",
              desc: "Colliding street grids generating an scaffolding-like white steel grid slicing through brick ramparts at 12.25 degrees.",
            },
            {
              project: "VITRA FIRE STATION",
              architect: "Zaha Hadid",
              desc: "Sharply pointed concrete canopy planes slicing through space like frozen lightning bolts without perpendicular walls.",
            },
            {
              project: "GUGGENHEIM BILBAO",
              architect: "Frank Gehry",
              desc: "CATIA-modeled organic titanium fish scales reflecting light along interconnected chaotic curvilinear galleries.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-6 bg-[#1A1F26] border-2 border-slate-700 space-y-2 transition-transform hover:rotate-1 ${
                i === 0 ? "rotate-[1.5deg]" : i === 1 ? "rotate-[-2deg]" : "rotate-[1deg]"
              }`}
            >
              <span className="text-[10px] text-[#F59E0B] font-black uppercase block">
                {item.architect}
              </span>
              <h3 className="text-lg font-black uppercase text-white">{item.project}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-700 pt-4 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-black">
          <span>PHILOSOPHICAL ANCHOR: JACQUES DERRIDA</span>
          <span>STRUCTURAL ORTHODOXY: LIQUIDATED</span>
        </footer>
      </div>
    </div>
  );
};
