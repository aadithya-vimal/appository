"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Compass, Sliders, Layers, Code } from "lucide-react";

export const PerlinNoiseTextureWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0A0D14] text-[#E2E8F0] font-mono selection:bg-[#06B6D4] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#06B6D4] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#06B6D4]"
        >
          ← APPOSITORY // PERLIN-NOISE-1985
        </a>
      )}

      {/* Procedural Perlin noise texture container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-slate-700 bg-[#121724] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#06B6D4] uppercase tracking-[0.3em] font-black border-b border-slate-800 pb-3">
            <span>KEN PERLIN // 1985 ACADEMY AWARD PROCEDURAL NOISE SYNTHESIS</span>
            <span className="text-white">GRADIENT LATTICE INTERPOLATION</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Gradient Lattice &amp;<br /><span className="text-[#06B6D4]">Perlin Turbulence</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-sans font-light">
            Continuous pseudo-random gradient noise eliminating harsh grid artifacts through quintic smoothstep interpolation, generating organic clouds, fire turbulence, and Carrara marble veining.
          </p>
        </header>

        {/* Mathematical Interpolation Benchmarks */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "6t⁵ - 15t⁴ + 10t³", label: "Quintic Smoothstep", sub: "C² Continuous Derivative" },
            { metric: "256 TABLE", label: "Permutation Array", sub: "Fast Pseudo-Random Indexing" },
            { metric: "TURBULENCE", label: "Absolute Noise Sum", sub: "Sharp Marble Vein Ridges" },
            { metric: "ZERO MEMORY", label: "Procedural Storage", sub: "Infinite Infinite Scale Texture" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#121724] border border-slate-800 space-y-1">
              <span className="text-[10px] text-[#06B6D4] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-sm sm:text-base font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Procedural Texture Syntheses */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              texture: "CARRARA MARBLE VEINING",
              formula: "sin(x + |noise(x,y,z)|)",
              desc: "Modulating a regular sine wave with multi-octave turbulence noise to produce natural branching geological mineral veins.",
            },
            {
              texture: "CUMULUS CLOUD DENSITY",
              formula: "Σ (noise(2ⁿx) / 2ⁿ)",
              desc: "Fractional Brownian motion generating soft fluffy vapor boundaries that dissipate realistically across high altitudes.",
            },
            {
              texture: "WOOD GRAIN CYLINDERS",
              formula: "noise(r) × annual rings",
              desc: "Perturbing concentric distance rings with low-frequency noise to simulate organic tree trunk growth irregularities.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#121724] border border-slate-800 space-y-2">
              <span className="text-[10px] text-cyan-300 font-bold uppercase">{card.formula}</span>
              <h3 className="text-sm font-bold text-white uppercase">{card.texture}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-6 flex flex-wrap justify-between text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
          <span>ORIGINALLY INVENTED FOR THE 1982 FILM TRON // DISNEY ANIMATION</span>
          <span>THE MATHEMATICS OF NATURAL TEXTURE COMPLEXITY</span>
        </footer>
      </div>
    </div>
  );
};
