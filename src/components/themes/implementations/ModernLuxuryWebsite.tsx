"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Gem, Crown, ArrowRight } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ModernLuxuryWebsiteProps {
  isStandalone?: boolean;
}

export const ModernLuxuryWebsite: React.FC<ModernLuxuryWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F7F4EF] text-[#1E1A16] font-sans selection:bg-[#B8956A] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="modern-luxury" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b border-[#DDD4C5] pb-10 space-y-4">
          <span className="text-xs font-sans tracking-[0.5em] uppercase text-[#B8956A] block font-medium">MAISON VÉRITÉ · MODERN LUXURY EDITORIAL</span>
          <h1 className="text-5xl sm:text-8xl font-extralight tracking-tight text-[#12100D]">
            New Opulence
          </h1>
          <p className="text-sm text-[#7A6E62] max-w-lg leading-relaxed">
            Contemporary luxury stripped of excess ornamentation. Cashmere simplicity, curated provenance, and materials that speak with quiet authority.
          </p>
        </header>

        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { cat: "Atelier I", title: "Cashmere Purity", desc: "Two-ply Mongolian cashmere combed by hand to remove short fibers below 14-micron diameter." },
            { cat: "Atelier II", title: "Oak Patina", desc: "200-year reclaimed French white oak developing irreplaceable wax-polished surface warmth." },
            { cat: "Atelier III", title: "Leather Archive", desc: "Vegetable-tanned Florentine calf leather aging through decades into individual character." }
          ].map(item => (
            <div key={item.cat} className="space-y-3">
              <span className="text-[10px] font-sans uppercase tracking-widest text-[#B8956A] font-medium">{item.cat}</span>
              <h3 className="text-xl font-light text-[#12100D]">{item.title}</h3>
              <p className="text-xs text-[#7A6E62] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="modern-luxury" />
    </div>
  );
};
