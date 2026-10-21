"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Shield, Sparkles, Compass, Flame } from "lucide-react";

export const ObsidianVolcanicWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#060709] text-[#E2E8F0] font-mono selection:bg-[#DC2626] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#DC2626] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // VOLCANIC-OBSIDIAN
        </a>
      )}

      {/* Vitreous volcanic glass luster */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#1E222B] bg-[#0E1015] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs text-[#DC2626] uppercase tracking-[0.3em] font-black border-b border-[#1E222B] pb-3">
            <span>EXTRUSIVE IGNEOUS ROCK // VITREOUS VOLCANIC SILICA GLASS</span>
            <span className="text-neutral-400">EDGE THICKNESS: 3 NANOMETERS</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Conchoidal Fracture &amp;<br /><span className="text-[#DC2626]">Black Glass</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-sans font-light">
            Felsic lava quenching rapidly with minimal crystal growth, smooth curved conchoidal fracture scars, Aztec prismatic macuahuitl war blades, and microscopic cutting precision.
          </p>
        </header>

        {/* Lithic & Mineralogical Properties */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "70% SIO2", label: "Silica Content", sub: "Rhyolitic Lava Flow" },
            { metric: "3 NM", label: "Edge Sharpness", sub: "Molecular Blade Cut" },
            { metric: "5.5 MOHS", label: "Mineral Hardness", sub: "Scratch Resistance" },
            { metric: "VITREOUS", label: "Optical Luster", sub: "Specular Black Glass" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#0E1015] border border-[#1E222B] space-y-1">
              <span className="text-[10px] text-[#DC2626] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-neutral-500 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Historic & Surgical Uses */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              application: "MESOAMERICAN MACUAHUITL",
              era: "Aztec Triple Alliance · 1400 CE",
              desc: "Oak broadclub grooved along both edges to fit razor-sharp prismatic pressure-flaked black obsidian blades.",
            },
            {
              application: "SURGICAL OPHTHALMOLOGY SCALPEL",
              era: "Contemporary Microsurgery",
              desc: "Obsidian blades cleaving cellular structures without ripping tissue under electron microscopy, resulting in reduced scarring.",
            },
            {
              application: "JOHN DEE SCRYING MIRROR",
              era: "Elizabethan Alchemical Archive",
              desc: "Highly polished Aztec volcanic glass mirror brought to Europe by conquistadors and used for occult spiritual visions.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0E1015] border border-[#1E222B] space-y-2 hover:border-[#DC2626] transition-colors">
              <span className="text-[10px] font-mono text-[#DC2626] font-bold uppercase block">{card.era}</span>
              <h3 className="text-sm font-bold uppercase text-white">{card.application}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#1E222B] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>SOURCE: PACHUCA SIERRA DE LAS NAVAJAS GREEN-BLACK OBSIDIAN</span>
          <span>THERMAL QUENCH DISSOCIATION</span>
        </footer>
      </div>
    </div>
  );
};
