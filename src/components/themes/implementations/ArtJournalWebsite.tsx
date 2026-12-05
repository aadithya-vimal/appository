"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ArtJournalWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#EDE8DF] text-[#2C1F12] font-serif selection:bg-[#6B4226] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="art-journal" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">
      <div className="max-w-3xl mx-auto space-y-10">
        <header className="space-y-3">
          <span className="text-[10px] font-sans uppercase tracking-[0.5em] text-[#6B4226]">STUDIO JOURNAL · SPRING SEMESTER</span>
          <h1 className="text-4xl sm:text-6xl font-normal leading-tight text-[#2C1F12]">
            Notes from<br />the Studio
          </h1>
          <p className="text-xs font-sans text-[#5C4A2E] leading-relaxed max-w-lg">An artist's journal is the most honest document a practice produces — unresolved thoughts, material experiments, failed compositions, and occasional clarity.</p>
        </header>
        <div className="space-y-8">
          {[
            { date: "March 12", heading: "On opacity", entry: "The titanium white keeps winning. I want the layer beneath to breathe through and it refuses. Maybe that's the painting." },
            { date: "March 18", heading: "Material note", entry: "Cold pressed paper absorbs the watercolor faster than hot pressed — the texture fights back. This is productive resistance." }
          ].map(e => (
            <div key={e.date} className="border-l-2 border-[#6B4226] pl-6 space-y-1">
              <span className="text-[10px] font-sans uppercase tracking-widest text-[#6B4226]">{e.date} — {e.heading}</span>
              <p className="text-sm text-[#3D3530] leading-7 italic">{e.entry}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="art-journal" />
    </div>
  );
};
