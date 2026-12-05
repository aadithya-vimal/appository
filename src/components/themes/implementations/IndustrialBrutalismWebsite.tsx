"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { AlertTriangle, Flame, ShieldAlert, Cpu } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const IndustrialBrutalismWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#1A1A1A] text-[#D8D5D0] font-mono selection:bg-[#E53935] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="industrial-brutalism" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      {/* Hazard stripes top border */}
      <div className="h-4 w-full bg-[repeating-linear-gradient(45deg,#000,#000_15px,#FFEB3B_15px,#FFEB3B_30px)] mb-8" />

      <div className="max-w-4xl mx-auto space-y-10">
        <header className="border-4 border-black p-8 sm:p-12 bg-[#262626] shadow-[12px_12px_0px_#000] space-y-4">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-[#E53935] text-white text-[11px] font-black uppercase tracking-widest flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" /> SECTOR 09 · HEAVY INDUSTRIAL
            </span>
            <span className="text-xs text-neutral-400">STRUCTURE: REINFORCED BUNKER</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tighter text-white leading-none">
            Raw Heavy<br /><span className="text-[#FFEB3B]">Brutalism</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed">
            Poured reinforced blast-resistant concrete, heavy structural H-beams, high-pressure hydraulic circuits, and zero decorative concession.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              code: "FACILITY B-01",
              title: "Blast Containment",
              spec: "Grade C80/95 Concrete",
              desc: "1.2 meter thick monolithic shear walls designed for seismic grade IX and explosive pressure mitigation.",
            },
            {
              code: "FACILITY B-02",
              title: "Hydraulic Press Unit",
              spec: "14,000 Ton Force",
              desc: "Forging high-nickel aerospace alloys with liquid nitrogen induction cooling loops.",
            },
            {
              code: "FACILITY B-03",
              title: "Subterranean Shaft",
              spec: "Depth: -420 Meters",
              desc: "Heavy-duty hoists with 80mm galvanized steel stranded wire ropes for bulk mineral extraction.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#222222] border-2 border-black space-y-2 shadow-[6px_6px_0px_#000]"
            >
              <div className="flex justify-between text-[10px] text-[#FFEB3B] font-bold">
                <span>{item.code}</span>
                <span>{item.spec}</span>
              </div>
              <h3 className="text-lg font-black uppercase text-white">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="p-4 bg-black border-2 border-neutral-700 text-xs text-neutral-400 flex flex-wrap justify-between items-center font-bold">
          <span>STRUCTURAL INTEGRITY CHECK: PASS</span>
          <span>WARNING: HARD HATS &amp; STEEL TOE REQUIRED</span>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="industrial-brutalism" />
    </div>
  );
};
