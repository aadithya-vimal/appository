"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const IndependentMagazineWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#FFFCF6] text-[#1A1814] font-sans selection:bg-[#FF5722] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="independent-magazine" isStandalone={isStandalone} />
      <div id="hero">
      <div className="max-w-4xl mx-auto p-4 sm:p-10">
        {/* Magazine masthead */}
        <div className="border-4 border-[#FF5722] p-3 mb-6 text-center">
          <h2 className="text-[10px] font-mono uppercase tracking-[0.6em] text-[#FF5722]">MATTER — QUARTERLY INDEPENDENT MAGAZINE</h2>
        </div>
        <div className={`grid gap-6 ${isMobileView ? 'grid-cols-1' : 'grid-cols-[2fr_1fr]'}`}>
          {/* Cover story */}
          <div className="space-y-4">
            <div className="bg-[#FF5722] p-8 space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/70">COVER STORY · ISSUE 14</span>
              <h1 className="text-4xl sm:text-6xl font-black text-white leading-tight tracking-tight">
                The Craft<br />of Making
              </h1>
              <p className="text-xs text-white/80 leading-relaxed">An investigation into the return of slow manufacturing in an age of automation.</p>
            </div>
            <div className="border border-neutral-200 p-6 space-y-3">
              <h3 className="text-xl font-bold">Also in this issue</h3>
              {["The ceramics revival of Valencia", "Against convenience culture", "Interview: Saori Kato on paper-making"].map(a => (
                <div key={a} className="text-xs text-neutral-500 border-b border-neutral-100 pb-2">{a}</div>
              ))}
            </div>
          </div>
          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-[#1A1814] p-6 text-white space-y-2">
              <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">CIRCULATION</span>
              <div className="text-4xl font-black">4,200</div>
              <p className="text-xs text-neutral-400">Printed copies distributed globally through independent bookstores.</p>
            </div>
            <div className="border border-neutral-200 p-6 space-y-3">
              <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">ETHOS</span>
              {["No advertising", "100% reader-funded", "Risograph printed", "Quarterly schedule"].map(v => (
                <div key={v} className="text-xs text-neutral-600 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#FF5722]" />{v}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="independent-magazine" />
    </div>
  );
};
