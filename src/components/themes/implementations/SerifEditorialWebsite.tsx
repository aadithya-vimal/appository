"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const SerifEditorialWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#F9F6F0] text-[#1C1714] font-serif selection:bg-[#1C1714] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="serif-editorial" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">
      <div className="max-w-3xl mx-auto space-y-10">
        <header className="border-b-2 border-[#1C1714] pb-6 space-y-2">
          <span className="text-[10px] font-sans uppercase tracking-[0.6em] text-neutral-400">THE LONGFORM REVIEW · ISSUE 23</span>
          <h1 className="text-5xl sm:text-8xl font-normal leading-tight text-[#1C1714]">
            Words, Set<br />in Stone
          </h1>
        </header>
        <div className="first-letter:text-7xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-[#1C1714]">
          <p className="text-base text-[#3D3530] leading-8 max-w-2xl">
            Serif typography carries four centuries of editorial authority. Garamond, Caslon, Baskerville — each carries the weight of what was written in it. The choice of a serif face is itself an argument about what kind of reading this demands.
          </p>
        </div>
        <div className={`grid gap-8 border-t border-[#D4C9B8] pt-8 ${isMobileView ? 'grid-cols-1' : 'grid-cols-3'}`}>
          {["Old Style", "Transitional", "Modern"].map(s => (
            <div key={s} className="space-y-1">
              <h3 className="text-xl font-normal">{s}</h3>
              <p className="text-xs font-sans text-neutral-500 leading-relaxed">Distinct historical period of serif letterform development with characteristic features.</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="serif-editorial" />
    </div>
  );
};
