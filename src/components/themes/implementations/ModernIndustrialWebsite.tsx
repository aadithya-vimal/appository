"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Factory, Wrench, Gauge, Flame } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ModernIndustrialWebsiteProps {
  isStandalone?: boolean;
}

export const ModernIndustrialWebsite: React.FC<ModernIndustrialWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#1C1C1C] text-[#D6D0C4] font-mono selection:bg-[#E07B39] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="modern-industrial" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 bg-[#252525] border-l-8 border-[#E07B39] space-y-4 shadow-[8px_8px_0px_rgba(0,0,0,0.4)]">
          <span className="text-[10px] text-[#E07B39] font-black uppercase tracking-[0.4em]">
            HEAVY INDUSTRY 4.0 · CNC STEEL FABRICATION
          </span>
          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Modern Industrial
          </h1>
          <p className="text-xs sm:text-sm text-[#A09888] max-w-xl leading-relaxed">
            Raw poured concrete, exposed structural iron, factory-grade orange safety markings, and engineering specification typography.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { label: "MATERIAL 01", title: "Hot-Rolled Steel", desc: "Unfinished mill scale oxide surface left intentionally raw and exposed." },
            { label: "MATERIAL 02", title: "Poured Concrete", desc: "Self-compacting SCC with aggregate bleed revealing embedded mineral texture." },
            { label: "MARKING SYS", title: "Safety Orange", desc: "RAL 2009 marking pigment identifying load-bearing structural contact points." }
          ].map((item, i) => (
            <div key={i} className="p-6 bg-[#252525] border-t-4 border-[#E07B39] space-y-2 shadow-[4px_4px_0px_rgba(0,0,0,0.4)]">
              <span className="text-[10px] text-[#E07B39] font-bold">{item.label}</span>
              <h3 className="font-black text-white text-lg uppercase">{item.title}</h3>
              <p className="text-xs text-[#A09888] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="modern-industrial" />
    </div>
  );
};
