"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Grid, Compass, Zap, Move } from "lucide-react";

export const DigitalGridWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#03040B] text-[#E0F7FA] font-mono selection:bg-[#00F0FF] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#00F0FF] text-black text-[10px] uppercase tracking-[0.25em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(0,240,255,0.5)]"
        >
          ← APPOSITORY // CYBER-GRID
        </a>
      )}

      {/* Tron style perspective grid */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #00F0FF 1px, transparent 1px), linear-gradient(to bottom, #00F0FF 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border border-[#00F0FF]/40 rounded-2xl bg-[#060A18]/80 p-8 sm:p-12 space-y-4 shadow-[0_0_40px_rgba(0,240,255,0.15)]">
          <div className="flex justify-between items-center text-[10px] text-[#00F0FF] uppercase tracking-[0.4em] font-black border-b border-[#00F0FF]/20 pb-3">
            <span>ISOMETRIC CYBERSPACE // SECTOR GRID 00</span>
            <span>POLYGON RENDERER: VERTEX SHADER GLSL</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white">
            Digital Grid
          </h1>

          <p className="text-xs sm:text-sm text-cyan-200/80 max-w-xl leading-relaxed">
            Pure coordinate space without physical friction: orthogonal projection planes, vector vertex arrays, luminous horizon lines, and infinite dimensional geometry.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              coord: "[X: 142.0 · Y: 88.4 · Z: 0.0]",
              title: "Planar Lattice",
              desc: "Euclidean spatial subdivision with 40-unit modular cell spacing and infinite raycasted horizon vanishing point.",
            },
            {
              coord: "[VERTICES: 12,480 · EDGES: 24,960]",
              title: "Wireframe Mesh",
              desc: "Untextured polygonal topology illuminated via edge-emitting vertex glow shaders in neon cyan and electric violet.",
            },
            {
              coord: "[FPS: 144 · DELTA: 6.94 MS]",
              title: "Raster Pipeline",
              desc: "Zero-latency double-buffered frame presentation synchronized to display refresh cadence without tearing.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-xl bg-[#060A18] border border-[#00F0FF]/30 space-y-2 hover:border-[#00F0FF] transition-colors"
            >
              <span className="text-[10px] text-[#00F0FF] font-bold block">{item.coord}</span>
              <h3 className="text-base font-black uppercase text-white">{item.title}</h3>
              <p className="text-xs text-cyan-100/60 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#00F0FF]/20 pt-4 flex flex-wrap justify-between text-xs text-[#00F0FF]/60 uppercase tracking-widest font-bold">
          <span>ORIGIN COORD: (0, 0, 0)</span>
          <span>GRID ENGINE: APPOSITORY SYNTHESIS</span>
        </footer>
      </div>
    </div>
  );
};
