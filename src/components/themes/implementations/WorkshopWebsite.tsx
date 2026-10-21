"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Hammer, Wrench, Scissors, Ruler } from "lucide-react";

export const WorkshopWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [selectedJoint, setSelectedJoint] = useState("dovetail");

  const joints = [
    {
      id: "dovetail",
      name: "Through Dovetail Joint",
      angle: "1:7 Hardwood Pitch",
      tools: "Dozuki pull-saw, 6mm bevel-edge chisel, marking gauge",
      desc: "Interlocking trapezoidal pins and tails providing extreme tensile resistance without mechanical fasteners.",
    },
    {
      id: "mortise",
      name: "Haunched Mortise & Tenon",
      angle: "90° Structural Frame",
      tools: "Mortise gauge, pigsticker chisel, wooden mallet",
      desc: "Deep socketed joinery preventing frame twisting in solid oak and walnut workbench stretchers.",
    },
    {
      id: "lap",
      name: "Half-Lap Halving Joint",
      angle: "Coplanar Intersect",
      tools: "Router plane, shoulder plane, marking knife",
      desc: "Flush surface intersection maintaining 50% continuous grain depth across both timber members.",
    },
  ];

  const current = joints.find((j) => j.id === selectedJoint) || joints[0];

  return (
    <div className="relative min-h-screen w-full bg-[#1E1712] text-[#E8DCCB] font-mono selection:bg-[#B3743B] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#B3743B] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-amber-300 transition-all shadow-md"
        >
          ← APPOSITORY // WORKSHOP
        </a>
      )}

      {/* Subtle wood pegboard grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(#B3743B15_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#B3743B]/40 p-8 bg-[#2A2019] space-y-4 shadow-xl">
          <div className="flex justify-between items-center text-[10px] text-[#B3743B] uppercase tracking-widest border-b border-[#B3743B]/20 pb-3 font-bold">
            <span>GUILD MASTER BENCH // BENCH NO. 04</span>
            <span>TIMBER SPEC: AMERICAN BLACK WALNUT (JUGLANS NIGRA)</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-[#F7EDE0]">
            The Joiner's Bench
          </h1>

          <p className="text-xs sm:text-sm text-stone-300 max-w-xl leading-relaxed">
            Hand-cut joinery, bench planes tuned to 0.001-inch gossamer shavings, hide glue clampups, and traditional cabinetmaker ergonomics.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {joints.map((j) => (
              <button
                key={j.id}
                onClick={() => setSelectedJoint(j.id)}
                className={`px-3 py-1 text-xs uppercase font-bold border transition-colors ${
                  selectedJoint === j.id
                    ? "bg-[#B3743B] text-black border-[#B3743B]"
                    : "bg-[#1E1712] text-stone-300 border-stone-700 hover:border-stone-500"
                }`}
              >
                {j.name}
              </button>
            ))}
          </div>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
          <div className="p-6 bg-[#2A2019] border border-[#B3743B]/30 space-y-3">
            <span className="text-[10px] text-[#B3743B] uppercase tracking-widest font-bold block">
              JOINERY SPECIFICATION
            </span>
            <h3 className="text-xl font-bold text-white uppercase">{current.name}</h3>
            <div className="text-xs text-amber-200/80 font-bold">{current.angle}</div>
            <p className="text-xs text-stone-300 leading-relaxed pt-2">{current.desc}</p>
          </div>

          <div className="p-6 bg-[#2A2019] border border-[#B3743B]/30 space-y-3">
            <span className="text-[10px] text-[#B3743B] uppercase tracking-widest font-bold block">
              BENCH TOOLING REQUIRED
            </span>
            <p className="text-xs text-stone-300 leading-relaxed font-sans">{current.tools}</p>
            <div className="border-t border-[#B3743B]/20 pt-3 text-[11px] text-stone-400">
              Blade edge hone: 8,000 grit Japanese waterstone + leather strop with chromium oxide paste.
            </div>
          </div>
        </div>

        <footer className="border-t border-[#B3743B]/30 pt-4 flex flex-wrap justify-between text-xs text-stone-400 uppercase tracking-widest">
          <span>Bench Vise: Quick-Release Cast Iron 10"</span>
          <span>Dog Hole Spacing: 100mm on center</span>
        </footer>
      </div>
    </div>
  );
};
