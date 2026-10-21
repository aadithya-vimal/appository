"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Droplets, Shield, Orbit } from "lucide-react";

interface LiquidMetalWebsiteProps {
  isStandalone?: boolean;
}

export const LiquidMetalWebsite: React.FC<LiquidMetalWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#050508] text-[#E0E7FF] font-sans selection:bg-[#00F0FF] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md text-[#E0E7FF] border border-white/30 text-xs font-mono font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all shadow-[0_0_20px_rgba(255,255,255,0.4)]"
        >
          ← APPOSITORY // CHROME
        </a>
      )}

      {/* Iridescent Specular Liquid Shimmer */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-400/20 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-white/15 via-white/5 to-transparent border border-white/30 shadow-[0_0_50px_rgba(255,255,255,0.15)] backdrop-blur-xl space-y-4 text-center">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-[#00F0FF] block drop-shadow-[0_0_8px_#00F0FF]">
            LIQUID MERCURY · SPECULAR REFLECTION CODES
          </span>
          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight bg-gradient-to-b from-white via-slate-200 to-slate-500 bg-clip-text text-transparent drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            Chrome Fluidity
          </h1>
          <p className="text-xs sm:text-sm font-mono text-slate-300 max-w-xl mx-auto leading-relaxed">
            High-gloss specular raymarching, amorphous mercury surface tension, non-Euclidean fluid displacement, and iridescent photonic reflection.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/20 backdrop-blur-md space-y-2">
            <h3 className="font-bold text-white uppercase text-base">Fresnel Falloff</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-mono">Schlick's approximation rendering 98% reflectance at grazing angles.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/20 backdrop-blur-md space-y-2">
            <h3 className="font-bold text-white uppercase text-base">Surface Tension</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-mono">Cohesive capillary forces forming high-velocity liquid droplets.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/20 backdrop-blur-md space-y-2">
            <h3 className="font-bold text-white uppercase text-base">Metaball Fusion</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-mono">Isosurface fields seamlessly merging molten chrome volumes.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
