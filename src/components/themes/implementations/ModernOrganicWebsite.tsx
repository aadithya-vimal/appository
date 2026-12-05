"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Leaf, Sun, Droplets, Wind } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ModernOrganicWebsiteProps {
  isStandalone?: boolean;
}

export const ModernOrganicWebsite: React.FC<ModernOrganicWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EEF0E8] text-[#2C3322] font-sans selection:bg-[#7A9A5A] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="modern-organic" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b border-[#CDD4BC] pb-8 space-y-4">
          <span className="text-xs font-sans uppercase tracking-[0.4em] text-[#7A9A5A] font-medium block">BIOPHILIC DESIGN PRACTICE · LIVING MATERIAL SYSTEMS</span>
          <h1 className="text-4xl sm:text-7xl font-extralight text-[#1A2010]">
            Living Interface
          </h1>
          <p className="text-sm text-[#5C6B4A] max-w-lg leading-relaxed">
            Designs that breathe—moss acoustics, reclaimed teak wayfinding, reed paper substrates, and responsive leaf-vein data visualizations.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { icon: Leaf, color: "#7A9A5A", title: "Chlorophyll Palette", desc: "Pigments derived from living plant chloroplast ratios in seasonal transition." },
            { icon: Droplets, color: "#5A8A9A", title: "Mycelium Structure", desc: "Branching network topology mimicking underground fungal communication webs." },
            { icon: Sun, color: "#B8962A", title: "Solar Rhythm UI", desc: "Interface brightness and contrast shifting with local solar elevation angle." }
          ].map((item, i) => (
            <div key={i} className="p-6 bg-white/60 rounded-3xl border border-[#CDD4BC] space-y-3">
              <item.icon className="w-7 h-7" style={{ color: item.color }} />
              <h3 className="font-medium text-lg text-[#1A2010]">{item.title}</h3>
              <p className="text-xs text-[#5C6B4A] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="modern-organic" />
    </div>
  );
};
