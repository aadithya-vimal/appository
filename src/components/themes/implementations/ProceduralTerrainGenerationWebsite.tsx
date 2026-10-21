"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Mountain, Compass, Sliders, Layers, RefreshCw } from "lucide-react";

export const ProceduralTerrainGenerationWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [seed, setSeed] = useState(4829104);

  return (
    <div className="relative min-h-screen w-full bg-[#090D14] text-[#E6EDF3] font-mono selection:bg-[#10B981] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#10B981] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#10B981]"
        >
          ← APPOSITORY // PROCEDURAL-SIMPLEX-WORLD
        </a>
      )}

      {/* Procedural heightmap terrain generation */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-emerald-500/60 rounded-2xl bg-[#111722] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs text-[#10B981] uppercase tracking-[0.3em] font-black border-b border-slate-800 pb-3">
            <span>PROCEDURAL VOXEL ENGINE // 3D SIMPLEX NOISE FRACTAL OCTAVES</span>
            <span className="text-cyan-400">WORLD SEED: #{seed}</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Simplex Noise &amp;<br /><span className="text-[#10B981]">Fractal Terrain</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed font-sans pt-2">
                Summing successive octaves of fractional Brownian motion (fBm) to synthesize endless mountain ranges, river drainage basins, and alpine biomes on infinite procedural horizons.
              </p>
            </div>

            {/* Random Seed Generator */}
            <div className="p-4 bg-[#162030] border border-slate-700 rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">PRNG WORLD SEED</span>
              <div className="text-xl font-black text-white">#{seed}</div>
              <button
                onClick={() => setSeed(Math.floor(1000000 + Math.random() * 9000000))}
                className="px-4 py-2 bg-[#10B981] text-black font-bold text-xs uppercase rounded hover:bg-white transition-colors flex items-center gap-1.5 mx-auto"
              >
                <RefreshCw className="w-3.5 h-3.5" /> RE-GENERATE
              </button>
            </div>
          </div>
        </header>

        {/* Biome Elevation Bands */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { band: "0–200M // OCEAN", color: "text-blue-400 border-blue-900/60 bg-blue-950/20", desc: "Hydraulic erosion carving submerged continental shelves" },
            { band: "200–800M // FOREST", color: "text-emerald-400 border-emerald-900/60 bg-emerald-950/20", desc: "Dense pine taiga biomes clustered along river valleys" },
            { band: "800–1800M // GRANITE", color: "text-slate-300 border-slate-700 bg-slate-900/40", desc: "Sheer vertical rock faces generated via Voronoi cell ridges" },
            { band: "1800M+ // SNOW CAP", color: "text-white border-white/40 bg-white/10", desc: "Thermal lapse rate freezing precipitation into alpine glaciers" },
          ].map((item, i) => (
            <div key={i} className={`p-5 rounded-xl border space-y-1 ${item.color}`}>
              <div className="text-xs font-black uppercase">{item.band}</div>
              <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Procedural Generation Algorithms */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              algorithm: "FRACTIONAL BROWNIAN MOTION (fBm)",
              desc: "Combining 8 octaves of noise with frequency doubling (lacunarity 2.0) and amplitude halving (persistence 0.5) for natural rocky roughness.",
            },
            {
              algorithm: "HYDRAULIC RAIN EROSION SIMULATION",
              desc: "Simulating millions of virtual water droplets rolling downhill, eroding soft sediment and depositing river deltas into valley basins.",
            },
            {
              algorithm: "OCTREE LEVEL-OF-DETAIL (LOD)",
              desc: "Subdividing terrain meshes dynamically near the camera for millimeter boulder detail while rendering distant mountains as coarse polygons.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#111722] border border-slate-800 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.algorithm}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-6 flex flex-wrap justify-between text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
          <span>INFINITE DETERMINISTIC WORLD GENERATION MATHEMATICS</span>
          <span>COMPUTATION COMPLETED IN 4.2 MILLISECONDS</span>
        </footer>
      </div>
    </div>
  );
};
