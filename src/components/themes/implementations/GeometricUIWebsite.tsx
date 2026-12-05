"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Triangle, Square, Circle, Hexagon } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface GeometricUIWebsiteProps {
  isStandalone?: boolean;
}

export const GeometricUIWebsite: React.FC<GeometricUIWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0D0E13] text-[#E8ECF2] font-mono selection:bg-[#6C63FF] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="geometric-ui" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      {/* Geometric Background Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 39px,#6C63FF 39px,#6C63FF 40px),repeating-linear-gradient(90deg,transparent,transparent 39px,#6C63FF 39px,#6C63FF 40px)' }}
      />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 bg-[#131520] border-2 border-[#6C63FF] shadow-[0_0_40px_rgba(108,99,255,0.3)] space-y-4">
          <div className="flex gap-3 mb-2">
            <div className="w-6 h-6 bg-[#6C63FF] rotate-45" />
            <div className="w-6 h-6 rounded-full bg-[#FF6584]" />
            <div className="w-6 h-6 bg-[#FFD166]" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} />
          </div>
          <span className="text-xs text-[#6C63FF] font-bold uppercase tracking-[0.3em] block">
            PURE GEOMETRIC VOCABULARY · EUCLIDEAN COMPOSITIONAL SYSTEMS
          </span>
          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Geometric Interface
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Strict orthogonal grids, isometric projections, regular polygon tilings, and systematic modular spacing ratios.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { label: "Tessellation", desc: "Regular hexagonal plane tiling achieving maximum spatial density coverage." },
            { label: "Isometric Grid", desc: "30-degree axonometric projection creating consistent pseudo-3D volume." },
            { label: "Golden Section", desc: "Phi-ratio harmonic proportional subdivision of every compositional unit." }
          ].map((item, i) => (
            <div key={i} className="p-6 bg-[#131520] border border-[#6C63FF]/40 space-y-2">
              <div className="w-8 h-8 bg-[#6C63FF] rotate-45 mb-3" />
              <h3 className="font-bold text-white text-base">{item.label}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="geometric-ui" />
    </div>
  );
};
