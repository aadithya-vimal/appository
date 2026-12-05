"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Eye, Shield, Compass, Sparkles } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ModernMonochromeWebsiteProps {
  isStandalone?: boolean;
}

export const ModernMonochromeWebsite: React.FC<ModernMonochromeWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#121214] text-[#EDEDED] font-sans selection:bg-[#FFFFFF] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="modern-monochrome" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-3xl bg-[#1C1C20] border border-neutral-700 shadow-2xl space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-neutral-400 block">
            ZERO CHROMATIC SATURATION · PURE OPTICAL VALUE RANGE
          </span>
          <h1 className="text-4xl sm:text-7xl font-bold tracking-tight text-white">
            Monochrome Precision
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed">
            Eliminating color distraction to focus entirely upon typographic weight, structural hierarchy, and pure luminant values from pitch black to blinding white.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-2xl bg-[#1C1C20] border border-neutral-800 space-y-2">
            <h3 className="font-bold text-white text-base">Tone Separation</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">Deliberate stepping through 10 calibrated grayscale values.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#1C1C20] border border-neutral-800 space-y-2">
            <h3 className="font-bold text-white text-base">Form Focus</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">Layout architecture assessed without the crutch of hue accents.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#1C1C20] border border-neutral-800 space-y-2">
            <h3 className="font-bold text-white text-base">Absolute Neutrality</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">Zero warm or cool tint biasing the viewer's psychological state.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="modern-monochrome" />
    </div>
  );
};
