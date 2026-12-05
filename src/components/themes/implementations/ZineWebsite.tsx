"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ZineWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#F0E8E0] text-[#111] font-mono selection:bg-[#FF2D55] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="zine" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Zine masthead - intentionally rough */}
        <div className="bg-[#FF2D55] p-4 transform -rotate-1">
          <h1 className="text-5xl sm:text-8xl font-black uppercase leading-none text-white tracking-tighter">
            XEROX CULTURE
          </h1>
          <div className="flex gap-4 mt-2 text-white/70 text-xs uppercase tracking-widest">
            <span>NO. 7</span><span>25¢ OR FREE</span><span>TAKE ONE</span>
          </div>
        </div>
        <div className="bg-black text-white p-4 transform rotate-1">
          <p className="text-sm leading-relaxed">
            THIS IS A ZINE. It was made by hand, printed on a photocopier, folded improperly, and stapled slightly off-center. That is the point. Punk. DIY. Yours.
          </p>
        </div>
        <div className={`grid gap-4 ${isMobileView ? 'grid-cols-1' : 'grid-cols-3'}`}>
          {["RANT", "MANIFEST", "COLLAGE"].map((s, i) => (
            <div key={s} className="border-2 border-black p-4 space-y-2"
              style={{ transform: `rotate(${i % 2 === 0 ? 1 : -1}deg)` }}>
              <span className="text-[10px] uppercase tracking-widest text-[#FF2D55] font-bold">{s}</span>
              <p className="text-xs leading-relaxed">Cut. Paste. Photostat. Repeat. The zine refuses perfection.</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="zine" />
    </div>
  );
};
