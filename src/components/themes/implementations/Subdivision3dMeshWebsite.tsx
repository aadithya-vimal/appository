"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Box, Sparkles, Compass, Layers, Sliders } from "lucide-react";

export const Subdivision3dMeshWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [subdivLevel, setSubdivLevel] = useState(2);

  const polyCounts = [240, 960, 3840, 15360];

  return (
    <div className="relative min-h-screen w-full bg-[#0B0E14] text-[#E2E8F0] font-mono selection:bg-[#06B6D4] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#06B6D4] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#06B6D4]"
        >
          ← APPOSITORY // CATMULL-CLARK-MESH
        </a>
      )}

      {/* 3D Subdivision Mesh viewport */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#06B6D4] bg-[#121824] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs text-[#06B6D4] uppercase tracking-[0.3em] font-black border-b border-slate-800 pb-3">
            <span>PIXAR OPEN-SUBDIV // CATMULL-CLARK QUAD POLYGON SUBDIVISION</span>
            <span className="text-[#F97316]">SUBDIV LEVEL: {subdivLevel} ({polyCounts[subdivLevel]} QUADS)</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Quad Topology &amp;<br /><span className="text-[#06B6D4]">Subdiv Mesh</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed font-sans pt-2">
                Coarse low-poly control cages recursively subdivided via recursive B-spline interpolation into infinitely smooth limit surfaces with clean deformation edge loops.
              </p>
            </div>

            {/* Subdivision Level Slider */}
            <div className="p-4 bg-[#182030] border border-slate-700 rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-cyan-300 font-bold uppercase block">SUBDIVISION ITERATION</span>
              <div className="text-3xl font-black text-white">LEVEL {subdivLevel}</div>
              <div className="flex gap-2 justify-center">
                {[0, 1, 2, 3].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setSubdivLevel(lvl)}
                    className={`px-3 py-1 text-xs font-black rounded ${
                      subdivLevel === lvl ? "bg-[#06B6D4] text-black" : "bg-[#202C42] text-slate-300"
                    }`}
                  >
                    L{lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* Mesh Topology Standards */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "100% QUADS", label: "Polygon Topology", sub: "Zero Triangles or N-Gons" },
            { metric: "EDGE LOOPS", label: "Deformation Flow", sub: "Organic Muscle Anatomy" },
            { metric: "C² CONTINUITY", label: "Surface Curvature", sub: "Smooth Specular Reflections" },
            { metric: "CREASE WEIGHT", label: "Semi-Sharp Edges", sub: "Mechanical Hard Bevels" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#121824] border border-slate-800 space-y-1">
              <span className="text-[10px] text-[#06B6D4] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* 3D Viewport Shading Modes */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              mode: "WIRE-OVER-SOLID OVERLAY",
              desc: "Rendering dark cyan polygon edges directly over neutral gray clay matcaps to inspect edge loop density and pole vertices.",
            },
            {
              mode: "VERTEX NORMAL VECTORS",
              desc: "Per-vertex orientation arrows calculating Gouraud and Phong light interpolation for smooth silhouette contours.",
            },
            {
              mode: "LIMIT SURFACE EVALUATION",
              desc: "Evaluating exact analytic limit surface positions directly on GPU shaders without consuming excessive CPU memory.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#121824] border border-slate-800 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.mode}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-6 flex flex-wrap justify-between text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
          <span>CATMULL-CLARK SUBDIVISION ALGORITHM SIGGRAPH 1978</span>
          <span>THE FOUNDATION OF MODERN 3D FEATURE ANIMATION</span>
        </footer>
      </div>
    </div>
  );
};
