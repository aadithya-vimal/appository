"use client";

import React, { useState } from "react";
import { ArrowUpRight, Grid, Bookmark, Check } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface SwissThemeWebsiteProps {
  themeName?: string;
  isStandalone?: boolean;
}

export const SwissThemeWebsite: React.FC<SwissThemeWebsiteProps> = ({
  themeName = "Swiss International",
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedExhibition, setSelectedExhibition] = useState(0);

  const exhibits = [
    { num: "01", title: "Objective Grid Systems", date: "1957–Present", loc: "Zürich", tag: "Systematic" },
    { num: "02", title: "Universal Sans-Serif", date: "1960–Present", loc: "Basel", tag: "Typography" },
    { num: "03", title: "Asymmetrical Equilibrium", date: "1968–Present", loc: "Geneva", tag: "Layout" },
    { num: "04", title: "Mathematical Proportion", date: "1974–Present", loc: "Lausanne", tag: "Geometry" },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#FAFAFA] text-[#111111] font-sans selection:bg-[#E53935] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="swiss-international" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">
      {/* Floating Standalone Return Button */}

      {/* Main Poster Layout */}
      <div className="max-w-6xl mx-auto space-y-12 border-t-4 border-[#111111] pt-6">
        {/* Top Header */}
        <header className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#111111] pb-4">
          <div className="flex items-baseline gap-4">
            <span className="text-3xl font-black tracking-tighter uppercase">{themeName}</span>
            <span className="text-xs font-mono font-bold text-[#E53935] uppercase">ARCHIVE // 1957</span>
          </div>
          <div className="text-xs font-mono text-[#666666] uppercase">
            International Typographic Style • Mathematical Matrix
          </div>
        </header>

        {/* Hero Section */}
        <section className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"}`}>
          <div className={`${isMobileView ? "w-full" : "lg:col-span-8"} space-y-6`}>
            <span className="text-xs font-mono font-bold text-[#E53935] uppercase tracking-widest">
              MANIFESTO 01 / OBJECTIVITY
            </span>
            <h1 className={`${isMobileView ? "text-4xl" : "text-5xl sm:text-7xl"} font-black tracking-tighter uppercase leading-[0.92]`}>
              Order is not <br />
              <span className="text-[#E53935]">accidental.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#444444] font-normal leading-relaxed max-w-xl">
              Information presented without subjective ornament. Clean geometric hierarchy, asymmetrical balance, and rigorous mathematical proportion establish ultimate visual authority.
            </p>
          </div>

          <div className={`${isMobileView ? "w-full" : "lg:col-span-4"} flex flex-col justify-between border-l-2 border-[#111111] pl-6 space-y-6`}>
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold uppercase text-[#888888]">CANONICAL SPEC</span>
              <div className="text-xs font-mono space-y-1 text-[#222222]">
                <div>• Font: Neue Haas Grotesk</div>
                <div>• Grid: 12-Column Asymmetric</div>
                <div>• Leading: 1.05 Tight</div>
                <div>• Accent: Vermillion #E53935</div>
              </div>
            </div>
            <button className="w-full py-3 bg-[#111111] hover:bg-[#E53935] text-white text-xs font-bold uppercase tracking-wider transition-colors">
              INSPECT GRID ARCHIVE ↗
            </button>
          </div>
        </section>

        {/* Index Grid Table */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b-2 border-[#111111] pb-2 text-xs font-mono font-bold uppercase">
            <span>INDEX OF SYSTEMIC PRINCIPLES</span>
            <span>4 RECORDS</span>
          </div>

          <div className="divide-y divide-[#E0E0E0]">
            {exhibits.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedExhibition(idx)}
                className={`py-4 px-3 flex items-center justify-between cursor-pointer transition-colors ${
                  selectedExhibition === idx ? "bg-[#111111] text-white" : "hover:bg-gray-100"
                }`}
              >
                <div className="flex items-center gap-6">
                  <span className="font-mono text-xs font-bold text-[#E53935]">{item.num}</span>
                  <span className="font-bold text-sm tracking-tight">{item.title}</span>
                </div>
                <div className="flex items-center gap-6 text-xs font-mono">
                  <span className="hidden sm:inline opacity-70">{item.loc}</span>
                  <span className="hidden sm:inline opacity-70">{item.date}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="swiss-international" />
    </div>
  );
};
