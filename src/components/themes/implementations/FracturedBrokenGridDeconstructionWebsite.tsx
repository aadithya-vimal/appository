"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Grid, 
  Layers, 
  Sparkles, 
  Maximize2, 
  Compass, 
  ArrowUpRight 
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface BrokenGridProps {
  isStandalone?: boolean;
}

export const FracturedBrokenGridDeconstructionWebsite: React.FC<BrokenGridProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className={`relative min-h-screen bg-[#0d0e12] text-neutral-100 font-sans antialiased selection:bg-rose-500 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="broken-grid" isStandalone={isStandalone} />
      <div id="hero">
      {/* Broken Grid Masthead */}
      <header className="border-b border-neutral-800 bg-[#13151b] px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 bg-rose-500 text-black font-black flex items-center justify-center rounded">
            ◫
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-widest uppercase text-white font-mono">
              DECONSTRUCT // FRACTURED GRID ATELIER
            </h1>
            <p className="text-[10px] text-neutral-400 font-mono">NON-ORTHOGONAL SPATIAL TECTONICS</p>
          </div>
        </div>

        <span className="text-xs font-mono text-rose-400 bg-rose-950 px-3 py-1 rounded border border-rose-800">
          DISPLACEMENT: +18.4°
        </span>
      </header>

      {/* Main Broken Grid Stage */}
      <main className="max-w-6xl mx-auto p-6 sm:p-12 space-y-16">
        {/* Overlapping Offset Hero Blocks */}
        <section className="relative min-h-[420px] flex items-center justify-center">
          {/* Background Offset Card */}
          <div className="absolute top-0 left-4 sm:left-12 max-w-md p-8 bg-neutral-900 border border-neutral-700 rounded-2xl shadow-xl transform -rotate-3 z-10">
            <span className="text-xs font-mono text-neutral-400 uppercase">TECTONIC 01</span>
            <h3 className="text-2xl font-black text-white mt-1">Displaced Axes</h3>
            <p className="text-xs text-neutral-400 mt-2 font-light leading-relaxed">
              When columns intersect at oblique angles, the rigid Cartesian grid dissolves into dynamic spatial vectors.
            </p>
          </div>

          {/* Foreground Overlapping Hero */}
          <div className="p-8 sm:p-12 bg-gradient-to-tr from-rose-950/60 via-neutral-900 to-black border-2 border-rose-500/60 rounded-2xl max-w-xl z-20 shadow-2xl transform rotate-2">
            <span className="text-xs font-mono bg-rose-500 text-black px-2.5 py-0.5 rounded font-bold uppercase">
              THEORY OF DECONSTRUCTION
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mt-3 leading-none">
              Fracturing the Orthodox Viewport
            </h2>
            <p className="text-sm text-neutral-300 mt-4 leading-relaxed font-light">
              We orchestrate deliberate overlaps, broken gutters, and offset baselines to generate visual tension and cinematic depth.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="broken-grid" footerNote={"© 2026 DECONSTRUCT ATELIER // NON-EUCLIDEAN SPATIAL EXPERIMENTS"} />
    </div>
  );
};
