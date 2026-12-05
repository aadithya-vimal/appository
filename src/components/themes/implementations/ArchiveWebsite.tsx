"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ArchiveWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const entries = [
    { date: "1957", title: "International Typographic Style Emerges", type: "Historical" },
    { date: "1968", title: "Protest Graphics & Political Poster Art", type: "Social" },
    { date: "1984", title: "Desktop Publishing Revolution Begins", type: "Technical" },
    { date: "1991", title: "World Wide Web Publicly Available", type: "Digital" },
    { date: "2007", title: "Mobile Interface Paradigm Shift", type: "Platform" },
    { date: "2026", title: "AI-Native Design Systems", type: "Emergent" },
  ];
  return (
    <div className="relative min-h-screen w-full bg-[#F2F0EB] text-[#1A1814] font-mono selection:bg-[#1A1814] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="archive" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border-b-2 border-[#1A1814] pb-6">
          <span className="text-[10px] text-neutral-400 uppercase tracking-[0.5em]">CHRONOLOGICAL DESIGN ARCHIVE · 1950 – 2026</span>
          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight mt-2">Archive</h1>
        </header>
        <div className="space-y-0">
          {entries.map(e => (
            <div key={e.date} className={`grid border-b border-[#D4CEC0] py-4 gap-3 ${isMobileView ? 'grid-cols-2' : 'grid-cols-[100px_1fr_120px]'} items-center`}>
              <span className="text-2xl font-black text-neutral-300">{e.date}</span>
              <span className="text-sm font-medium">{e.title}</span>
              <span className="text-[10px] uppercase tracking-widest text-neutral-400 text-right">{e.type}</span>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="archive" />
    </div>
  );
};
