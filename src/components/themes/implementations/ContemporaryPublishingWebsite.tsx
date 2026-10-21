"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const ContemporaryPublishingWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#F7F5F2] text-[#1A1916] font-sans selection:bg-[#1A1916] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a href="/" className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-black text-white text-xs font-mono uppercase tracking-widest hover:bg-neutral-700 transition-all">
          ← APPOSITORY // CONTEMP-PUB
        </a>
      )}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b-2 border-black pb-6 flex flex-wrap justify-between items-end gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-neutral-400">APERTURE PUBLICATIONS · 2026 CATALOGUE</span>
            <h1 className="text-4xl sm:text-7xl font-bold leading-tight tracking-tight mt-2">Contemporary<br />Publishing</h1>
          </div>
          <p className="text-xs text-neutral-500 max-w-xs leading-relaxed">Where the art of book-making meets the urgency of now — offset printing, saddle-stitch, and digital-first editorial thinking.</p>
        </header>
        <div className={`grid gap-8 ${isMobileView ? 'grid-cols-1' : 'grid-cols-2'}`}>
          {[
            { season: "SPRING 26", title: "Material Poetics", desc: "Uncoated 100gsm stock. Soy-based inks. Exposed spine binding. 224 pages." },
            { season: "FALL 26", title: "Invisible Infrastructure", desc: "Coated gloss cover, matte interior pages. Perfect bound. 192 pages." }
          ].map(item => (
            <div key={item.season} className="p-6 bg-white border border-neutral-200 space-y-3 hover:border-black transition-colors">
              <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">{item.season}</span>
              <h3 className="text-2xl font-bold">{item.title}</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
