"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Grid, Sparkles, Compass, Layers, Sliders } from "lucide-react";

export const IllustratorGradientMeshWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080B12] text-[#E2E8F0] font-sans selection:bg-[#38BDF8] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#FB7185] via-[#38BDF8] to-[#FBBF24] text-black text-[10px] font-mono uppercase tracking-[0.2em] font-black hover:scale-105 transition-all shadow-md"
        >
          ← APPOSITORY // VECTOR-GRADIENT-MESH
        </a>
      )}

      {/* Vector gradient mesh patch container */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-white/20 rounded-[36px] bg-slate-900/60 backdrop-blur-2xl p-8 sm:p-16 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#38BDF8] uppercase tracking-[0.3em] font-bold border-b border-white/10 pb-3">
            <span>ADOBE ILLUSTRATOR // BEZIER GRADIENT MESH PATCH INTERPOLATION</span>
            <span className="text-pink-400">PHOTOREALISTIC VECTOR SURFACES</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light tracking-tight text-white leading-none">
            Mesh Nodes &amp;<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FB7185] via-[#38BDF8] to-[#FBBF24] font-extralight italic">Bezier Patches</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-light">
            Assigning independent CMYK/RGB color values directly to intersecting vector spline nodes, allowing continuous mathematical bicubic color blending across smooth organic forms.
          </p>
        </header>

        {/* 4 Vector Mesh Anchor Points */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { node: "NODE (0,0) // CORAL", hex: "#FB7185", grad: "from-[#FB7185] to-transparent", role: "Highlight specular warmth" },
            { node: "NODE (1,0) // SAPPHIRE", hex: "#38BDF8", grad: "from-[#38BDF8] to-transparent", role: "Ambient sky fill reflection" },
            { node: "NODE (0,1) // AMBER", hex: "#FBBF24", grad: "from-[#FBBF24] to-transparent", role: "Subsurface skin scatter" },
            { node: "NODE (1,1) // INDIGO", hex: "#6366F1", grad: "from-[#6366F1] to-transparent", role: "Core shadow occlusion" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
              <div className={`h-12 rounded-xl bg-gradient-to-br ${item.grad} border border-white/20`} />
              <div className="text-xs font-black uppercase text-white">{item.node}</div>
              <div className="text-[10px] text-slate-400 font-mono">{item.role}</div>
            </div>
          ))}
        </div>

        {/* Gradient Mesh Mechanics */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              mechanic: "COONS PATCH INTERPOLATION",
              desc: "Blending four boundary cubic Bezier curves to calculate smooth internal coordinate surface color gradients across the quadrilateral patch.",
            },
            {
              mechanic: "TANGENT HANDLE DIRECTION",
              desc: "Dragging 4-way direction handles to compress color transitions into sharp creases or expand them into soft, diffuse transitions.",
            },
            {
              mechanic: "INFINITE RESOLUTION SCALING",
              desc: "Zero raster pixelation at any zoom level, allowing complex vector illustrations to be output at billboard dimensions with mathematical crispness.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-slate-900/40 border border-white/10 backdrop-blur-xl space-y-2 hover:border-[#38BDF8] transition-colors"
            >
              <h3 className="text-base font-semibold text-white">{card.mechanic}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-white/10 pt-6 flex flex-wrap justify-between text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
          <span>VECTOR GRAPHICS EPS/SVG SPECIFICATION // BICUBIC MESH PATCH</span>
          <span>THE PINNACLE OF VECTOR ART REALISM</span>
        </footer>
      </div>
    </div>
  );
};
