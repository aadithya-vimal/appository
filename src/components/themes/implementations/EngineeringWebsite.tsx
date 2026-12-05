"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Wrench, Compass, Cpu, Layers } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const EngineeringWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [selectedPart, setSelectedPart] = useState("pinion");

  return (
    <div className="relative min-h-screen w-full bg-[#07111E] text-[#D8E6F5] font-mono selection:bg-[#0070F3] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="engineering" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      {/* Engineering CAD grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0070F312_1px,transparent_1px),linear-gradient(to_bottom,#0070F312_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#0070F3]/40 p-8 bg-[#0B1A2E] space-y-4 shadow-xl">
          <div className="flex justify-between items-center text-[10px] text-[#0070F3] uppercase tracking-widest border-b border-[#0070F3]/20 pb-3 font-bold">
            <span>CAD SCHEMATIC // REV 5.12</span>
            <span>SYSTEM: PLANETARY GEARBOX ASSEMBLY</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Precision Engineering
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Finite element stress analysis, geometric dimensioning and tolerancing (GD&amp;T), thermal dissipation modeling, and mechanical kinematic simulations.
          </p>

          <div className="flex gap-2 pt-2">
            {["pinion", "carrier", "housing"].map((p) => (
              <button
                key={p}
                onClick={() => setSelectedPart(p)}
                className={`px-3 py-1 text-xs uppercase font-bold border transition-colors ${
                  selectedPart === p
                    ? "bg-[#0070F3] text-white border-[#0070F3]"
                    : "bg-[#0B1A2E] text-slate-300 border-slate-700 hover:border-slate-500"
                }`}
              >
                SUB-ASSEMBLY: {p}
              </button>
            ))}
          </div>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              dim: "±0.005 MM",
              label: "Bore Concentricity",
              desc: "Cylindrical ground journal fit with ISO H7/p6 transitional press fit tolerance.",
            },
            {
              dim: "85 NM",
              label: "Fastener Torque Spec",
              desc: "Class 12.9 alloy cap screws torqued in star pattern with anaerobic threadlocker.",
            },
            {
              dim: "420 MPA",
              label: "Yield Strength (Sy)",
              desc: "AISI 4340 chromoly steel normalized, oil quenched, and tempered at 540°C.",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 bg-[#0B1A2E] border border-[#0070F3]/30 space-y-2">
              <div className="text-2xl font-black text-[#0070F3]">{item.dim}</div>
              <div className="text-xs font-bold text-white uppercase">{item.label}</div>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-4 flex flex-wrap justify-between text-xs text-slate-400">
          <span>MATERIAL TESTING: ASTM E8 TENSILE VERIFIED</span>
          <span>FACTOR OF SAFETY: N = 2.45 PEAK LOAD</span>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="engineering" />
    </div>
  );
};
