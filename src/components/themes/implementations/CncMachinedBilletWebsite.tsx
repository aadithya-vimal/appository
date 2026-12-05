"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Cpu, Compass, Sliders, Zap, Shield } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const CncMachinedBilletWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0D1117] text-[#E6EDF3] font-mono selection:bg-[#06B6D4] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="machined" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      {/* Circular flycutter scallop toolpath lines */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-cyan-500/50 rounded-2xl bg-[#161B22] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#06B6D4] uppercase tracking-[0.3em] font-black border-b border-cyan-900/50 pb-3">
            <span>5-AXIS SIMULTANEOUS CNC MILLING // 6061-T6 AEROSPACE BILLET</span>
            <span className="text-emerald-400">SPINDLE SPEED: 15,000 RPM // FLOOD COOLANT</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Billet Scallops &amp;<br /><span className="text-[#06B6D4]">Carbide Toolpath</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-sans font-light">
            Solid 50-pound blocks of aluminum carved into lightweight monocoque chassis components, visible concentric flycutter toolpath scallop patterns, 45-degree chamfered edges, and aerospace tolerances.
          </p>
        </header>

        {/* Machining Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "± 0.005 MM", label: "Dimensional Tolerance", sub: "Coordinate Measuring Machine" },
            { metric: "15,000 RPM", label: "Carbide Endmill", sub: "4-Flute AlTiN Coated" },
            { metric: "600 IPM", label: "Rapid Traverse Feed", sub: "Linear Glass Scale Encoders" },
            { metric: "92% CHIPS", label: "Material Carved Away", sub: "From Solid Billet Block" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#161B22] border border-cyan-900/40 space-y-1">
              <span className="text-[10px] text-[#06B6D4] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* CNC Operation Toolpaths */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              op: "OP 10 // ADAPTIVE ROUGHING",
              code: "G01 Dynamic Trochoidal Clearing",
              desc: "Constant tool engagement clearing massive pocket depths at high feed rates with uniform chip load.",
            },
            {
              op: "OP 20 // 3D CONTOUR SCALLOP",
              code: "G02/G03 Ball Nose Surface Pass",
              desc: "Fine 0.1mm step-overs creating micro-scallop ridges that scatter light in concentric rainbow iridescent arcs.",
            },
            {
              op: "OP 30 // CHAMFER DEBURRING",
              code: "G00 90-Degree Spot Drill Edge Break",
              desc: "Precision 0.5mm 45-degree bevels along every intersecting plane for sharp tactile handling without burrs.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#161B22] border border-slate-800 space-y-2">
              <span className="text-[10px] text-cyan-300 font-bold uppercase">{card.op}</span>
              <h3 className="text-sm font-bold text-white uppercase">{card.code}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="machined" footerNote={"HAAS AUTOMATION UMC-750 5-AXIS MACHINING CENTER PROGRAM STATUS: CYCLE COMPLETE (M30)"} />
    </div>
  );
};
