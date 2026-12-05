"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Scissors, Layers, Compass, Sparkles } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface PaperFoldWebsiteProps {
  isStandalone?: boolean;
}

export const PaperFoldWebsite: React.FC<PaperFoldWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#E2DCCE] text-[#2C2924] font-sans selection:bg-[#B5AB96] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="paper-2" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 bg-[#FAF8F5] shadow-[0_16px_36px_rgba(44,41,36,0.14)] space-y-4 border border-[#CCC4B4]">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-[#8C8270] block">
            GEOMETRIC TESSELLATION · ORIGAMI MATHEMATICS
          </span>
          <h1 className="text-4xl sm:text-6xl font-light text-[#1C1A17]">
            Paper Sculpture & Crease
          </h1>
          <p className="text-xs sm:text-sm text-[#5E5648] max-w-xl leading-relaxed">
            Angular facet planar folds, mountain and valley crease alignments, and subtle cast shadows forming 3D relief structures from single flat sheets.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-[#FAF8F5] shadow-[0_8px_20px_rgba(44,41,36,0.08)] border border-[#CCC4B4] space-y-2">
            <span className="text-[10px] font-mono text-[#8C8270] uppercase font-bold">AXIS 01</span>
            <h3 className="font-bold text-base text-[#1C1A17]">Mountain Crease</h3>
            <p className="text-xs text-[#5E5648] leading-relaxed">Folds convexly toward the viewer forming elevated geometric ridges.</p>
          </div>
          <div className="p-6 bg-[#FAF8F5] shadow-[0_8px_20px_rgba(44,41,36,0.08)] border border-[#CCC4B4] space-y-2">
            <span className="text-[10px] font-mono text-[#8C8270] uppercase font-bold">AXIS 02</span>
            <h3 className="font-bold text-base text-[#1C1A17]">Valley Crease</h3>
            <p className="text-xs text-[#5E5648] leading-relaxed">Folds concavely away creating shadow channels and structural collapse.</p>
          </div>
          <div className="p-6 bg-[#FAF8F5] shadow-[0_8px_20px_rgba(44,41,36,0.08)] border border-[#CCC4B4] space-y-2">
            <span className="text-[10px] font-mono text-[#8C8270] uppercase font-bold">AXIS 03</span>
            <h3 className="font-bold text-base text-[#1C1A17]">Miura Fold Pattern</h3>
            <p className="text-xs text-[#5E5648] leading-relaxed">Rigid origami tessellation enabling two-dimensional sheet compaction.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="paper-2" />
    </div>
  );
};
