"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { BookOpen, Compass, CloudSnow, Wind } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface NordicEditorialWebsiteProps {
  isStandalone?: boolean;
}

export const NordicEditorialWebsite: React.FC<NordicEditorialWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F4F1EC] text-[#22201D] font-serif selection:bg-[#22201D] selection:text-[#F4F1EC] overflow-x-clip text-left">
      <ThemeNavbar slug="nordic-editorial" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b border-[#DCD6CB] pb-8 space-y-4 text-center">
          <span className="text-xs font-sans tracking-[0.4em] uppercase text-[#7D766C] block">
            NORDIC LITERARY REVIEW · OSLO & REYKJAVIK
          </span>
          <h1 className="text-4xl sm:text-6xl font-light text-[#191816]">
            The Winter Solstice
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#5E5950] max-w-md mx-auto leading-relaxed">
            Quiet Scandinavian essays on geography, solitude, glacial fjords, timber cabins, and the long blue twilight of sub-arctic winters.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-white/70 border border-[#DCD6CB] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#7D766C]">DISPATCH I</span>
            <h3 className="font-serif text-lg text-[#191816]">Blåtimen (Blue Hour)</h3>
            <p className="text-xs font-sans text-[#5E5950] leading-relaxed">The quiet hour after sunset when snow reflects cobalt twilight across pine valleys.</p>
          </div>
          <div className="p-6 bg-white/70 border border-[#DCD6CB] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#7D766C]">DISPATCH II</span>
            <h3 className="font-serif text-lg text-[#191816]">Fjällvandring</h3>
            <p className="text-xs font-sans text-[#5E5950] leading-relaxed">Walking solitary mountain paths in Lappland under midnight sun and lichen fields.</p>
          </div>
          <div className="p-6 bg-white/70 border border-[#DCD6CB] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#7D766C]">DISPATCH III</span>
            <h3 className="font-serif text-lg text-[#191816]">Vedfyring (Wood Warmth)</h3>
            <p className="text-xs font-sans text-[#5E5950] leading-relaxed">The sensory comfort of dry birch logs crackling in cast-iron Jøtul hearths.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="nordic-editorial" />
    </div>
  );
};
