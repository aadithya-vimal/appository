"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const NeoEditorialWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#0D0D0D] text-white selection:bg-white selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="neo-editorial" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans&display=swap');`}</style>
      <div className="max-w-3xl mx-auto space-y-10">
        <header className="space-y-4">
          <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.5em]">NEO-EDITORIAL · WHERE TRADITION MEETS DARK MODE</span>
          <h1 className="text-5xl sm:text-8xl font-light leading-tight tracking-tight text-white" style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}>
            The New<br />Authority
          </h1>
          <p className="text-xs font-sans text-white/50 max-w-lg leading-relaxed">
            Neo-editorial applies classical typographic authority to dark, screen-native interfaces — luxury serif display paired with clean sans body text.
          </p>
        </header>
        <div className={`grid gap-px bg-white/10 ${isMobileView ? 'grid-cols-1' : 'grid-cols-3'}`}>
          {[
            { head: "Contrast Ratio", body: "Display serif over dark: maximum legibility, maximum authority." },
            { head: "Dark Luxury", body: "Black negative space as editorial premium, not accessibility default." },
            { head: "Hybrid Voice", body: "Serif grandeur with sans-serif digital approachability in body copy." }
          ].map(item => (
            <div key={item.head} className="p-8 bg-[#0D0D0D] space-y-3">
              <h3 className="text-lg font-light text-white" style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}>{item.head}</h3>
              <p className="text-xs font-sans text-white/40 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="neo-editorial" />
    </div>
  );
};
