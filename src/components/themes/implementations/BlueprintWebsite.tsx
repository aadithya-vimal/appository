"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Ruler, Layers, Move, Grid } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface BlueprintWebsiteProps {
  isStandalone?: boolean;
}

export const BlueprintWebsite: React.FC<BlueprintWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0B3C68] text-white font-mono selection:bg-white selection:text-[#0B3C68] overflow-x-clip text-left">
      <ThemeNavbar slug="blueprint" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      {/* Blueprint 20px Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#FFFFFF18_1px,transparent_1px),linear-gradient(to_bottom,#FFFFFF18_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto space-y-8">
        <header className="p-8 border-2 border-white/60 bg-[#083054]/90 space-y-4">
          <div className="flex justify-between items-center text-xs text-white/80 border-b border-white/30 pb-2">
            <span>DWG NO. ARCH-2026-X84</span>
            <span>SCALE: 1:50 METRIC</span>
            <span>REV: C (APPROVED)</span>
          </div>
          <h1 className="text-3xl sm:text-6xl font-bold uppercase tracking-tight text-white">
            Structural Span Blueprint
          </h1>
          <p className="text-xs sm:text-sm text-sky-100 max-w-xl leading-relaxed">
            Architectural schematic drafting: post-tensioned reinforced concrete deck, cantilevers, expansion joints, and load-bearing columns.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 border border-white/50 bg-[#083054]/80 space-y-2">
            <span className="text-[10px] text-sky-200 uppercase font-bold">SECTION A-A</span>
            <h3 className="font-bold text-white text-base">Cantilever Moment</h3>
            <p className="text-xs text-sky-100">Negative bending moment over column support verified for 4,200 kN-m.</p>
          </div>
          <div className="p-6 border border-white/50 bg-[#083054]/80 space-y-2">
            <span className="text-[10px] text-sky-200 uppercase font-bold">REBAR MATRIX</span>
            <h3 className="font-bold text-white text-base">Grade 60 Steel</h3>
            <p className="text-xs text-sky-100">#8 longitudinal tension bars at 150mm center-to-center spacing.</p>
          </div>
          <div className="p-6 border border-white/50 bg-[#083054]/80 space-y-2">
            <span className="text-[10px] text-sky-200 uppercase font-bold">SOIL BEARING</span>
            <h3 className="font-bold text-white text-base">Geotechnical Pad</h3>
            <p className="text-xs text-sky-100">Allowable bearing capacity 280 kPa on dense glacial till stratum.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="blueprint" />
    </div>
  );
};
