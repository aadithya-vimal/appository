"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Hammer, Building, Layers, Compass } from "lucide-react";

export const IndustrialArchitectureWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#181A1D] text-[#E5E7EB] font-mono selection:bg-[#B34728] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#B34728] text-white text-[10px] uppercase tracking-[0.25em] font-black hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // TURBINE-HALL
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#373D45] bg-[#22262B] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#B34728] uppercase tracking-[0.3em] font-black border-b-2 border-[#373D45] pb-3">
            <span>TATE MODERN ADAPTIVE REUSE // BANKSIDE POWER STATION</span>
            <span>HERZOG &amp; DE MEURON · 2000</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Turbine Hall &amp;<br /><span className="text-[#B34728]">Corten Steel</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed">
            Sir Giles Gilbert Scott's brick cathedral of power transformed: 35-meter-high monumental steel turbine halls, traveling gantry cranes, and patinated Corten steel ramps.
          </p>
        </header>

        {/* Industrial Adaptive Tectonics */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              structure: "TURBINE HALL RAMP",
              title: "Monumental Public Void",
              desc: "A dramatic 155-meter gently sloping concrete ramp descending five stories into the raw industrial cavern of the former generator hall.",
            },
            {
              structure: "LIGHT BEAM PENTHOUSE",
              title: "Two-Story Frosted Glass Box",
              desc: "Horizontal glass beacon set atop the heavy brick perimeter, glowing like an amber lighthouse across the River Thames at night.",
            },
            {
              structure: "OIL TANKS REPURPOSED",
              title: "Subterranean Performance Tanks",
              desc: "Raw circular subterranean concrete oil storage reservoirs preserved for live kinetic sculpture and sound installations.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#22262B] border-2 border-[#373D45] space-y-2 hover:border-[#B34728] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#B34728] font-bold uppercase block">
                {item.structure}
              </span>
              <h3 className="text-base font-black uppercase text-white">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#373D45] pt-6 flex flex-wrap justify-between text-xs text-neutral-500 uppercase tracking-widest font-bold">
          <span>CIVIL ENGINEERING PRESERVED // INDUSTRIAL HERITAGE</span>
          <span>4.2 MILLION BRICKS RESTORED</span>
        </footer>
      </div>
    </div>
  );
};
