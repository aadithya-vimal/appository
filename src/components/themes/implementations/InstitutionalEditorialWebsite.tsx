"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const InstitutionalEditorialWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#F4F4F0] text-[#111118] font-sans selection:bg-[#003082] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="institutional-editorial" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">
      <div className="max-w-4xl mx-auto space-y-10">
        <header className="border-b-4 border-[#003082] pb-8 flex flex-wrap gap-6 justify-between items-start">
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-[#003082] uppercase tracking-[0.4em] font-bold">ROYAL SOCIETY OF THE ARTS · ANNUAL REPORT 2025</span>
            <h1 className="text-4xl sm:text-6xl font-bold leading-tight tracking-tight">
              Institutional<br />Editorial Voice
            </h1>
          </div>
          <div className="p-4 bg-[#003082] text-white text-center min-w-24">
            <div className="text-3xl font-bold">148</div>
            <div className="text-[10px] font-mono uppercase tracking-wider mt-1">YEARS</div>
          </div>
        </header>
        <div className={`grid gap-6 ${isMobileView ? 'grid-cols-1' : 'grid-cols-3'}`}>
          {[
            { num: "12,400", label: "Fellows", desc: "Elected Fellows across 80 countries and all professional disciplines." },
            { num: "£4.2M", label: "Grants", desc: "Distributed to 320 projects advancing arts, culture, and manufacturing." },
            { num: "94%", label: "Satisfaction", desc: "Member satisfaction rating in annual governance and services survey." }
          ].map(item => (
            <div key={item.num} className="p-6 bg-white border border-neutral-200 space-y-2">
              <div className="text-3xl font-bold text-[#003082]">{item.num}</div>
              <div className="text-xs font-mono uppercase tracking-widest text-neutral-400">{item.label}</div>
              <p className="text-xs text-neutral-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="institutional-editorial" />
    </div>
  );
};
