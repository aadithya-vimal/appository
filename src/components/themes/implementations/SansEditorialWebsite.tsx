"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const SansEditorialWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#111] font-sans selection:bg-[#111] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="sans-editorial" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">
      <div className="max-w-3xl mx-auto space-y-10">
        <header className="space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-neutral-400">SANS-SERIF EDITORIAL FRAMEWORK</span>
          <h1 className="text-5xl sm:text-8xl font-bold leading-none tracking-tighter">
            Clarity<br />Rules
          </h1>
          <div className="w-12 h-px bg-black" />
        </header>
        <p className="text-sm text-neutral-600 max-w-xl leading-relaxed">
          Sans-serif editorial breaks from the serif tradition to embrace optical clarity, screen-native rendering, and contemporary neutrality. The modern digital long-read lives in Helvetica, Inter, and their descendants.
        </p>
        <div className={`grid gap-0 border border-neutral-100 ${isMobileView ? 'grid-cols-1' : 'grid-cols-3'}`}>
          {[["Geometric", "Perfect circle apertures, mathematical forms"], ["Humanist", "Calligraphic origin visible in terminals and bowls"], ["Grotesque", "Pragmatic, industrial, utilitarian warmth"]].map(([title, desc]) => (
            <div key={title} className="p-6 border-b sm:border-b-0 sm:border-r border-neutral-100 last:border-0 space-y-2">
              <h3 className="font-bold">{title}</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="sans-editorial" />
    </div>
  );
};
