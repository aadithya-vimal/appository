"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Sun, Compass, Wind } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface OrganicUIWebsiteProps {
  isStandalone?: boolean;
}

export const OrganicUIWebsite: React.FC<OrganicUIWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F3EFEA] text-[#3D352E] font-sans selection:bg-[#9FA8A3] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="organic-ui" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="p-8 sm:p-12 rounded-[50px] bg-[#E7E0D8] border border-[#D5CCC2] shadow-sm space-y-4 text-center">
          <span className="text-xs font-sans tracking-[0.4em] uppercase text-[#8C7F72] block font-bold">
            BIOMIMETIC ARCHITECTURE · CELLULAR MEMBRANES & SOIL TONES
          </span>
          <h1 className="text-4xl sm:text-7xl font-light text-[#2E2721]">
            Organic Flow & Soil
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#6B5E52] max-w-md mx-auto leading-relaxed">
            Asymmetrical fluid contours, terracotta and lichen earthen palettes, biophilic curvatures, and breathing biological membranes.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-[#E7E0D8] rounded-[36px] border border-[#D5CCC2] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#8C7F72] font-bold">CELL 01</span>
            <h3 className="font-sans font-bold text-lg text-[#2E2721]">Fluid Curvature</h3>
            <p className="text-xs font-sans text-[#6B5E52] leading-relaxed">Non-Euclidean bezier paths mimicking microscopic amoeba cytoplasmic membranes.</p>
          </div>
          <div className="p-6 bg-[#E7E0D8] rounded-[36px] border border-[#D5CCC2] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#8C7F72] font-bold">CELL 02</span>
            <h3 className="font-sans font-bold text-lg text-[#2E2721]">Earthen Pigments</h3>
            <p className="text-xs font-sans text-[#6B5E52] leading-relaxed">Natural clays, dried sage, raw sienna, and sedimentary sandstone undertones.</p>
          </div>
          <div className="p-6 bg-[#E7E0D8] rounded-[36px] border border-[#D5CCC2] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#8C7F72] font-bold">CELL 03</span>
            <h3 className="font-sans font-bold text-lg text-[#2E2721]">Breathing Cadence</h3>
            <p className="text-xs font-sans text-[#6B5E52] leading-relaxed">Relaxed rhythmic transitions modeled on tidal rhythms and human respiration cycles.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="organic-ui" />
    </div>
  );
};
