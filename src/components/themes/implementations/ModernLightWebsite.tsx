"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sun, Sparkles, Compass, Shield, Check } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ModernLightWebsiteProps {
  isStandalone?: boolean;
}

export const ModernLightWebsite: React.FC<ModernLightWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAFAFA] text-[#18181B] font-sans selection:bg-[#E4E4E7] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="modern-light" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-3xl bg-white border border-[#E4E4E7] shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 font-bold uppercase tracking-widest">
            <Sun className="w-4 h-4 text-amber-500" />
            <span>HIGH-KEY DAYLIGHT · ALBEDO 0.96 DIFFUSE SURFACE</span>
          </div>
          <h1 className="text-3xl sm:text-6xl font-extrabold tracking-tight text-[#09090B]">
            Contemporary Light Mode
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 max-w-xl leading-relaxed">
            Pristine optical clarity, generous negative breathing space, hairline neutral boundaries, and crisp typographic definition.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-2xl bg-white border border-[#E4E4E7] space-y-2 shadow-xs">
            <h3 className="font-bold text-[#09090B] text-base">Albedo Precision</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">Diffuse white balance avoiding sterile harshness through subtle warm undertones.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-[#E4E4E7] space-y-2 shadow-xs">
            <h3 className="font-bold text-[#09090B] text-base">Hairline Framing</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">Single-pixel boundaries establishing quiet containment without visual clutter.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-[#E4E4E7] space-y-2 shadow-xs">
            <h3 className="font-bold text-[#09090B] text-base">Daylight Readability</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">Maximized contrast ratios for sunlight outdoor readability on modern mobile glass.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="modern-light" />
    </div>
  );
};
