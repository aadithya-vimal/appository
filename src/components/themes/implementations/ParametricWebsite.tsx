"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Cpu, Maximize2, Compass, Layers } from "lucide-react";

export const ParametricWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080E1A] text-[#E0F2FE] font-mono selection:bg-[#0EA5E9] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#0EA5E9] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(14,165,233,0.5)]"
        >
          ← APPOSITORY // PARAMETRIC-GRASSHOPPER
        </a>
      )}

      {/* Computational flow lines */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-sky-600/40 rounded-3xl bg-[#0D182E]/90 p-8 sm:p-14 space-y-6 shadow-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-xs text-[#38BDF8] uppercase tracking-[0.3em] font-bold border-b border-sky-900/40 pb-3">
            <span>COMPUTATIONAL GENERATIVE GEOMETRY // NURBS SURFACE MESH</span>
            <span className="text-emerald-400">VORONOI CELLS: 4,820 TESSELLATED</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Algorithmic<br /><span className="text-[#38BDF8]">Parametricism</span>
          </h1>

          <p className="text-xs sm:text-sm text-sky-200/70 max-w-xl leading-relaxed font-light">
            Patrik Schumacher manifesto: non-standard mass customization driven by algorithmic script parameters, double-curved catenary stress funnels, and fluid continuous surfaces.
          </p>
        </header>

        {/* Parametric Script Parameters */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "NURBS DEGREE 3", label: "Surface Curvature", sub: "Continuous Tangency G2" },
            { metric: "0.04 MM", label: "CNC Mill Tolerance", sub: "5-Axis Robotic Gantry" },
            { metric: "12 PARAMETERS", label: "Genetic Solvers", sub: "Solar Shadow Minimizer" },
            { metric: "CARBON FIBER", label: "Woven Tow Tensile", sub: "Kuka Arm Filament Wound" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#0D182E] border border-sky-900/40 space-y-1">
              <span className="text-[10px] text-[#38BDF8] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-sky-300/60">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Parametric Systems */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Voronoi Structural Exoskeleton",
              desc: "Cellular density algorithmically distributing structural material to areas of peak shear and bending stress while opening voids for light.",
            },
            {
              title: "Catenary Fluid Funnels",
              desc: "Inverted gravity hanging chain physical simulations digitalized to create self-supporting column capitals that funnel rain into underground cisterns.",
            },
            {
              title: "Kinetic Facade Actuation",
              desc: "Triangulated PTFE pneumatic panels inflating and deflating in real-time according to sun azimuth angles to minimize air conditioning load.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#0D182E] border border-sky-900/40 space-y-2">
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-sky-200/60 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-sky-900/40 pt-6 flex flex-wrap justify-between text-xs text-sky-400/60 uppercase tracking-widest font-bold">
          <span>ALGORITHMIC DESIGN: GRASSHOPPER &amp; PYTHON KERNEL</span>
          <span>GEOMETRIC FLUIDITY EXCEEDING EUCLIDEAN LIMITS</span>
        </footer>
      </div>
    </div>
  );
};
