"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Activity, Wind, Waves, RefreshCw } from "lucide-react";

interface PerlinNoiseWebsiteProps {
  isStandalone?: boolean;
}

export const PerlinNoiseWebsite: React.FC<PerlinNoiseWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [octaves, setOctaves] = useState(4);

  return (
    <div className="relative min-h-screen w-full bg-[#0A0E17] text-[#7DD3FC] font-mono selection:bg-[#38BDF8] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md text-[#38BDF8] border border-[#38BDF8] text-xs font-bold uppercase tracking-wider hover:bg-[#38BDF8] hover:text-black transition-all shadow-[0_0_15px_rgba(56,189,248,0.4)]"
        >
          ← APPOSITORY // FLOW-FIELD
        </a>
      )}

      {/* Procedural Vector Flow Lines Emulation */}
      <div className="absolute inset-0 bg-[radial-gradient(#38BDF820_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-3xl bg-[#111A2E]/80 border-2 border-[#38BDF8] shadow-[0_0_35px_rgba(56,189,248,0.25)] space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-[#38BDF8] block">
            KEN PERLIN 1983 · MULTI-OCTAVE GRADIENT NOISE SYNTHESIS
          </span>
          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Vector Flow Fields
          </h1>
          <p className="text-xs sm:text-sm text-sky-200 max-w-xl leading-relaxed">
            One hundred thousand autonomous particles tracing continuous trajectories through curl-noise gradient fields across three-dimensional coordinate space.
          </p>
        </header>

        {/* Interactive Octave Controls */}
        <div className="p-6 rounded-2xl bg-[#111A2E] border border-[#38BDF8]/40 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase text-[#38BDF8] block">Fractal Brownian Motion (FBM)</span>
            <div className="text-xs text-sky-300/80">Adjust noise harmonic octaves and spatial frequency lacunarity.</div>
          </div>
          <div className="flex gap-2">
            {[1, 2, 4, 8].map(o => (
              <button
                key={o}
                onClick={() => setOctaves(o)}
                className={`px-4 py-2 rounded-lg font-bold text-xs transition-colors ${
                  octaves === o ? "bg-[#38BDF8] text-black" : "bg-black text-[#38BDF8] border border-[#38BDF8]"
                }`}
              >
                {o} OCTAVE{o > 1 ? "S" : ""}
              </button>
            ))}
          </div>
        </div>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-2xl bg-[#111A2E] border border-[#38BDF8]/30 space-y-2">
            <h3 className="font-bold text-white uppercase text-base">Gradient Hashing</h3>
            <p className="text-xs text-sky-200/80 leading-relaxed font-mono">Permutation table lookup yielding continuous pseudorandom gradient vectors.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#111A2E] border border-[#38BDF8]/30 space-y-2">
            <h3 className="font-bold text-white uppercase text-base">Quintic Hermite</h3>
            <p className="text-xs text-sky-200/80 leading-relaxed font-mono">6t⁵ - 15t⁴ + 10t³ interpolation eliminating derivative boundary discontinuity.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#111A2E] border border-[#38BDF8]/30 space-y-2">
            <h3 className="font-bold text-white uppercase text-base">Curl Operator</h3>
            <p className="text-xs text-sky-200/80 leading-relaxed font-mono">Taking ∇ × v producing divergence-free particle advection without sinks or clumps.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
