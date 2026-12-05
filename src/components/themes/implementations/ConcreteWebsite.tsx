"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Building2, Box, Layers, Maximize2 } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ConcreteWebsiteProps {
  isStandalone?: boolean;
}

export const ConcreteWebsite: React.FC<ConcreteWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#8E8B82] text-[#1E1C1A] font-sans selection:bg-[#1E1C1A] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="architectural" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      {/* Board-Formed Concrete Wood Grain Texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.06)_1px,transparent_1px)] bg-[size:100%_18px] pointer-events-none opacity-40" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 bg-[#7D7A72] border-4 border-[#1E1C1A] shadow-[12px_12px_0px_#1E1C1A] space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#E8E6E1] block">
            LE CORBUSIER · UNITÉ D'HABITATION DE MARSEILLE 1952
          </span>
          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-[#FAF9F5]">
            Béton Brut
          </h1>
          <p className="text-xs sm:text-sm font-mono text-[#E8E6E1] max-w-xl leading-relaxed">
            Raw, unadorned concrete poured directly into rough timber formwork, preserving knot imprints, tie-rod holes, and aggregate strata.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-[#A19D94] border-2 border-[#1E1C1A] space-y-2">
            <h3 className="font-black text-xl uppercase text-[#1E1C1A]">Timber Grain</h3>
            <p className="text-xs font-mono leading-relaxed text-[#2C2A26]">Horizontal pine boards leaving permanent grain ridges in the curing hydraulic cement.</p>
          </div>
          <div className="p-6 bg-[#A19D94] border-2 border-[#1E1C1A] space-y-2">
            <h3 className="font-black text-xl uppercase text-[#1E1C1A]">Piloti Columns</h3>
            <p className="text-xs font-mono leading-relaxed text-[#2C2A26]">Massive tapered reinforced pillars lifting the monumental structure above ground plane.</p>
          </div>
          <div className="p-6 bg-[#A19D94] border-2 border-[#1E1C1A] space-y-2">
            <h3 className="font-black text-xl uppercase text-[#1E1C1A]">Thermal Mass</h3>
            <p className="text-xs font-mono leading-relaxed text-[#2C2A26]">Dense concrete walls providing monumental acoustic silence and passive thermal inertia.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="architectural" />
    </div>
  );
};
