"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Layers, Sparkles, Compass, Shield } from "lucide-react";

export const DarkGlassWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#05070B] text-[#EDEAF5] font-sans selection:bg-white/20 selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-white hover:text-black transition-all shadow-lg"
        >
          ← APPOSITORY // SMOKED-GLASS
        </a>
      )}

      {/* Floating luminous dark glass orbs */}
      <div className="fixed top-1/4 left-1/3 w-96 h-96 rounded-full bg-cyan-900/15 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-1/4 right-1/3 w-96 h-96 rounded-full bg-purple-900/15 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-16">
        <header className="border border-white/10 rounded-[36px] bg-white/[0.03] backdrop-blur-2xl p-8 sm:p-14 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          <div className="flex justify-between items-center text-xs font-mono text-cyan-300/80 uppercase tracking-[0.3em] font-medium border-b border-white/10 pb-3">
            <span>SMOKED ACRYLIC ARCHITECTURE // VISION-OS DARK GLASS</span>
            <span className="text-white/60">DIFFUSE REFLECTION: 24PX BLUR</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light tracking-tight text-white leading-none">
            Smoked Glass &amp;<br /><span className="text-white/40 font-extralight italic">Depth Layers</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-light">
            Translucent dark obsidian acrylic panels stacked in spatial depth, subtle 1px specular light reflections catch the edges, and background luminescence filters through tinted glass.
          </p>
        </header>

        {/* Smoked Glass Panes */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              layer: "LAYER 01 // FRONT ACRYLIC",
              title: "Subsurface Scattering",
              desc: "Micro-etched matte anti-glare finish dispersing specular glare while maintaining crystal-clear typographic legibility.",
            },
            {
              layer: "LAYER 02 // MID TINT",
              title: "Frosted Edge Prism",
              desc: "Subtle 45-degree chamfered glass borders refracting underlying interface components with slight chromatic dispersion.",
            },
            {
              layer: "LAYER 03 // AMBIENT BACKDROP",
              title: "Deep Spatial Occlusion",
              desc: "Multi-layered drop shadows simulating real-world soft lighting falloff behind suspended floating glass controls.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-xl space-y-2 hover:border-white/30 transition-colors shadow-lg"
            >
              <span className="text-[10px] font-mono text-cyan-300/70 uppercase tracking-wider block font-bold">
                {item.layer}
              </span>
              <h3 className="text-lg font-medium text-white">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-white/10 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-medium">
          <span>SPATIAL COMPUTING DIEGETIC MATERIAL PALETTE</span>
          <span>HARDWARE ACCELERATED BACKDROP-FILTER: BLUR(24PX)</span>
        </footer>
      </div>
    </div>
  );
};
