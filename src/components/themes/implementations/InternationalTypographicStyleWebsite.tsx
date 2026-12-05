"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const InternationalTypographicStyleWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#F2F2F0] text-[#111] font-sans selection:bg-[#D00] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="international-typographic-style" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">
      <div className="max-w-4xl mx-auto">
        <div className={`grid gap-0 border-2 border-black ${isMobileView ? 'grid-cols-1' : 'grid-cols-[2fr_1fr]'}`}>
          <div className="p-8 sm:p-12 border-r-2 border-black space-y-6">
            <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-[#888]">INTERNATIONAL TYPOGRAPHIC STYLE · 1950s</span>
            <h1 className="text-5xl sm:text-8xl font-extrabold leading-tight tracking-tight uppercase">Clarity<br />Above All</h1>
            <p className="text-sm text-neutral-600 leading-relaxed max-w-sm">The International Typographic Style codified modern visual communication: grid, photography, and sans-serif type working in systematic harmony.</p>
          </div>
          <div className="p-8 space-y-6">
            <div className="w-full h-32 bg-[#D00]" />
            <div className="space-y-2 text-xs font-mono text-neutral-500">
              <p>GRID: 4 COLUMN</p>
              <p>LEADING: 1.5×</p>
              <p>TYPE: AKZIDENZ</p>
              <p>ALIGN: LEFT</p>
            </div>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="international-typographic-style" />
    </div>
  );
};
